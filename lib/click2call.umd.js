(function(E,U){typeof exports=="object"&&typeof module<"u"?U(exports):typeof define=="function"&&define.amd?define(["exports"],U):(E=typeof globalThis<"u"?globalThis:E||self,U(E.SavgClick2Call={}))})(this,function(E){"use strict";class U{constructor(){this.handlers={}}on(e,a){this.handlers[e]||(this.handlers[e]=new Set),this.handlers[e].add(a)}off(e,a){var o;(o=this.handlers[e])==null||o.delete(a)}emit(e,...a){var o;(o=this.handlers[e])==null||o.forEach(s=>s(...a))}}const _="REPLACE_ME_USER",we="REPLACE_ME_PASSWORD";class Ne{constructor(e){this.emitter=new U,this.ua=null,this.isJsSipUA=!1,this.lastSession=null,this.isRegistered=!1,this.remoteAudioEl=null,this.config={autoGreet:!1,greetUrl:"/hello.mp3",...e},this.config.audio={outputDeviceId:"default",...this.config.audio||{}}}on(e,a){this.emitter.on(e,a)}off(e,a){this.emitter.off(e,a)}ensureRemoteAudioEl(){if(this.remoteAudioEl)return this.remoteAudioEl;const e=document.createElement("audio");return e.autoplay=!0,e.playsInline=!0,e.style.display="none",e.id="savg-c2c-remote-audio",document.body.appendChild(e),this.remoteAudioEl=e,e}async setSinkId(e,a){if(!(typeof e.sinkId>"u"))try{await e.setSinkId(a)}catch{}}async register(){var t,c,r;const e=window,a=e.AudioCodesUA||((t=e.JsSIP)==null?void 0:t.AudioCodesUA);if(a){if(!this.ua){const n={serverConfig:{addresses:[this.config.sbcWssUrl],domain:this.config.sipDomain},account:{user:`${_}@${this.config.sipDomain}`,userAuth:_,displayName:this.config.displayName||_,password:we,registerExpires:600},constraints:{audio:!0,video:!1},iceServers:this.config.iceServers};try{this.ua=new a(n)}catch{const l=(a==null?void 0:a.default)||(a==null?void 0:a.UA)||(a==null?void 0:a.AudioCodesUA)||a;this.ua=new l(n)}}this.isJsSipUA=!1,this.emitter.emit("registration:attempt"),await((r=(c=this.ua).start)==null?void 0:r.call(c)),this.isRegistered=!0,this.emitter.emit("registration:success");return}if(!e.JsSIP)throw new Error("AudioCodesUA not found. Ensure ac_webrtc.min.js is loaded before app.js");const s={sockets:[new e.JsSIP.WebSocketInterface(this.config.sbcWssUrl)],uri:`sip:${_}@${this.config.sipDomain}`,password:we,display_name:this.config.displayName||_,session_timers:!1,register:!0,register_expires:600};this.ua||(this.ua=new e.JsSIP.UA(s),this.isJsSipUA=!0,this.ua.on("registered",()=>{this.isRegistered=!0,this.emitter.emit("registration:success")}),this.ua.on("unregistered",()=>{this.isRegistered=!1}),this.ua.on("registrationFailed",n=>{this.isRegistered=!1,this.emitter.emit("registration:error",n==null?void 0:n.cause)}),this.ua.on("newRTCSession",n=>{var h;this.lastSession=n.session;const l=this.ensureRemoteAudioEl(),u=(h=this.lastSession)==null?void 0:h.connection;u&&u.addEventListener("track",p=>{const g=p.streams&&p.streams[0];g&&(l.srcObject=g)})})),!this.isRegistered&&(this.emitter.emit("registration:attempt"),await new Promise((n,l)=>{const u=()=>{this.isRegistered=!0,this.emitter.emit("registration:success"),n()},h=p=>{this.isRegistered=!1,this.emitter.emit("registration:error",p==null?void 0:p.cause),l(new Error((p==null?void 0:p.cause)||"registrationFailed"))};try{this.ua.on("registered",u),this.ua.on("registrationFailed",h)}catch{}this.ua.start()}))}async unregister(){var e,a;await((a=(e=this.ua)==null?void 0:e.stop)==null?void 0:a.call(e))}async call(e){var r,n,l;const a=(e==null?void 0:e.to)||`sip:${this.config.botId}@${this.config.sipDomain}`,o={"X-PHONE-NUMBER":this.config.phoneNumber,"X-Bot-Id":this.config.botId,...this.config.context?{"X-CTC-Context":this.config.context}:{},...this.config.headers||{},...(e==null?void 0:e.headers)||{}},s=this.ensureRemoteAudioEl();await this.setSinkId(s,((r=this.config.audio)==null?void 0:r.outputDeviceId)||"default");let t=null;if(this.isJsSipUA){const h={extraHeaders:Object.entries(o).map(([p,g])=>`${p}: ${g}`),mediaConstraints:{audio:!0,video:!1},pcConfig:{iceServers:this.config.iceServers}};t=this.ua.call(a,h)}else t=await((l=(n=this.ua)==null?void 0:n.call)==null?void 0:l.call(n,a,{headers:o}));if(t!=null&&t.getRemoteStream){const u=t.getRemoteStream();s.srcObject=u}const c={hangup:async()=>{try{if(t!=null&&t.isEnded&&t.isEnded())return;typeof(t==null?void 0:t.bye)=="function"?await t.bye():typeof(t==null?void 0:t.terminate)=="function"&&await t.terminate()}catch{}},mute:()=>{var u;(u=t==null?void 0:t.mute)==null||u.call(t,{audio:!0})},unmute:()=>{var u;(u=t==null?void 0:t.unmute)==null||u.call(t,{audio:!0})},hold:async()=>{var u,h;await(((u=t==null?void 0:t.hold)==null?void 0:u.call(t))??((h=t==null?void 0:t.hold)==null?void 0:h.call(t,{useUpdate:!0})))},resume:async()=>{var u,h;await(((u=t==null?void 0:t.unhold)==null?void 0:u.call(t))??((h=t==null?void 0:t.unhold)==null?void 0:h.call(t,{useUpdate:!0})))},sendDTMF:u=>{var h;(h=t==null?void 0:t.sendDTMF)==null||h.call(t,u)},on:(u,h)=>{var p;(p=t==null?void 0:t.on)==null||p.call(t,u,h)}};if(this.config.autoGreet){const u=async()=>{this.emitter.emit("call:answered");try{await this.playGreetIntoSession(t,this.config.greetUrl)}catch{}};t!=null&&t.on&&t.on("accepted",u),this.isJsSipUA&&(t!=null&&t.on)&&t.on("confirmed",u)}return c}async getDevices(){const e=await navigator.mediaDevices.enumerateDevices(),a=e.filter(s=>s.kind==="audioinput"),o=e.filter(s=>s.kind==="audiooutput");return{mics:a,speakers:o}}async setMicrophone(e){}async setOutputDevice(e){const a=this.ensureRemoteAudioEl();await this.setSinkId(a,e||"default")}async teardown(){var e,a;await((a=(e=this.ua)==null?void 0:e.stop)==null?void 0:a.call(e)),this.ua=null}async playGreetIntoSession(e,a){const o=new AudioContext,t=await(await fetch(a)).arrayBuffer(),c=await o.decodeAudioData(t),r=o.createBufferSource();r.buffer=c;const n=o.createMediaStreamDestination();if(r.connect(n),r.start(),e!=null&&e.replaceOutgoingTrack){const[l]=n.stream.getAudioTracks();await e.replaceOutgoingTrack(l),r.addEventListener("ended",async()=>{var u;await((u=e.restoreMicrophoneTrack)==null?void 0:u.call(e))})}}}let y=null,j=null,J=null;function He(){const i="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css";if(!Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(a=>a.href.includes("bootstrap-icons"))){const a=document.createElement("link");a.rel="stylesheet",a.href=i,a.id="savg-c2c-bootstrap-icons",document.head.appendChild(a)}}function Pe(){if(document.getElementById("demo-phone-styles"))return;const i=document.createElement("style");i.id="demo-phone-styles",i.textContent=`
  * {box-sizing: border-box;}
  .demo-phone-overlay { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); height: min(98svh, 1000px); width: min(98svw, 800px); display: flex; align-items: center; justify-content: center; z-index: 99999; }
  .demo-phone-card-wrapper { width: 404px; height: 862px; position: relative; z-index: 1; }
  .demo-phone-card { background: #1c1c1e; color: #e5e5e5; border-radius: 24px; height: 862px; width: 400px; margin: 0 2px; padding: 80px 0 0 0; display: flex; flex-direction: column; justify-content: space-between; gap: 14px; font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; box-shadow: inset 0 0 12px #8d8d86, inset 0 7px 0 3px #1077d7, inset 0 -6px 0 3px #1077d7; }
  .demo-phone-card-wrapper{ will-change: transform, filter; transform-origin: center; }
  .demo-phone-card-wrapper.crt-enter{ animation: demo-phone-crt-in 320ms ease-out forwards; }
  .demo-phone-card-wrapper.crt-exit{ animation: demo-phone-crt-out 280ms ease-in forwards; }
  @keyframes demo-phone-crt-in{ 0%{ transform: scaleX(0) scaleY(0); filter: brightness(.7);} 50%{ transform: scaleX(1) scaleY(.02);} 100%{ transform: scaleX(1) scaleY(1); filter:none;} }
  @keyframes demo-phone-crt-out{ 0%{ transform: scaleX(1) scaleY(1);} 50%{ transform: scaleX(1) scaleY(.02);} 100%{ transform: scaleX(0) scaleY(0);} }
  .demo-phone-title { display: flex; flex-direction: column; gap: 6px; }
  .demo-phone-meta { display: flex; align-items: center; justify-content: center; }
  .demo-phone-timer { font-feature-settings: "tnum" 1; font-size: 16px; }
  .demo-phone-number { font-size: 32px; }
  .demo-phone-bot { font-size: 14px; }
  .demo-phone-wave { display: flex; gap: 4px; height: 64px; align-items: flex-end; justify-content: center; }
  .demo-phone-wave span { display: block; width: 8px; background: #2ecc71; border-radius: 2px; animation: demo-phone-pulse 1.2s ease-in-out; min-height: 4px; }
  .demo-phone-wave span:nth-child(odd){ background:#4da3ff; }
  .demo-phone-wave span:nth-child(even){ background:#2ecc71; }
  @keyframes demo-phone-pulse { 0% { height: 64px; } 100% { height: 4px; } }
  .demo-phone-keypad-wrapper { background: #2c2c2e; padding: 40px 20px 80px 20px; border-radius: 24px; margin: 0 3px 9px 3px; display: flex; flex-direction: column; gap: 16px; }
  .demo-phone-keypad { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .demo-phone-btn { padding: 8px; border-radius: 1000px; border: 1px solid #3a3a3c; background: #3a3a3c; color: #e3e3e3; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; }
  .demo-phone-btn .n { font-size: 16px; }
  .demo-phone-btn .l { font-size: 12px; opacity: 0.5; }
  .demo-phone-btn:hover { background: #242424; }
  .demo-phone-btn:not(.demo-phone-hangup):active { background: #999; color: #3a3a3c; border-radius: 16px; }
  .demo-phone-actions { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .demo-phone-mute, .demo-phone-hangup { padding: 16px; font-size: 20px; }
  .demo-phone-danger { background: #c23616; border-color: #c23616; grid-column: 2 / 4; }
  .demo-phone-danger:hover { background: #d63031; border-color: #d63031; }
  .demo-phone-muted { background: #999; color: #3a3a3c; border-radius: 16px;}
  .demo-phone-muted:hover { background: #777; }
  .demo-phone-device-stripe::before { background: #16589b; bottom: 0; content: ""; height: 9px; left: 50%; margin-left: 40px; position: absolute; width: 11px; }
  .demo-phone-device-stripe::after { background: linear-gradient(to top, #121212, #666661); border-radius: 50px 50px 0 0; bottom: 0; content: ""; height: 2px; left: 50%; margin-left: -22px; position: absolute; width: 44px; }
  .demo-phone-device-header { background: linear-gradient(to bottom, #8d8d86 0, #16589b 30%, #16589b 100%); height: 10px; left: 50%; margin-left: -147px; position: absolute; top: 0; width: 294px; }
  .demo-phone-device-sensors { background: #121212; border-radius: 50%; height: 22px; left: 50%; margin-left: -11px; margin-top: -11px; position: absolute; top: 39px; width: 22px; }
  .demo-phone-device-sensors::before { background: radial-gradient(farthest-corner at 20% 20%, #6074bf 0, transparent 40%), radial-gradient(farthest-corner at 80% 80%, #513785 0, #24555e 20%, transparent 50%); border-radius: 50%; box-shadow: 0 0 1px 1px rgba(255, 255, 255, .05); height: 8px; left: 7px; top: 7px; width: 8px; content: ""; position: absolute; }
  .demo-phone-device-sensors::after { background: linear-gradient(to bottom, #121212, #666661); border-radius: 0 0 50px 50px; height: 4px; left: 50%; margin-left: -103px; top: -18px; width: 206px; content: ""; position: absolute; }
  .demo-phone-device-btns { background: #16589b; height: 102px; position: absolute; right: 0; top: 306px; width: 3px; }
  .demo-phone-device-power { background: #16589b; height: 58px; position: absolute; right: 0; top: 194px; width: 3px; }

  /* Liquid Glass Styles */
  .demo-phone-overlay { box-shadow: 0 6px 6px rgba(0, 0, 0, 0.2), 0 0 20px rgba(0, 0, 0, 0.1), 0 -1px 1px 0 white, 0 1px 1px 0 white, 1px 1px 1px 0 rgba(0, 0, 0, 0.2), -1px 0 1px 0 rgba(0, 0, 0, 0.2), 0 0 10px rgba(0, 0, 0, 0.1); border-radius: 24px; }
  .demo-phone-glass-effect { position: absolute; z-index: 0; inset: 0; backdrop-filter: blur(2px); filter: url(#demo-phone-glass-distortion); overflow: hidden; isolation: isolate; border-radius: inherit; }
  .demo-phone-glass-tint { z-index: 1; position: absolute; inset: 0; background: rgba(255, 255, 255, 0.25); border-radius: inherit; }
  .demo-phone-glass-shine { position: absolute; inset: 0; z-index: 2; overflow: hidden; box-shadow: inset 2px 2px 1px 0 rgba(255, 255, 255, 0.5), inset -1px -1px 1px 1px rgba(255, 255, 255, 0.5); border-radius: inherit; }
  .demo-phone-glass-text { z-index: 3; position: relative; border-radius: inherit; }

  .demo-phone-glass-effect, .demo-phone-glass-tint, .demo-phone-glass-shine { display: none; }
  .demo-phone-overlay { box-shadow: none; border-radius: 0; backdrop-filter: blur(4px); height: 100svh; width: 100svw; transform: none; inset: 0;}
  `,document.head.appendChild(i)}const ke={ensureStyles(){Pe(),He()},mount(i){y&&y.remove(),y=document.createElement("div"),y.className="demo-phone-overlay",y.innerHTML=`
    <div class="demo-phone-glass-effect"></div>
    <div class="demo-phone-glass-tint"></div>
    <div class="demo-phone-glass-shine"></div>
    <div class="demo-phone-glass-text">
      <div class="demo-phone-card-wrapper">
        <div class="demo-phone-card">
          <div class="demo-phone-title">
            <div class="demo-phone-meta"><span class="demo-phone-timer">connecting...</span></div>
            <div class="demo-phone-meta"><span class="demo-phone-bot"></span></div>
            <div class="demo-phone-meta"><span class="demo-phone-number"></span></div>
          </div>
          <div class="demo-phone-wave" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span><span></span>
            <span></span><span></span><span></span><span></span><span></span><span></span>
          </div>
          <div class="demo-phone-keypad-wrapper">
            <div class="demo-phone-keypad">
              <button class="demo-phone-btn" data-key="1"><span class="n">1</span></button>
              <button class="demo-phone-btn" data-key="2"><span class="n">2</span><span class="l">ABC</span></button>
              <button class="demo-phone-btn" data-key="3"><span class="n">3</span><span class="l">DEF</span></button>
              <button class="demo-phone-btn" data-key="4"><span class="n">4</span><span class="l">GHI</span></button>
              <button class="demo-phone-btn" data-key="5"><span class="n">5</span><span class="l">JKL</span></button>
              <button class="demo-phone-btn" data-key="6"><span class="n">6</span><span class="l">MNO</span></button>
              <button class="demo-phone-btn" data-key="7"><span class="n">7</span><span class="l">PQRS</span></button>
              <button class="demo-phone-btn" data-key="8"><span class="n">8</span><span class="l">TUV</span></button>
              <button class="demo-phone-btn" data-key="9"><span class="n">9</span><span class="l">WXYZ</span></button>
              <button class="demo-phone-btn" data-key="*"><span class="n">*</span></button>
              <button class="demo-phone-btn" data-key="0"><span class="n">0</span><span class="l">+</span></button>
              <button class="demo-phone-btn" data-key="#"><span class="n">#</span></button>
            </div>
            <div class="demo-phone-actions">
              <button class="control demo-phone-btn demo-phone-mute" title="Mute/Unmute" aria-label="Mute/Unmute"><i class="bi bi-mic" aria-hidden="true"></i></button>
              <button class="hangup demo-phone-btn demo-phone-danger demo-phone-hangup" title="End Call" aria-label="End call"><i class="bi bi-telephone-x" aria-hidden="true"></i></button>
            </div>
          </div>
        </div>
        <div class="demo-phone-device-stripe"></div>
        <div class="demo-phone-device-header"></div>
        <div class="demo-phone-device-sensors"></div>
        <div class="demo-phone-device-btns"></div>
        <div class="demo-phone-device-power"></div>
      </div>
    </div>
    <svg style="display: none">
      <filter id="demo-phone-glass-distortion" x="0%" y="0%" width="100%" height="100%" filterUnits="objectBoundingBox">
        <feTurbulence type="fractalNoise" baseFrequency="0.01 0.01" numOctaves="1" seed="5" result="turbulence" />
        <feComponentTransfer in="turbulence" result="mapped">
        <feFuncR type="gamma" amplitude="1" exponent="10" offset="0.5" />
        <feFuncG type="gamma" amplitude="0" exponent="1" offset="0" />
        <feFuncB type="gamma" amplitude="0" exponent="1" offset="0.5" />
        </feComponentTransfer>
        <feGaussianBlur in="turbulence" stdDeviation="3" result="softMap" />
        <feSpecularLighting in="softMap" surfaceScale="5" specularConstant="1" specularExponent="100" lighting-color="white" result="specLight">
        <fePointLight x="-200" y="-200" z="300" />
        </feSpecularLighting>
        <feComposite in="specLight" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="litImage" />
        <feDisplacementMap in="SourceGraphic" in2="softMap" scale="150" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
    `,document.body.appendChild(y);const e=y.querySelector(".demo-phone-number"),a=y.querySelector(".demo-phone-bot");e&&(e.textContent=i.number||"Unknown"),a&&(a.textContent=i.botLabel||"Bot");const o=y.querySelector(".demo-phone-card-wrapper");o&&(o.classList.add("crt-enter"),o.addEventListener("animationend",()=>{o.classList.remove("crt-enter")},{once:!0}));const s=y.querySelector(".demo-phone-mute");s==null||s.addEventListener("click",()=>i.onMuteToggle());const t=y.querySelector(".demo-phone-hangup");t==null||t.addEventListener("click",()=>i.onHangup());const c=y.querySelector(".demo-phone-keypad");c==null||c.querySelectorAll(".demo-phone-btn").forEach(g=>{g.addEventListener("click",()=>{const d=g.getAttribute("data-key")||g.textContent||"";i.onDTMF(d.trim())})});const r=y.querySelector(".demo-phone-timer");return{startTimer:()=>{J=Date.now(),j&&window.clearInterval(j),j=window.setInterval(()=>{if(J!=null&&r){const g=Math.floor((Date.now()-J)/1e3),d=String(Math.floor(g/60)).padStart(2,"0"),m=String(g%60).padStart(2,"0");r.textContent=`${d}:${m}`}},500)},stop:()=>{j&&window.clearInterval(j),j=null,J=null;const g=()=>{y&&(y.remove(),y=null)},d=document.querySelector(".demo-phone-card-wrapper");if(d){d.classList.add("crt-exit");let m=!1;d.addEventListener("animationend",()=>{m||(m=!0,g())},{once:!0}),setTimeout(()=>{m||(m=!0,g())},400)}else g()},setMuted:g=>{const d=s==null?void 0:s.querySelector("i");d&&(d.className=g?"bi bi-mic-mute":"bi bi-mic"),s==null||s.setAttribute("aria-label",g?"Unmute":"Mute"),g?s==null||s.classList.add("demo-phone-muted"):s==null||s.classList.remove("demo-phone-muted")},getWaveBars:()=>{const g=(y==null?void 0:y.querySelectorAll(".demo-phone-wave span"))||null;return g?Array.from(g):null},getRootElement:()=>y}}};let f=null,O=null,Z=null;function Ue(){const i="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css";if(!Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(a=>a.href.includes("bootstrap-icons"))){const a=document.createElement("link");a.rel="stylesheet",a.href=i,a.id="savg-c2c-bootstrap-icons",document.head.appendChild(a)}}function _e(){if(document.getElementById("demo-bar-styles"))return;const i=document.createElement("style");i.id="demo-bar-styles",i.textContent=`
  .demo-bar-wrap { position: fixed; left: 12px; right: 12px; bottom: 12px; z-index: 99999; }
  .demo-bar { display: flex; height: 150px; align-items: center; justify-content: space-between; gap: 12px; background: rgba(14,14,17,.95); color: #fff; border: 1px solid #2a2a2d; border-radius: 14px; padding: 10px 14px; font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; }
  .demo-bar-left { display: flex; flex-direction: column; align-items: center; gap: 14px; min-width: 220px; }
  .demo-bar-id { display: flex; align-items: center; gap: 10px; }
  .demo-bar-avatar { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: #222; }
  .demo-bar-name { font-weight: 600; font-size: 16px; }
  .demo-bar-mid { display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 6px; flex: 1; min-width: 220px; }
  .demo-bar-wave { display: flex; align-items: flex-end; justify-content: center; gap: 4px; height: 64px; width: 100%; max-width: 540px; }
  .demo-bar-wave span { display: block; width: 12px; height: 6px; background: #4da3ff; border-radius: 2px; opacity: .9; }
  .demo-bar-wave span:nth-child(odd){ background:#4da3ff; }
  .demo-bar-wave span:nth-child(even){ background:#2ecc71; }
  .demo-bar-hint { font-size: 12px; color: #cbd5e1; opacity: .8; }
  .demo-bar-right { display: flex; flex-direction: column; align-items: center; gap: 12px; min-width: 220px; justify-content: flex-end; }
  .demo-bar-timer { font-variant-numeric: tabular-nums; opacity: .9; font-size: 16px; }
  .demo-bar-controls { display: grid; grid-template-columns: repeat(2, auto); gap: 6px; align-items: center; }
  .demo-bar-icon { display: grid; place-items: center; height: 36px; aspect-ratio: 16/9; border-radius: 10px; border: 1px solid #343439; background: #232326; color: #e8eaed; cursor: pointer; }
  .demo-bar-icon:hover { background: #2a2a30; }
  .demo-bar-icon.end { background: #c23616; border-color: #c23616; color: #fff; grid-column: span 2; aspect-ratio: unset; }
  .demo-bar-icon.end:hover { background: #d63031; border-color: #d63031; }
  .demo-bar-icon.muted { background: #777; color: #111; }
  .demo-bar-divider { width: 1px; height: 38px; background: #2a2a2d; display: none; }
  .demo-bar-dtmf { position: absolute; bottom: calc(100% + 8px); background: #0f0f12; border: 1px solid #2a2a2d; border-radius: 12px; padding: 10px; z-index: 100000; }
  .demo-bar-dtmf.hidden { display: none; }
  .demo-bar-dtmf-grid { display: grid; grid-template-columns: repeat(3, 44px); gap: 6px; justify-content: center; }
  .demo-bar-dtmf-key { width: 44px; height: 44px; border-radius: 10px; background: #232326; color: #fff; border: 1px solid #343439; cursor: pointer; }
  .demo-bar-dtmf-key:hover { background: #2a2a30; }
  @media (max-width: 720px) {
    .demo-bar-name { display: none; }
    .demo-bar-hint { display: none; }
  }
  `,document.head.appendChild(i)}const Ge={ensureStyles(){_e(),Ue()},mount(i){f&&f.remove();const e=document.createElement("div");e.className="demo-bar-wrap",e.innerHTML=`
      <div class="demo-bar">
        <div class="demo-bar-left">
          <div class="demo-bar-id">
            <div class="demo-bar-avatar bot" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="6" width="16" height="10" rx="2" fill="#ffffff"></rect>
                <circle cx="9" cy="11" r="1.5" fill="#0E0E11"></circle>
                <circle cx="15" cy="11" r="1.5" fill="#0E0E11"></circle>
              </svg>
            </div>
            <div class="demo-bar-name"></div>
            
          </div>
          <div class="demo-bar-number" style="font-size: 12px; color: #ccc;"></div>
        </div>
        <div class="demo-bar-mid">
          <div class="demo-bar-wave" aria-hidden="true"></div>
        </div>
        <div class="demo-bar-right">
          <div class="demo-bar-timer">Connecting...</div>
          <div class="demo-bar-controls">
            <button class="demo-bar-icon demo-bar-mute" title="Mute/Unmute" aria-label="Mute/Unmute"><i class="bi bi-mic" aria-hidden="true"></i></button>
            <button class="demo-bar-icon demo-bar-keypad" title="Keypad" aria-label="Keypad"><i class="bi bi-grid-3x3-gap" aria-hidden="true"></i></button>
            <button class="demo-bar-icon end demo-bar-end" title="End Call" aria-label="End call"><i class="bi bi-telephone-x" aria-hidden="true"></i></button>
          </div>
          <div class="demo-bar-dtmf hidden" aria-hidden="true">
            <div class="demo-bar-dtmf-grid">
              <button class="demo-bar-dtmf-key" data-key="1">1</button>
              <button class="demo-bar-dtmf-key" data-key="2">2</button>
              <button class="demo-bar-dtmf-key" data-key="3">3</button>
              <button class="demo-bar-dtmf-key" data-key="4">4</button>
              <button class="demo-bar-dtmf-key" data-key="5">5</button>
              <button class="demo-bar-dtmf-key" data-key="6">6</button>
              <button class="demo-bar-dtmf-key" data-key="7">7</button>
              <button class="demo-bar-dtmf-key" data-key="8">8</button>
              <button class="demo-bar-dtmf-key" data-key="9">9</button>
              <button class="demo-bar-dtmf-key" data-key="*">*</button>
              <button class="demo-bar-dtmf-key" data-key="0">0</button>
              <button class="demo-bar-dtmf-key" data-key="#">#</button>
            </div>
          </div>
        </div>
      </div>
    `,document.body.appendChild(e),f=e;const a=f.querySelector(".demo-bar-name"),o=f.querySelector(".demo-bar-number");a&&(a.textContent=i.botLabel||""),o&&(o.textContent=i.number||"");const s=f.querySelector(".demo-bar-wave");if(s)for(let d=0;d<12;d++){const m=document.createElement("span");s.appendChild(m)}const t=f.querySelector(".demo-bar-mute"),c=f.querySelector(".demo-bar-end"),r=f.querySelector(".demo-bar-keypad"),n=f.querySelector(".demo-bar-dtmf");t==null||t.addEventListener("click",()=>i.onMuteToggle()),c==null||c.addEventListener("click",()=>i.onHangup()),r==null||r.addEventListener("click",()=>{if(!n)return;n.classList.contains("hidden")?(n.classList.remove("hidden"),n.setAttribute("aria-hidden","false")):(n.classList.add("hidden"),n.setAttribute("aria-hidden","true"))}),n==null||n.querySelectorAll(".demo-bar-dtmf-key").forEach(d=>{d.addEventListener("click",()=>{const m=d.getAttribute("data-key")||"";m&&i.onDTMF(m)})});const l=f.querySelector(".demo-bar-timer");return{startTimer:()=>{Z=Date.now(),O&&window.clearInterval(O),O=window.setInterval(()=>{if(!l||Z==null)return;const d=Math.floor((Date.now()-Z)/1e3),m=String(Math.floor(d/60)).padStart(2,"0"),v=String(d%60).padStart(2,"0");l.textContent=`${m}:${v}`},500)},stop:()=>{O&&window.clearInterval(O),O=null,Z=null,f==null||f.remove(),f=null},setMuted:d=>{const m=f==null?void 0:f.querySelector(".demo-bar-mute");if(!m)return;const v=m.querySelector("i");v&&(v.className=d?"bi bi-mic-mute":"bi bi-mic"),m.classList.toggle("muted",d),m.setAttribute("aria-label",d?"Unmute":"Mute")},getWaveBars:()=>{const d=(f==null?void 0:f.querySelectorAll(".demo-bar-wave span"))||null;return d?Array.from(d):null}}}};let K=null;const N={core:"#ffffff",mid:"#1077d7",accent:"#60a5fa",response:"#ec4899",error:"#ef4444"};function Ve(){if(document.getElementById("demo-orb-styles"))return;const i=document.createElement("style");i.id="demo-orb-styles",i.textContent=`
  .demo-orb-wrap {
    position: fixed; inset: 0; display: flex; align-items: center; justify-content: center;
    backdrop-filter: blur(6px); z-index: 99999;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  }
  .demo-orb-container {
    position: relative; width: 340px; height: 340px;
    display: flex; align-items: center; justify-content: center;
    user-select: none;
  }
  .demo-orb-glow {
    position: absolute; width: 70%; height: 70%; border-radius: 50%;
    background: radial-gradient(circle, var(--orb-mid) 0%, transparent 70%);
    filter: blur(35px); opacity: 0.2;
    transition: transform 0.7s ease-out, opacity 0.3s;
  }
  .demo-orb-shell {
    position: absolute; inset: 0; border-radius: 50%;
    border: 1px solid rgba(226, 232, 240, 0.5);
    overflow: hidden;
    background: linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.2) 100%);
    backdrop-filter: blur(4px);
    transition: all 0.3s ease;
    box-shadow: 0 20px 40px -10px rgba(16, 119, 215, 0.25);
  }
  .demo-orb-shell.error {
    box-shadow: 0 10px 40px var(--orb-error);
    animation: demo-orb-shake 0.5s ease-in-out infinite;
  }
  .demo-orb-shell.listening {
    box-shadow: 0 10px 50px var(--orb-mid);
  }
  .demo-orb-shell.idle {
    animation: demo-orb-float 6s ease-in-out infinite;
  }
  
  .demo-orb-shell-hl1 {
    position: absolute; top: 15%; left: 15%; width: 30%; height: 15%; 
    border-radius: 100%; background: white; transform: rotate(-45deg); 
    opacity: 0.9; filter: blur(12px);
  }
  .demo-orb-shell-hl2 {
    position: absolute; top: 20%; left: 20%; width: 10%; height: 5%; 
    border-radius: 100%; background: white; transform: rotate(-45deg); 
    opacity: 1; filter: blur(1px);
  }

  @keyframes demo-orb-float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-6px); }
  }
  @keyframes demo-orb-shake {
    0% { transform: translate(1px, 1px) rotate(0deg); }
    10% { transform: translate(-1px, -2px) rotate(-1deg); }
    20% { transform: translate(-3px, 0px) rotate(1deg); }
    30% { transform: translate(3px, 2px) rotate(0deg); }
    40% { transform: translate(1px, -1px) rotate(1deg); }
    50% { transform: translate(-1px, 2px) rotate(-1deg); }
    60% { transform: translate(-3px, 1px) rotate(0deg); }
    70% { transform: translate(3px, 1px) rotate(-1deg); }
    80% { transform: translate(-1px, -1px) rotate(1deg); }
    90% { transform: translate(1px, 2px) rotate(0deg); }
    100% { transform: translate(1px, -2px) rotate(-1deg); }
  }
  
  .demo-orb-canvas {
    position: absolute; inset: 0; pointer-events: none; z-index: 10;
    width: 100%; height: 100%;
  }
  
  .demo-orb-controls {
    position: absolute; bottom: -80px; display: flex; gap: 24px; align-items: center; justify-content: center; width: 100%;
  }
  
  .demo-orb-btn {
    background: rgba(255,255,255,0.9); border: 1px solid rgba(0,0,0,0.1);
    border-radius: 50%; width: 64px; height: 64px; display: grid; place-items: center;
    font-size: 20px; cursor: pointer; color: #334155; transition: all 0.2s;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05); padding: 0;
  }
  .demo-orb-btn.mute {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
  .demo-orb-btn.hangup {
    width: 120px; height: 60px; border-radius: 100px; font-size: 24px; background: #ef4444; color: white; border-color: #ef4444; z-index: 9;
  }
  .demo-orb-btn.hangup:hover { background: #dc2626; transform: translateY(-1px) scale(1.05); box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3); }
  .demo-orb-btn:not(.hangup):hover { background: #3b82f644; box-shadow: 0 4px 8px rgba(0,0,0,0.08); color: #000;}
  .demo-orb-btn.muted { background: #3b82f6; color: white; border-color: #3b82f6; }
  
  .demo-orb-status {
    position: absolute; top: -60px; text-align: center;
    display: flex; flex-direction: column; gap: 4px;
    width: 100%;
  }
  .demo-orb-bot-name {
    font-size: 24px; font-weight: 600; color: #1e293b;
  }
  .demo-orb-bot-number {
    font-size: 14px; color: #64748b; font-family: monospace;
  }
  .demo-orb-glass-wrapper {
    position: relative;
    overflow: visible;
    color: white;
    cursor: default;
    border-radius: 0.75rem;
    padding: 0;
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 2.2);
    box-shadow: 0 6px 6px rgba(0, 0, 0, 0.2), 0 0 20px rgba(0, 0, 0, 0.1), 0 -1px 1px 0 white, 0 1px 1px 0 white, 1px 1px 1px 0 rgba(0, 0, 0, 0.2), -1px 0 1px 0 rgba(0, 0, 0, 0.2), 0 0 10px rgba(0, 0, 0, 0.1);
}

.demo-orb-glass-effect {
    position: absolute;
    z-index: 0;
    inset: 0;
    backdrop-filter: blur(2px);
    filter: url(#demo-orb-glass-distortion);
    overflow: hidden;
    isolation: isolate;
    border-radius: inherit;
}

.demo-orb-glass-tint {
    z-index: 1;
    position: absolute;
    inset: 0;
    background: rgba(255, 255, 255, 0.15);
    border-radius: inherit;
}

.demo-orb-glass-shine {
    position: absolute;
    inset: 0;
    z-index: 2;
    overflow: hidden;
    box-shadow: inset 2px 2px 1px 0 rgba(255, 255, 255, 0.5), inset -1px -1px 1px 1px rgba(255, 255, 255, 0.5);
    border-radius: inherit;
}

.demo-orb-glass-content {
    z-index: 3;
    position: relative;
    border-radius: inherit;
    height: 100%;
    width: 100%;
}
  `;const e=document.documentElement;e.style.setProperty("--orb-core",N.core),e.style.setProperty("--orb-mid",N.mid),e.style.setProperty("--orb-accent",N.accent),e.style.setProperty("--orb-response",N.response),e.style.setProperty("--orb-error",N.error),document.head.appendChild(i)}class We{constructor(e,a,o){this.shell=a,this.statusEl=o,this.state="idle",this.rafId=null,this.time=0,this.size=340,this.amplitude=0,this.targetAmplitude=0,this.audioCtx=null,this.remoteAnalyser=null,this.localAnalyser=null,this.dataArrayRemote=null,this.dataArrayLocal=null,this.handleResize=()=>this.resize(),this.loop=()=>{this.rafId=requestAnimationFrame(this.loop),this.time+=.01;const s=this.time,{width:t,height:c}=this.canvas,r=this.size/2,n=this.size/2,l=this.size/2*.8;let u=0,h=0;this.remoteAnalyser&&this.dataArrayRemote&&(u=this.getAverageVolume(this.remoteAnalyser,this.dataArrayRemote)),this.localAnalyser&&this.dataArrayLocal&&(h=this.getAverageVolume(this.localAnalyser,this.dataArrayLocal)),this.state!=="error"&&(u>.05?(this.setState("responding"),this.targetAmplitude=Math.min(1,u*2)):(this.setState("listening"),h>.05?this.targetAmplitude=Math.min(1,h*2):this.targetAmplitude=.05)),this.amplitude+=(this.targetAmplitude-this.amplitude)*.1;const p=this.ctx;p.clearRect(0,0,this.size,this.size);const g=N;if(this.state==="idle"){p.globalAlpha=.6;for(let d=0;d<3;d++){const m=l*.8+Math.sin(s*2+d)*5;p.strokeStyle=g.mid,p.lineWidth=1.5,p.beginPath(),p.arc(r,n,m,0,Math.PI*2),p.stroke()}}else if(this.state==="listening"){p.globalAlpha=.9,p.lineWidth=2,p.strokeStyle=g.mid,p.beginPath();const d=100;for(let m=0;m<=d;m++){const v=m/d*Math.PI*2,W=Math.sin(v*6+s*5)*Math.cos(v*3-s)*(30*this.amplitude),B=l*.9+W,b=r+Math.cos(v)*B,x=n+Math.sin(v)*B;m===0?p.moveTo(b,x):p.lineTo(b,x)}p.stroke(),p.strokeStyle=g.accent,p.globalAlpha=.5,p.beginPath(),p.arc(r,n,l*.6,0,Math.PI*2),p.stroke()}else if(this.state==="responding"){p.globalAlpha=.9,p.lineWidth=2,p.strokeStyle=g.response,p.beginPath();const d=100;for(let m=0;m<=d;m++){const v=m/d*Math.PI*2,W=Math.sin(v*6+s*5)*Math.cos(v*3-s)*(30*this.amplitude),B=l*.9+W,b=r+Math.cos(v)*B,x=n+Math.sin(v)*B;m===0?p.moveTo(b,x):p.lineTo(b,x)}p.stroke(),p.strokeStyle=g.response,p.globalAlpha=.5,p.beginPath(),p.arc(r,n,l*.6,0,Math.PI*2),p.stroke()}else if(this.state==="error"){p.strokeStyle=g.error,p.lineWidth=1;for(let d=0;d<10;d++){if(Math.random()>.8)continue;const m=Math.random()*Math.PI*2,v=l*(.8+Math.random()*.3);p.beginPath(),p.arc(r,n,v,m,m+.5),p.stroke()}}},this.canvas=e,this.ctx=e.getContext("2d"),this.resize(),window.addEventListener("resize",this.handleResize),this.loop()}resize(){const e=window.devicePixelRatio||1;this.canvas.width=this.size*e,this.canvas.height=this.size*e,this.ctx.scale(e,e),this.canvas.style.width=`${this.size}px`,this.canvas.style.height=`${this.size}px`}setState(e){this.state!==e&&(this.state=e,this.shell.classList.remove("idle","listening","error"),(e==="idle"||e==="thinking")&&this.shell.classList.add("idle"),e==="listening"&&this.shell.classList.add("listening"),e==="error"&&this.shell.classList.add("error"),this.statusEl.textContent=e)}setAudioStreams(e,a){try{const o=window.AudioContext||window.webkitAudioContext;if(!o)return;this.audioCtx&&this.audioCtx.close(),this.audioCtx=new o;const s=this.audioCtx,t=s.createMediaStreamSource(e);if(this.remoteAnalyser=s.createAnalyser(),this.remoteAnalyser.fftSize=256,this.remoteAnalyser.smoothingTimeConstant=.5,t.connect(this.remoteAnalyser),this.dataArrayRemote=new Uint8Array(this.remoteAnalyser.frequencyBinCount),a){const c=s.createMediaStreamSource(a);this.localAnalyser=s.createAnalyser(),this.localAnalyser.fftSize=256,this.localAnalyser.smoothingTimeConstant=.5,c.connect(this.localAnalyser),this.dataArrayLocal=new Uint8Array(this.localAnalyser.frequencyBinCount)}s.resume()}catch(o){console.error("Orb Audio setup failed",o)}}cleanup(){this.rafId&&cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.audioCtx&&this.audioCtx.close()}getAverageVolume(e,a){e.getByteFrequencyData(a);let o=0;const s=2,t=Math.min(a.length,50);for(let c=s;c<t;c++)o+=a[c];return o/(t-s)/255}}function Ye(){const i="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css";if(!Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(e=>e.href.includes("bootstrap-icons"))){const e=document.createElement("link");e.rel="stylesheet",e.href=i,e.id="savg-c2c-bootstrap-icons",document.head.appendChild(e)}}const Xe={ensureStyles(){Ve(),Ye()},mount(i){K&&K.remove();const e=document.createElement("div");e.className="demo-orb-wrap";const a=document.createElement("div");a.className="demo-orb-container",a.innerHTML=`
    <div class="demo-orb-glass-wrapper rounded-full" style="width: 100%; height: 100%; border-radius: 9999px;">
    <div class="demo-orb-glass-effect"></div>
    <div class="demo-orb-glass-tint"></div>
    <div class="demo-orb-glass-shine"></div>
    <div class="demo-orb-glass-content">
       <div class="demo-orb-status">
          <div class="demo-orb-bot-name"></div>
          <div class="demo-orb-bot-number"></div>
        </div>
        <div class="demo-orb-glow"></div>
        <div class="demo-orb-shell idle">
            <div class="demo-orb-shell-hl1"></div>
            <div class="demo-orb-shell-hl2"></div>
        </div>
        <canvas class="demo-orb-canvas"></canvas>
        <button class="demo-orb-btn mute" aria-label="Mute"><i class="bi bi-mic"></i></button>
       
          
        </div>
        <svg aria-hidden="true" style="display: none;">
          <filter id="demo-orb-glass-distortion" x="0%" y="0%" width="100%" height="100%" filterUnits="objectBoundingBox"><feTurbulence type="fractalNoise" baseFrequency="0.01 0.01" numOctaves="1" seed="5" result="turbulence"></feTurbulence><feComponentTransfer in="turbulence" result="mapped"><feFuncR type="gamma" amplitude="1" exponent="10" offset="0.5"></feFuncR><feFuncG type="gamma" amplitude="0" exponent="1" offset="0"></feFuncG><feFuncB type="gamma" amplitude="0" exponent="1" offset="0.5"></feFuncB></feComponentTransfer><feGaussianBlur in="turbulence" stdDeviation="3" result="softMap"></feGaussianBlur><feSpecularLighting in="softMap" surfaceScale="5" specularConstant="1" specularExponent="100" lighting-color="white" result="specLight"><fePointLight x="-200" y="-200" z="300"></fePointLight></feSpecularLighting><feComposite in="specLight" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="litImage"></feComposite><feDisplacementMap in="SourceGraphic" in2="softMap" scale="150" xChannelSelector="R" yChannelSelector="G"></feDisplacementMap></filter>
        </svg>
        <div class="demo-orb-controls">
            <button class="demo-orb-btn hangup" aria-label="Hang Up"><i class="bi bi-telephone-x"></i></button>
        </div>
        </div>
            </div>
    `,e.appendChild(a),document.body.appendChild(e),K=e;const o=a.querySelector("canvas"),s=a.querySelector(".demo-orb-shell"),t=document.createElement("div"),c=new We(o,s,t),r=a.querySelector(".mute"),n=a.querySelector(".hangup"),l=a.querySelector(".demo-orb-bot-name"),u=a.querySelector(".demo-orb-bot-number");return l.textContent=i.botLabel||"Assistant",u.textContent=i.number||"Connecting...",r.addEventListener("click",()=>i.onMuteToggle()),n.addEventListener("click",()=>i.onHangup()),{startTimer:()=>{},stop:()=>{c.cleanup(),e.remove(),K=null},setMuted:h=>{const p=r.querySelector("i");p&&(p.className=h?"bi bi-mic-mute":"bi bi-mic"),r.classList.toggle("muted",h)},setAudioStreams:(h,p)=>c.setAudioStreams(h,p)}}};function T(i){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;const a=new e,o=a.createMediaStreamSource(i),s=a.createAnalyser();s.fftSize=256,s.smoothingTimeConstant=.5,o.connect(s);const t=new Uint8Array(s.frequencyBinCount);return{ctx:a,analyser:s,data:t,cleanup(){a.close()}}}function F(i,e){i.getByteFrequencyData(e);let a=0;const o=2,s=Math.min(e.length,50);for(let t=o;t<s;t++)a+=e[t];return a/(s-o)/255}function z(i){const e=Math.floor(i/60),a=i%60;return`${e.toString().padStart(2,"0")}:${a.toString().padStart(2,"0")}`}let Q=null;function Je(){if(document.getElementById("orb-classic-styles"))return;const i=document.createElement("style");i.id="orb-classic-styles",i.textContent=`
  .orb-classic-wrap {
    position: fixed;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 99999;
    pointer-events: none;
    font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    backdrop-filter: blur(6px);
  }
  .orb-classic-container {
    position: relative;
    z-index: 10;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3rem;
    width: 100%;
    max-width: 28rem;
    pointer-events: auto;
  }
  .orb-classic-status {
    text-align: center;
    transition: all 0.5s ease;
  }
  .orb-classic-status h2 {
    margin: 0 0 0.5rem 0;
    font-size: 2.25rem;
    line-height: 2.5rem;
    font-weight: 300;
    letter-spacing: -0.025em;
    color: #312e81;
    transition: color 0.3s;
  }
  .orb-classic-status p {
    margin: 0;
    font-size: 0.75rem;
    line-height: 1rem;
    font-weight: 700;
    color: #94a3b8;
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }

  .orb-classic-visual {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 300px;
    height: 300px;
  }

  .orb-classic-ripple {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    border-radius: 9999px;
    transition: all 0.1s linear;
  }
  .orb-classic-ripple-1 {
    border: 1px solid rgba(99, 102, 241, 0.2);
    background: rgba(99, 102, 241, 0.05);
  }
  .orb-classic-ripple-2 {
    border: 1px solid rgba(99, 102, 241, 0.3);
    transition: all 0.3s ease-out;
  }

  .orb-classic-core {
    position: relative;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 8rem;
    height: 8rem;
    border-radius: 9999px;
    background: #4f46e5;
    box-shadow:
      0 20px 25px -5px rgba(99, 102, 241, 0.5),
      0 10px 10px -5px rgba(99, 102, 241, 0.04);
    transition: all 0.5s ease;
  }
  .orb-classic-core-grad {
    position: absolute;
    inset: 0;
    border-radius: 9999px;
    background: linear-gradient(to top right, #4f46e5, #a855f7);
    opacity: 0.9;
  }
  .orb-classic-icon {
    position: relative;
    z-index: 20;
    color: #ffffff;
  }
  .orb-classic-pulse {
    width: 0.75rem;
    height: 0.75rem;
    border-radius: 9999px;
    background: #ffffff;
    animation: orb-classic-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }

  .orb-classic-controls {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    padding: 0.5rem;
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(12px);
    border-radius: 9999px;
    box-shadow:
      0 20px 25px -5px rgba(0, 0, 0, 0.1),
      0 10px 10px -5px rgba(0, 0, 0, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.4);
  }
  .orb-classic-btn {
    padding: 1rem;
    border-radius: 9999px;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
  }
  .orb-classic-btn:hover {
    transform: scale(1.05);
  }
  .orb-classic-btn:active {
    transform: scale(0.95);
  }

  .orb-classic-btn-mute {
    background: #f1f5f9;
    color: #475569;
  }
  .orb-classic-btn-mute:hover {
    background: #e2e8f0;
  }
  .orb-classic-btn-mute.active {
    background: #ef4444;
    color: #ffffff;
  }

  .orb-classic-btn-end {
    background: #0f172a;
    color: #ffffff;
  }
  .orb-classic-btn-end:hover {
    background: #1e293b;
  }

  @keyframes orb-classic-pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
  `,document.head.appendChild(i)}const ee={MIC:'<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',MIC_OFF:'<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',PHONE_OFF:'<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><line x1="23" y1="1" x2="1" y2="23"/></svg>'};class Ze{constructor(e,a,o,s){this.ripple1=e,this.ripple2=a,this.durationEl=o,this.statusTextEl=s,this.analyserInfo=null,this.volume=0,this.rafId=null,this.startMs=Date.now(),this.muted=!1,this.loop=()=>{if(this.rafId=requestAnimationFrame(this.loop),this.analyserInfo){const r=F(this.analyserInfo.analyser,this.analyserInfo.data)*100;this.volume+=(r-this.volume)*.2}else this.volume=Math.sin(Date.now()/1e3)*5+5;const t=this.volume;if(this.ripple1){const r=140+t*2;this.ripple1.style.width=`${r}px`,this.ripple1.style.height=`${r}px`,this.ripple1.style.opacity=String(Math.max(0,.6-t/150))}if(this.ripple2){const r=120+t*1.5;this.ripple2.style.width=`${r}px`,this.ripple2.style.height=`${r}px`,this.ripple2.style.opacity=String(Math.max(0,.8-t/150))}const c=Math.floor((Date.now()-this.startMs)/1e3);this.durationEl&&(this.durationEl.textContent=z(c)),this.statusTextEl&&(this.statusTextEl.textContent=this.muted?"Muted":"Connected")},this.loop()}setMuted(e){this.muted=e}setAudioStreams(e,a){this.analyserInfo&&(this.analyserInfo.cleanup(),this.analyserInfo=null);const o=T(e);o&&(this.analyserInfo=o)}cleanup(){this.rafId&&cancelAnimationFrame(this.rafId),this.analyserInfo&&this.analyserInfo.cleanup()}}const Ke={ensureStyles(){Je()},mount(i){Q&&Q.remove();const e=document.createElement("div");e.className="orb-classic-wrap",e.innerHTML=`
      <div class="orb-classic-container">
        <div class="orb-classic-status">
          <h2 id="orb-classic-heading">Connected</h2>
          <p id="orb-classic-status-text">Ready</p>
        </div>

        <div class="orb-classic-visual">
          <div class="orb-classic-ripple orb-classic-ripple-1"></div>
          <div class="orb-classic-ripple orb-classic-ripple-2"></div>
          <div class="orb-classic-core">
            <div class="orb-classic-core-grad"></div>
            <div class="orb-classic-icon">
              <div class="orb-classic-pulse"></div>
            </div>
          </div>
        </div>

        <div class="orb-classic-controls">
          <button class="orb-classic-btn orb-classic-btn-mute" id="orb-classic-mute">
            ${ee.MIC}
          </button>
          <button class="orb-classic-btn orb-classic-btn-end" id="orb-classic-hangup">
            ${ee.PHONE_OFF}
          </button>
        </div>
      </div>
    `,document.body.appendChild(e),Q=e;const a=e.querySelector(".orb-classic-ripple-1"),o=e.querySelector(".orb-classic-ripple-2"),s=e.querySelector("#orb-classic-status-text"),t=e.querySelector("#orb-classic-heading"),c=e.querySelector("#orb-classic-mute"),r=e.querySelector("#orb-classic-hangup"),n=new Ze(a,o,t,s);return c.addEventListener("click",()=>i.onMuteToggle()),r.addEventListener("click",()=>i.onHangup()),{startTimer:()=>{},stop:()=>{n.cleanup(),e.remove(),Q=null},setMuted:l=>{c.classList.toggle("active",l),c.innerHTML=l?ee.MIC_OFF:ee.MIC,n.setMuted(l)},setAudioStreams:(l,u)=>{n.setAudioStreams(l,u)}}}};let te=null;function Qe(){if(document.getElementById("orb-holo-styles"))return;const i=document.createElement("style");i.id="orb-holo-styles",i.textContent=`
  .orb-holo-wrap {
    position: fixed;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 99999;
    pointer-events: none;
    font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    backdrop-filter: blur(6px);
  }
  .orb-holo-container {
    position: relative;
    z-index: 10;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3rem;
    width: 100%;
    max-width: 30rem;
    pointer-events: auto;
  }
  .orb-holo-status {
    text-align: center;
    transition: all 0.5s ease;
  }
  .orb-holo-status h2 {
    margin: 0 0 0.5rem 0;
    font-size: 2.25rem;
    line-height: 2.5rem;
    font-weight: 200;
    letter-spacing: -0.04em;
    color: #312e81;
    text-shadow: 0 1px 2px rgba(15, 23, 42, 0.15);
  }
  .orb-holo-status p {
    margin: 0;
    font-size: 0.75rem;
    line-height: 1rem;
    font-weight: 700;
    color: #94a3b8;
    text-transform: uppercase;
    letter-spacing: 0.3em;
  }

  .orb-holo-visual {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 400px;
    height: 400px;
  }

  .orb-holo-glow {
    position: absolute;
    inset: 0;
    border-radius: 9999px;
    background: rgba(79, 70, 229, 0.25);
    filter: blur(80px);
    opacity: 0.2;
    transform: scale(0.8);
    transition: transform 0.1s linear, opacity 0.1s linear;
  }

  .orb-holo-ripple {
    position: absolute;
    border-radius: 9999px;
    border: 1px solid rgba(129, 140, 248, 0.3);
    backdrop-filter: blur(2px);
    opacity: 0.4;
    transition: all 0.1s ease-out;
  }
  .orb-holo-ripple-outer {
    border-color: rgba(129, 140, 248, 0.2);
  }

  .orb-holo-core {
    position: relative;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 10rem;
    height: 10rem;
    border-radius: 9999px;
    transition: all 0.7s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .orb-holo-core-inner {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.9), transparent 55%),
                radial-gradient(circle at 70% 80%, rgba(255, 255, 255, 0.3), transparent 60%),
                linear-gradient(135deg, #4f46e5 0%, #7c3aed 40%, #ec4899 100%);
    box-shadow:
      0 24px 60px rgba(88, 28, 135, 0.7),
      0 0 0 1px rgba(255, 255, 255, 0.25);
    overflow: hidden;
  }

  .orb-holo-nebula {
    position: absolute;
    inset: -40%;
    background-image: conic-gradient(from 0deg, transparent 0deg, rgba(255, 255, 255, 0.5) 180deg, transparent 360deg);
    opacity: 0.3;
    mix-blend-mode: hard-light;
    animation: orb-holo-spin 4s linear infinite;
  }

  .orb-holo-gloss {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background:
      radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.9) 0%, transparent 40%),
      radial-gradient(circle at 10% 0%, rgba(255, 255, 255, 0.5) 0%, transparent 40%);
    mix-blend-mode: screen;
  }

  .orb-holo-ring {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.3);
  }

  .orb-holo-center-light {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: radial-gradient(circle, #ffffff 0%, transparent 60%);
    filter: blur(24px);
    mix-blend-mode: overlay;
    opacity: 0;
    transition: opacity 0.1s linear;
  }

  .orb-holo-center-dot {
    position: relative;
    z-index: 20;
    width: 1rem;
    height: 1rem;
    border-radius: 9999px;
    background: #ffffff;
    box-shadow: 0 0 25px rgba(255, 255, 255, 1);
    animation: orb-holo-dot-pulse 2s ease-in-out infinite;
  }

  .orb-holo-controls {
    display: flex;
    align-items: center;
    gap: 1.5rem;
  }
  .orb-holo-controls-inner {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    padding: 0.75rem 1.5rem;
    border-radius: 9999px;
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(18px);
    box-shadow:
      0 24px 60px rgba(15, 23, 42, 0.35),
      0 0 0 1px rgba(255, 255, 255, 0.6);
  }
  .orb-holo-btn {
    padding: 1rem;
    border-radius: 9999px;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
  }
  .orb-holo-btn:hover {
    transform: translateY(-1px) scale(1.05);
    box-shadow: 0 12px 25px rgba(15, 23, 42, 0.25);
  }
  .orb-holo-btn:active {
    transform: scale(0.96);
  }

  .orb-holo-btn-mute {
    background: rgba(255, 255, 255, 0.7);
    color: #111827;
  }
  .orb-holo-btn-mute.muted {
    background: #ef4444;
    color: #ffffff;
    box-shadow: 0 0 24px rgba(239, 68, 68, 0.7);
  }

  .orb-holo-btn-end {
    background: #020617;
    color: #ffffff;
  }

  @keyframes orb-holo-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes orb-holo-dot-pulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(0.85); opacity: 0.8; }
  }
  `,document.head.appendChild(i)}const ie={MIC:'<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',MIC_OFF:'<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',PHONE_OFF:'<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><line x1="23" y1="1" x2="1" y2="23"/></svg>'};class et{constructor(e,a,o,s,t,c){this.glowEl=e,this.innerRippleEl=a,this.outerRippleEl=o,this.centerLightEl=s,this.timerEl=t,this.subStatusEl=c,this.analyserInfo=null,this.volume=0,this.rafId=null,this.startMs=Date.now(),this.muted=!1,this.loop=()=>{if(this.rafId=requestAnimationFrame(this.loop),this.analyserInfo){const h=F(this.analyserInfo.analyser,this.analyserInfo.data)*100;this.volume+=(h-this.volume)*.18}else this.volume=Math.sin(Date.now()/900)*4+6;const r=this.volume;if(this.glowEl){const h=.8+r/100,p=.2+r/250;this.glowEl.style.transform=`scale(${h})`,this.glowEl.style.opacity=String(Math.max(.15,Math.min(.9,p)))}const n=160+r*3,l=200+r*4;if(this.innerRippleEl&&(this.innerRippleEl.style.width=`${n}px`,this.innerRippleEl.style.height=`${n}px`,this.innerRippleEl.style.opacity=String(Math.max(0,.5-r/150))),this.outerRippleEl&&(this.outerRippleEl.style.width=`${l}px`,this.outerRippleEl.style.height=`${l}px`,this.outerRippleEl.style.opacity=String(Math.max(0,.3-r/150))),this.centerLightEl){const h=Math.min(1,r/90);this.centerLightEl.style.opacity=String(h)}const u=Math.floor((Date.now()-this.startMs)/1e3);this.timerEl&&(this.timerEl.textContent=z(u)),this.subStatusEl&&(this.subStatusEl.textContent=this.muted?"Audio Muted":"Online")},this.loop()}setMuted(e){this.muted=e}setAudioStreams(e,a){this.analyserInfo&&(this.analyserInfo.cleanup(),this.analyserInfo=null);const o=T(e);o&&(this.analyserInfo=o)}cleanup(){this.rafId&&cancelAnimationFrame(this.rafId),this.analyserInfo&&this.analyserInfo.cleanup()}}const tt={ensureStyles(){Qe()},mount(i){te&&te.remove();const e=document.createElement("div");e.className="orb-holo-wrap",e.innerHTML=`
      <div class="orb-holo-container">
        <div class="orb-holo-status">
          <h2 id="orb-holo-title">${i.botLabel||"Aira Assistant"}</h2>
          <p id="orb-holo-sub">Online</p>
        </div>

        <div class="orb-holo-visual">
          <div class="orb-holo-glow"></div>

          <div class="orb-holo-ripple" data-kind="inner"></div>
          <div class="orb-holo-ripple orb-holo-ripple-outer" data-kind="outer"></div>

          <div class="orb-holo-core">
            <div class="orb-holo-core-inner">
              <div class="orb-holo-nebula"></div>
              <div class="orb-holo-gloss"></div>
              <div class="orb-holo-ring"></div>
              <div class="orb-holo-center-light"></div>
            </div>
            <div class="orb-holo-center-dot"></div>
          </div>
        </div>

        <div class="orb-holo-controls">
          <div class="orb-holo-controls-inner">
            <button class="orb-holo-btn orb-holo-btn-mute" id="orb-holo-mute">
              ${ie.MIC}
            </button>
            <button class="orb-holo-btn orb-holo-btn-end" id="orb-holo-hangup">
              ${ie.PHONE_OFF}
            </button>
            <div style="margin-left: 0.75rem; text-align: left;">
              <div style="font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.12em; color: #64748b;">Call Duration</div>
              <div id="orb-holo-timer" style="font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace; font-size: 1.1rem; color: #0f172a; margin-top: 2px;">
                00:00
              </div>
            </div>
          </div>
        </div>
      </div>
    `,document.body.appendChild(e),te=e;const a=e.querySelector(".orb-holo-glow"),o=e.querySelector('.orb-holo-ripple[data-kind="inner"]'),s=e.querySelector('.orb-holo-ripple[data-kind="outer"]'),t=e.querySelector(".orb-holo-center-light"),c=e.querySelector("#orb-holo-timer"),r=e.querySelector("#orb-holo-sub"),n=e.querySelector("#orb-holo-mute"),l=e.querySelector("#orb-holo-hangup"),u=new et(a,o,s,t,c,r);return n.addEventListener("click",()=>i.onMuteToggle()),l.addEventListener("click",()=>i.onHangup()),{startTimer:()=>{},stop:()=>{u.cleanup(),e.remove(),te=null},setMuted:h=>{n.classList.toggle("muted",h),n.innerHTML=h?ie.MIC_OFF:ie.MIC,u.setMuted(h)},setAudioStreams:(h,p)=>{u.setAudioStreams(h,p)}}}};let ae=null;function it(){if(document.getElementById("floating-island-styles"))return;const i=document.createElement("style");i.id="floating-island-styles",i.textContent=`
  .floating-island-wrap {
    position: fixed;
    inset: 0;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    padding-bottom: 3rem;
    pointer-events: none;
    z-index: 99999;
    font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  }
  .floating-island-shell {
    position: relative;
    pointer-events: auto;
  }
  .floating-island-glow {
    position: absolute;
    inset: -4px;
    border-radius: 32px;
    background: linear-gradient(90deg, #4f46e5, #a855f7, #ec4899);
    opacity: 0.0;
    filter: blur(10px);
    transition: opacity 0.1s linear;
  }
  .floating-island-bar {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    column-gap: 0.5rem;
    padding: 0.5rem 0.5rem 0.5rem 0.75rem;
    border-radius: 30px;
    background: rgba(15, 23, 42, 0.85);
    color: #e5e7eb;
    border: 1px solid rgba(148, 163, 184, 0.35);
    backdrop-filter: blur(20px);
    box-shadow:
      0 18px 40px rgba(15, 23, 42, 0.6),
      0 0 0 1px rgba(15, 23, 42, 0.8);
    overflow: hidden;
    min-width: 200px;
    height: 72px;
  }
  .floating-island-id {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding-left: 0.25rem;
  }
  .floating-island-avatar {
    position: relative;
    width: 40px;
    height: 40px;
    border-radius: 9999px;
    background: linear-gradient(to bottom right, #4f46e5, #7c3aed);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 0.75rem;
    color: white;
    box-shadow: 0 0 0 1px rgba(148, 163, 184, 0.5);
  }
  .floating-island-dot {
    position: absolute;
    right: -2px;
    top: -2px;
    width: 10px;
    height: 10px;
    border-radius: 9999px;
    background: #22c55e;
    box-shadow: 0 0 0 2px rgba(15, 23, 42, 1);
  }
  .floating-island-label {
    font-size: 0.75rem;
    font-weight: 600;
    color: #e5e7eb;
  }
  .floating-island-sub {
    font-size: 0.65rem;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    color: #9ca3af;
  }

  .floating-island-visual {
    flex: 1;
    height: 100%;
    padding: 0 0.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .floating-island-canvas {
    width: 200px;
    height: 60px;
    display: block;
  }

  .floating-island-controls {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    padding-right: 0.25rem;
  }
  .floating-island-btn {
    width: 44px;
    height: 44px;
    border-radius: 9999px;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.18s;
  }
  .floating-island-btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 12px 22px rgba(0, 0, 0, 0.45);
  }
  .floating-island-btn:active {
    transform: scale(0.96);
  }
  .floating-island-btn-mute {
    background: rgba(15, 23, 42, 0.9);
    color: #e5e7eb;
  }
  .floating-island-btn-mute.muted {
    background: #e5e7eb;
    color: #111827;
  }
  .floating-island-btn-end {
    background: #ef4444;
    color: #ffffff;
  }
  `,document.head.appendChild(i)}const se={MIC:'<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',MIC_OFF:'<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',PHONE_OFF:'<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><line x1="23" y1="1" x2="1" y2="23"/></svg>'};class at{constructor(e,a,o){this.canvas=e,this.glowEl=a,this.subLabelEl=o,this.analyserInfo=null,this.volume=0,this.rafId=null,this.phase=0,this.startMs=Date.now(),this.muted=!1,this.loop=()=>{if(this.rafId=requestAnimationFrame(this.loop),this.analyserInfo){const d=F(this.analyserInfo.analyser,this.analyserInfo.data)*100;this.volume+=(d-this.volume)*.2}else this.volume=Math.sin(Date.now()/950)*4+6;const s=this.canvas,t=s.getContext("2d");if(!t)return;const c=s.width,r=s.height,n=r/2;t.clearRect(0,0,c,r);const l=this.volume,u=Math.max(2,l/100*(r/2-4)),h=.1,p=.2,g=t.createLinearGradient(0,0,c,0);g.addColorStop(0,"rgba(99, 102, 241, 0)"),g.addColorStop(.2,"rgba(99, 102, 241, 0.8)"),g.addColorStop(.5,"rgba(168, 85, 247, 1)"),g.addColorStop(.8,"rgba(99, 102, 241, 0.8)"),g.addColorStop(1,"rgba(99, 102, 241, 0)"),t.beginPath(),t.strokeStyle=g,t.lineWidth=3,t.lineCap="round";for(let d=0;d<c;d++){const m=n+Math.sin(d*h+this.phase)*u*Math.sin(d/c*Math.PI);d===0?t.moveTo(d,m):t.lineTo(d,m)}t.stroke(),t.beginPath(),t.strokeStyle="rgba(255, 255, 255, 0.3)",t.lineWidth=1;for(let d=0;d<c;d++){const m=n+Math.sin(d*h*1.5+this.phase*1.2)*(u*.5)*Math.sin(d/c*Math.PI);d===0?t.moveTo(d,m):t.lineTo(d,m)}if(t.stroke(),this.phase+=p,this.glowEl){const d=.2+l/200;this.glowEl.style.opacity=String(Math.max(.15,Math.min(.9,d)))}if(this.subLabelEl){const d=Math.floor((Date.now()-this.startMs)/1e3),m=z(d);this.subLabelEl.textContent=m}},this.loop()}setMuted(e){this.muted=e}setAudioStreams(e,a){this.analyserInfo&&(this.analyserInfo.cleanup(),this.analyserInfo=null);const o=T(e);o&&(this.analyserInfo=o)}cleanup(){this.rafId&&cancelAnimationFrame(this.rafId),this.analyserInfo&&this.analyserInfo.cleanup()}}const st={ensureStyles(){it()},mount(i){ae&&ae.remove();const e=document.createElement("div");e.className="floating-island-wrap",e.innerHTML=`
      <div class="floating-island-shell">
        <div class="floating-island-glow"></div>
        <div class="floating-island-bar">
          <div class="floating-island-id">
            <div class="floating-island-avatar">
              AI
              <div class="floating-island-dot"></div>
            </div>
            <div>
              <div class="floating-island-label">${i.botLabel||"AI Assistant"}</div>
              <div class="floating-island-sub" id="floating-island-sub">00:00</div>
            </div>
          </div>

          <div class="floating-island-visual">
            <canvas class="floating-island-canvas" width="150" height="60"></canvas>
          </div>

          <div class="floating-island-controls">
            <button class="floating-island-btn floating-island-btn-mute" id="floating-island-mute">
              ${se.MIC}
            </button>
            <button class="floating-island-btn floating-island-btn-end" id="floating-island-hangup">
              ${se.PHONE_OFF}
            </button>
          </div>
        </div>
      </div>
    `,document.body.appendChild(e),ae=e;const a=e.querySelector(".floating-island-canvas"),o=e.querySelector(".floating-island-glow"),s=e.querySelector("#floating-island-sub"),t=e.querySelector("#floating-island-mute"),c=e.querySelector("#floating-island-hangup"),r=new at(a,o,s);return t.addEventListener("click",n=>{n.stopPropagation(),i.onMuteToggle()}),c.addEventListener("click",n=>{n.stopPropagation(),i.onHangup()}),{startTimer:()=>{},stop:()=>{r.cleanup(),e.remove(),ae=null},setMuted:n=>{t.classList.toggle("muted",n),t.innerHTML=n?se.MIC_OFF:se.MIC,r.setMuted(n)},setAudioStreams:(n,l)=>{r.setAudioStreams(n,l)}}}};let oe=null;function ot(){if(document.getElementById("pulse-chat-styles"))return;const i=document.createElement("style");i.id="pulse-chat-styles",i.textContent=`
  .pulse-chat-wrap {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 99999;
    font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  }
  .pulse-chat-container {
    position: absolute;
    right: 2rem;
    bottom: 2rem;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.75rem;
    pointer-events: auto;
  }

  .pulse-chat-status {
    overflow: hidden;
    border-radius: 1rem;
    background: #ffffff;
    border: 1px solid #e5e7eb;
    box-shadow: 0 18px 40px rgba(15, 23, 42, 0.18);
    padding: 0.75rem 1rem;
    min-width: 11rem;
    transition: opacity 0.3s ease, transform 0.3s ease, max-height 0.3s ease;
  }
  .pulse-chat-status-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    margin-bottom: 0.25rem;
  }
  .pulse-chat-status-label {
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    color: #94a3b8;
  }
  .pulse-chat-status-dot {
    position: relative;
    width: 10px;
    height: 10px;
  }
  .pulse-chat-status-dot-inner {
    position: absolute;
    inset: 2px;
    border-radius: 9999px;
    background: #22c55e;
  }
  .pulse-chat-status-dot-ping {
    position: absolute;
    inset: 0;
    border-radius: 9999px;
    background: rgba(34, 197, 94, 0.6);
    animation: pulse-chat-ping 1.2s cubic-bezier(0, 0, 0.2, 1) infinite;
  }
  .pulse-chat-status-timer {
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
    font-size: 1.3rem;
    font-weight: 300;
    color: #0f172a;
  }
  .pulse-chat-status-bars {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    gap: 2px;
    height: 32px;
    margin-top: 0.1rem;
    opacity: 0.6;
  }
  .pulse-chat-status-bar {
    width: 4px;
    border-radius: 9999px;
    background: #4f46e5;
    transition: height 0.08s ease-out;
  }

  .pulse-chat-tooltip {
    display: none !important;
    position: relative;
    padding: 0.35rem 0.75rem;
    font-size: 0.75rem;
    border-radius: 0.7rem;
    background: #020617;
    color: #f9fafb;
    box-shadow: 0 12px 30px rgba(15, 23, 42, 0.45);
    transition: opacity 0.3s ease, transform 0.3s ease;
  }
  .pulse-chat-tooltip-arrow {
    position: absolute;
    right: -4px;
    top: 50%;
    width: 8px;
    height: 8px;
    background: #020617;
    transform: translateY(-50%) rotate(45deg);
  }

  .pulse-chat-main-btn {
    position: relative;
    width: 64px;
    height: 64px;
    border-radius: 9999px;
    border: none;
    cursor: default;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #ec4899 100%);
    color: #ffffff;
    box-shadow: 0 18px 40px rgba(76, 29, 149, 0.8);
    transition: transform 0.15s linear, box-shadow 0.15s linear;
  }

  .pulse-chat-main-icon {
    position: relative;
    z-index: 1;
  }

  .pulse-chat-controls {
    position: absolute;
    right: 110%;
    bottom: 50%;
    transform: translateY(50%);
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 0.5rem;
  }
  .pulse-chat-ctrl-btn {
    width: 44px;
    height: 44px;
    border-radius: 9999px;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #ffffff;
    color: #0f172a;
    box-shadow: 0 12px 30px rgba(15, 23, 42, 0.45);
    transition: transform 0.15s ease, box-shadow 0.15s ease;
  }
  .pulse-chat-ctrl-btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 16px 40px rgba(15, 23, 42, 0.55);
  }
  .pulse-chat-ctrl-btn:active {
    transform: scale(0.96);
  }
  .pulse-chat-ctrl-btn-danger {
    background: #ef4444;
    color: #ffffff;
  }

  @keyframes pulse-chat-ping {
    0% { transform: scale(1); opacity: 0.8; }
    100% { transform: scale(1.7); opacity: 0; }
  }
  #pulse-chat-hangup {
    height: 50px;
    width: 50px;
  }
  `,document.head.appendChild(i)}const G={MIC:'<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',MIC_OFF:'<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',PHONE_OFF:'<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><line x1="23" y1="1" x2="1" y2="23"/></svg>',ASSIST:`<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 -960 960 960" fill="currentColor">
    <path d="M440-120v-80h320v-284q0-117-81.5-198.5T480-764q-117 0-198.5 81.5T200-484v244h-40q-33 0-56.5-23.5T80-320v-80q0-21 10.5-39.5T120-469l3-53q8-68 39.5-126t79-101q47.5-43 109-67T480-840q68 0 129 24t109 66.5Q766-707 797-649t40 126l3 52q19 9 29.5 27t10.5 38v92q0 20-10.5 38T840-249v49q0 33-23.5 56.5T760-120H440Zm-80-280q-17 0-28.5-11.5T320-440q0-17 11.5-28.5T360-480q17 0 28.5 11.5T400-440q0 17-11.5 28.5T360-400Zm240 0q-17 0-28.5-11.5T560-440q0-17 11.5-28.5T600-480q17 0 28.5 11.5T640-440q0 17-11.5 28.5T600-400Zm-359-62q-7-106 64-182t177-76q89 0 156.5 56.5T720-519q-91-1-167.5-49T435-698q-16 80-67.5 142.5T241-462Z"/>
  </svg>`};class rt{constructor(e,a,o,s){this.mainBtn=e,this.timerEl=a,this.statusBars=o,this.tooltipEl=s,this.analyserInfo=null,this.volume=0,this.rafId=null,this.startMs=0,this.connecting=!0,this.muted=!1,this.tooltipVisible=!0,this.tooltipHideTimeout=null,this.loop=()=>{if(this.rafId=requestAnimationFrame(this.loop),this.analyserInfo){const r=F(this.analyserInfo.analyser,this.analyserInfo.data)*100;this.volume+=(r-this.volume)*.2}else this.volume=Math.sin(Date.now()/1e3)*5+5;const t=this.volume/100;if(this.mainBtn){const r=20+t*60,n=.45+t*.4;this.mainBtn.style.boxShadow=`0 0 ${r}px ${r/2}px rgba(79, 70, 229, ${n})`,this.mainBtn.style.transform=`scale(${1+t*.15})`}if(this.timerEl)if(this.connecting){const r=".".repeat(Math.floor(Date.now()/500)%4);this.timerEl.textContent=`Connecting${r}`,this.timerEl.style.fontSize="0.9rem"}else{const r=Math.floor((Date.now()-this.startMs)/1e3);this.timerEl.textContent=z(r),this.timerEl.style.fontSize="1.3rem"}const c=20;this.statusBars.forEach((r,n)=>{const l=Math.random()*this.volume*3,u=c+l;r.style.height=`${Math.max(8,Math.min(90,u))}%`})},this.scheduleTooltipHide(),this.loop()}start(){this.connecting=!1,this.startMs=Date.now()}scheduleTooltipHide(){this.tooltipHideTimeout&&clearTimeout(this.tooltipHideTimeout),this.tooltipHideTimeout=window.setTimeout(()=>{this.tooltipVisible=!1,this.tooltipEl&&(this.tooltipEl.style.opacity="0",this.tooltipEl.style.transform="translateX(8px)")},3500)}setMuted(e){this.muted=e}setAudioStreams(e,a){this.analyserInfo&&(this.analyserInfo.cleanup(),this.analyserInfo=null);const o=T(e);o&&(this.analyserInfo=o)}cleanup(){this.rafId&&cancelAnimationFrame(this.rafId),this.analyserInfo&&this.analyserInfo.cleanup(),this.tooltipHideTimeout&&clearTimeout(this.tooltipHideTimeout)}}const nt={ensureStyles(){ot()},mount(i){oe&&oe.remove();const e=document.createElement("div");e.className="pulse-chat-wrap",e.innerHTML=`
      <div class="pulse-chat-container">
        <div class="pulse-chat-status" id="pulse-chat-status">
          <div class="pulse-chat-status-header">
            <span class="pulse-chat-status-label">${i.botLabel||"AI Assistant"}</span>
            <div class="pulse-chat-status-dot">
              <div class="pulse-chat-status-dot-ping"></div>
              <div class="pulse-chat-status-dot-inner"></div>
            </div>
          </div>
          <div class="pulse-chat-status-timer" id="pulse-chat-timer">00:00</div>
          <div class="pulse-chat-status-bars" id="pulse-chat-bars">
            ${Array.from({length:15}).map(()=>'<div class="pulse-chat-status-bar"></div>').join("")}
          </div>
        </div>

        <div class="pulse-chat-tooltip" id="pulse-chat-tooltip">
          Need help? Ask AI
          <div class="pulse-chat-tooltip-arrow"></div>
        </div>

        <div style="position: relative;">
          <button class="pulse-chat-main-btn" id="pulse-chat-main">
            <div class="pulse-chat-main-icon">
              ${G.ASSIST}
            </div>
          </button>

          <div class="pulse-chat-controls">
            <button class="pulse-chat-ctrl-btn" id="pulse-chat-mute">
              ${G.MIC}
            </button>
            <button class="pulse-chat-ctrl-btn pulse-chat-ctrl-btn-danger" id="pulse-chat-hangup">
              ${G.PHONE_OFF}
            </button>
          </div>
        </div>
      </div>
    `,document.body.appendChild(e),oe=e;const a=e.querySelector("#pulse-chat-main"),o=e.querySelector("#pulse-chat-timer"),s=e.querySelector("#pulse-chat-bars"),t=e.querySelector("#pulse-chat-tooltip"),c=e.querySelector("#pulse-chat-mute"),r=e.querySelector("#pulse-chat-hangup"),n=Array.from((s==null?void 0:s.querySelectorAll(".pulse-chat-status-bar"))||[]),l=new rt(a,o,n,t);return c.addEventListener("click",()=>{i.onMuteToggle()}),r.addEventListener("click",()=>{i.onHangup()}),{startTimer:()=>{l.start()},stop:()=>{l.cleanup(),e.remove(),oe=null},setMuted:u=>{c.innerHTML=u?G.MIC_OFF:G.MIC,l.setMuted(u)},setAudioStreams:(u,h)=>{l.setAudioStreams(u,h)}}}};let re=null;function lt(){if(document.getElementById("glass-dialer-styles"))return;const i=document.createElement("style");i.id="glass-dialer-styles",i.textContent=`
  * {
  box-sizing: border-box;
  }
  .glass-dialer-wrap {
    position: fixed;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    z-index: 99999;
    font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  }

  .glass-dialer-card {
    position: relative;
    width: min(400px, 92vw);
    height: min(900px, 90vh);
    border-radius: 40px;
    overflow: hidden;
    pointer-events: auto;
    display: flex;
    flex-direction: column;
    box-shadow: 0 20px 45px rgba(15, 23, 42, 0.55);
    backdrop-filter: blur(6px);
  }

  /* Glass material + light background, closer to Tailwind version */
  .glass-dialer-shell {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: rgba(255, 255, 255, 0.3);
    backdrop-filter: blur(30px);
    border: 1px solid rgba(255, 255, 255, 0.6);
  }

  .glass-dialer-noise {
    position: absolute;
    inset: 0;
    background-image:
      radial-gradient(circle at 0 0, rgba(15, 23, 42, 0.04), transparent 55%),
      radial-gradient(circle at 100% 100%, rgba(15, 23, 42, 0.03), transparent 55%);
    mix-blend-mode: multiply;
    opacity: 0.18;
    pointer-events: none;
  }

  /* Liquid Soul band behind the avatar (matches React GlassDialer) */
  .glass-dialer-liquid-wrap {
    position: absolute;
    top: -20%;
    left: -20%;
    width: 140%;
    height: 60%;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    z-index: 0;
  }
  .glass-dialer-liquid {
    width: 100%;
    height: 100%;
    background: linear-gradient(to right, #60a5fa, #a855f7, #fb7185);
    filter: blur(30px);
    opacity: 0.3;
    border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
    transition: border-radius 0.25s ease-out, transform 0.25s ease-out;
  }

  .glass-dialer-content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 1.75rem 2rem 3rem;
    color: #0f172a;
  }

  .glass-dialer-top {
    flex: 1 1 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 0.75rem;
  }
  .glass-dialer-avatar-shell {
    position: relative;
    margin-bottom: 1.5rem;
  }
  .glass-dialer-avatar-glow {
    position: absolute;
    inset: -18px;
    border-radius: 9999px;
    background: linear-gradient(to top right, #ec4899, #8b5cf6);
    filter: blur(18px);
    opacity: 0.2;
  }
  .glass-dialer-avatar {
    position: relative;
    width: 112px;
    height: 112px;
    border-radius: 9999px;
    border: 1px solid rgba(255, 255, 255, 0.5);
    background: rgba(255, 255, 255, 0.3);
    backdrop-filter: blur(18px);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow:
      0 20px 40px rgba(15, 23, 42, 0.4),
      0 0 0 1px rgba(15, 23, 42, 0.6);
  }
  .glass-dialer-avatar-label {
    font-size: 2.5rem;
    font-weight: 300;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: #1f2937;
    text-shadow: 0 1px 2px rgba(148, 163, 184, 0.8);
  }
  .glass-dialer-avatar-ring {
    position: absolute;
    inset: 4px;
    border-radius: inherit;
    border: 1px solid rgba(191, 219, 254, 0.7);
    opacity: 0.8;
  }

  .glass-dialer-title {
    font-size: 1.9rem;
    font-weight: 300;
    letter-spacing: -0.04em;
    margin-bottom: 0.25rem;
    color: #1f2937;
  }
  .glass-dialer-subtitle {
    display: inline-block;
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.8rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: rgba(79, 70, 229, 0.85);
    background: rgba(255, 255, 255, 0.6);
    margin-bottom: 1.2rem;
  }

  .glass-dialer-visualizer {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    gap: 3px;
    height: 32px;
  }
  .glass-dialer-visual-bar {
    width: 4px;
    border-radius: 9999px;
    background: rgba(15, 23, 42, 0.85);
    transition: height 0.09s ease-out, opacity 0.09s ease-out;
    opacity: 0.5;
  }

  .glass-dialer-middle {
    margin-top: 1.4rem;
    text-align: center;
  }
  .glass-dialer-number {
    word-break: break-all;
    font-size: 1.6rem;
    font-weight: 200;
    letter-spacing: 0.12em;
    color: #111827;
  }
  .glass-dialer-timer {
    margin-top: 0.35rem;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
    font-size: 0.95rem;
    color: rgba(75, 85, 99, 0.9);
  }

  .glass-dialer-keypad {
    margin-top: 1.4rem;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    row-gap: 1rem;
    column-gap: 1.5rem;
    justify-items: center;
  }
  .glass-dialer-key {
    width: 64px;
    height: 64px;
    border-radius: 9999px;
    border: 1px solid rgba(148, 163, 184, 0.6);
    background: rgba(255, 255, 255, 0.75);
    color: #1f2937;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.4rem;
    font-weight: 300;
    cursor: pointer;
    box-shadow:
      0 10px 25px rgba(15, 23, 42, 0.25),
      0 0 0 1px rgba(15, 23, 42, 0.08);
    transition: transform 0.12s ease, box-shadow 0.12s ease, background 0.12s ease;
  }
  .glass-dialer-key:hover {
    transform: translateY(-1px) scale(1.04);
    box-shadow: 0 16px 32px rgba(15, 23, 42, 0.35);
    background: rgba(255, 255, 255, 0.9);
  }
  .glass-dialer-key:active {
    transform: scale(0.95);
    box-shadow: 0 8px 18px rgba(15, 23, 42, 0.3);
  }

  .glass-dialer-bottom {
    margin-top: auto;
    padding-top: 1.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2.5rem;
  }
  .glass-dialer-circle-btn {
    width: 64px;
    height: 64px;
    border-radius: 9999px;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(15, 23, 42, 0.12);
    color: #0f172a;
    box-shadow: 0 12px 26px rgba(15, 23, 42, 0.35);
    transition: transform 0.12s ease, box-shadow 0.12s ease, background 0.12s ease, color 0.12s ease;
  }
  .glass-dialer-circle-btn:hover {
    transform: translateY(-1px) scale(1.04);
    box-shadow: 0 20px 40px rgba(15, 23, 42, 0.45);
    background: rgba(15, 23, 42, 0.18);
  }
  .glass-dialer-circle-btn:active {
    transform: scale(0.96);
  }
  .glass-dialer-circle-btn-muted {
    background: #ffffff;
    color: #0f172a;
    box-shadow: 0 0 0 2px rgba(209, 213, 219, 1), 0 18px 30px rgba(15, 23, 42, 0.35);
  }
  .glass-dialer-circle-btn-hang, .glass-dialer-circle-btn-hang:hover {
    background: #ef4444;
    color: #ffffff;
    box-shadow: 0 18px 35px rgba(248, 113, 113, 0.6);
  }
  `,document.head.appendChild(i)}const ne={MIC:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',MIC_OFF:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',PHONE_OFF:'<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><line x1="23" y1="1" x2="1" y2="23"/></svg>'};class dt{constructor(e,a,o){this.visualBars=e,this.timerEl=a,this.liquidEl=o,this.analyserInfo=null,this.volume=0,this.rafId=null,this.startMs=Date.now(),this.muted=!1,this.lastMorphMs=0,this.loop=()=>{if(this.rafId=requestAnimationFrame(this.loop),this.analyserInfo){const n=F(this.analyserInfo.analyser,this.analyserInfo.data)*100;this.volume+=(n-this.volume)*.2}else this.volume=Math.sin(Date.now()/900)*6+8;const s=this.volume,t=15;this.visualBars.forEach((n,l)=>{const u=(Math.sin(Date.now()/140+l)+1)/2,h=t+u*s;n.style.height=`${Math.max(10,Math.min(40,h))}%`});const c=Date.now();if(this.liquidEl&&c-this.lastMorphMs>180){const n=Math.max(0,Math.min(1,s/100)),l=()=>40+Math.random()*20+s/5,u=`${l()}% ${l()}% ${l()}% ${l()}% / ${l()}% ${l()}% ${l()}% ${l()}%`;this.liquidEl.style.borderRadius=u;const h=1+n*.35,p=(c-this.startMs)/1e3*5;this.liquidEl.style.transform=`rotate(${p}deg) scale(${h})`,this.lastMorphMs=c}const r=Math.floor((Date.now()-this.startMs)/1e3);this.timerEl&&(this.timerEl.textContent=z(r))},this.loop()}setMuted(e){this.muted=e}setAudioStreams(e,a){this.analyserInfo&&(this.analyserInfo.cleanup(),this.analyserInfo=null);const o=T(e);o&&(this.analyserInfo=o)}cleanup(){this.rafId&&cancelAnimationFrame(this.rafId),this.analyserInfo&&this.analyserInfo.cleanup()}}const ct={ensureStyles(){lt()},mount(i){re&&re.remove();const e=document.createElement("div");e.className="glass-dialer-wrap";const a=i.number||"";e.innerHTML=`
      <div class="glass-dialer-card">
        <div class="glass-dialer-shell"></div>
        <div class="glass-dialer-noise"></div>
        <div class="glass-dialer-liquid-wrap">
          <div class="glass-dialer-liquid" id="glass-dialer-liquid"></div>
        </div>
        <div class="glass-dialer-content">
          <div class="glass-dialer-top">
            <div class="glass-dialer-avatar-shell">
              <div class="glass-dialer-avatar-glow"></div>
              <div class="glass-dialer-avatar">
                <span class="glass-dialer-avatar-label">AI</span>
                <div class="glass-dialer-avatar-ring"></div>
              </div>
            </div>
            <div class="glass-dialer-title">${i.botLabel||"Voice Assistant"}</div>
            <div class="glass-dialer-subtitle">HD Voice • Secure Line</div>

            <div class="glass-dialer-visualizer" id="glass-dialer-visual">
              ${Array.from({length:10}).map(()=>'<div class="glass-dialer-visual-bar"></div>').join("")}
            </div>
          </div>

          <div class="glass-dialer-middle">
            <div class="glass-dialer-number" id="glass-dialer-number">
              ${a||'<span style="opacity:0.45;">Enter number…</span>'}
            </div>
            <div class="glass-dialer-timer" id="glass-dialer-timer">00:00</div>
          </div>

          <div class="glass-dialer-keypad">
            ${["1","2","3","4","5","6","7","8","9","*","0","#"].map(d=>`<button class="glass-dialer-key" data-key="${d}">${d}</button>`).join("")}
          </div>

          <div class="glass-dialer-bottom">
            <button class="glass-dialer-circle-btn" id="glass-dialer-mute">
              ${ne.MIC}
            </button>
            <button class="glass-dialer-circle-btn glass-dialer-circle-btn-hang" id="glass-dialer-hangup">
              ${ne.PHONE_OFF}
            </button>
          </div>
        </div>
      </div>
    `,document.body.appendChild(e),re=e;const o=e.querySelector("#glass-dialer-visual"),s=Array.from((o==null?void 0:o.querySelectorAll(".glass-dialer-visual-bar"))||[]),t=e.querySelector("#glass-dialer-timer"),c=e.querySelector("#glass-dialer-number"),r=e.querySelector("#glass-dialer-mute"),n=e.querySelector("#glass-dialer-hangup"),l=Array.from(e.querySelectorAll(".glass-dialer-key[data-key]")),u=e.querySelector("#glass-dialer-liquid");let h=a;const p=new dt(s,t,u),g=()=>{c&&(c.textContent=h||"",h||(c.innerHTML='<span style="opacity:0.45;">Enter number…</span>'))};return l.forEach(d=>{d.addEventListener("click",()=>{const m=d.getAttribute("data-key")||"";m&&(h.length>=20||(h+=m,g(),i.onDTMF(m)))})}),r.addEventListener("click",()=>{i.onMuteToggle()}),n.addEventListener("click",()=>{i.onHangup()}),{startTimer:()=>{},stop:()=>{p.cleanup(),e.remove(),re=null},setMuted:d=>{r.classList.toggle("glass-dialer-circle-btn-muted",d),r.innerHTML=d?ne.MIC_OFF:ne.MIC,p.setMuted(d)},setAudioStreams:(d,m)=>{p.setAudioStreams(d,m)}}}};let le=null;function pt(){if(document.getElementById("glass-dialer2-styles"))return;const i=document.createElement("style");i.id="glass-dialer2-styles",i.textContent=`
  * {
    box-sizing: border-box;
  }
  .glass2-dialer-wrap {
    position: fixed;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    z-index: 99999;
    font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  }

  .glass2-dialer-card {
    position: relative;
    width: min(400px, 92vw);
    height: min(900px, 90vh);
    border-radius: 40px;
    overflow: hidden;
    pointer-events: auto;
    display: flex;
    flex-direction: column;
    box-shadow: 0 20px 45px rgba(15, 23, 42, 0.55);
    backdrop-filter: blur(4px);
  }

  .glass2-dialer-shell {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: rgba(255, 255, 255, 0.12);
    backdrop-filter: blur(30px);
    border: 1px solid rgba(255, 255, 255, 0.6);
  }

  .glass2-dialer-noise {
    position: absolute;
    inset: 0;
    background-image:
      radial-gradient(circle at 0 0, rgba(15, 23, 42, 0.04), transparent 55%),
      radial-gradient(circle at 100% 100%, rgba(15, 23, 42, 0.03), transparent 55%);
    mix-blend-mode: multiply;
    opacity: 0.18;
    pointer-events: none;
  }

  .glass2-dialer-liquid-wrap {
    position: absolute;
    top: -20%;
    left: -20%;
    width: 140%;
    height: 60%;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    z-index: 0;
  }
  .glass2-dialer-liquid {
    width: 100%;
    height: 100%;
    background: linear-gradient(to right, #60a5fa, #a855f7, #fb7185);
    filter: blur(30px);
    opacity: 0.3;
    border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
    transition: border-radius 0.25s ease-out, transform 0.25s ease-out;
  }

  .glass2-dialer-content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 1.75rem 2rem 3rem;
    color: #0f172a;
  }

  .glass2-dialer-top {
    flex: 1 1 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 0.75rem;
  }
  .glass2-dialer-avatar-shell {
    position: relative;
    margin-bottom: 1.5rem;
  }
  .glass2-dialer-avatar-glow {
    position: absolute;
    inset: -18px;
    border-radius: 9999px;
    background: linear-gradient(to top right, #ec4899, #8b5cf6);
    filter: blur(18px);
    opacity: 0.2;
  }
  .glass2-dialer-avatar {
    position: relative;
    width: 112px;
    height: 112px;
    border-radius: 9999px;
    border: 1px solid rgba(255, 255, 255, 0.5);
    background: rgba(255, 255, 255, 0.3);
    backdrop-filter: blur(18px);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow:
      0 20px 40px rgba(15, 23, 42, 0.4),
      0 0 0 1px rgba(15, 23, 42, 0.6);
  }
  .glass2-dialer-avatar-label {
    font-size: 2.5rem;
    font-weight: 300;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: #1f2937;
    text-shadow: 0 1px 2px rgba(148, 163, 184, 0.8);
  }
  .glass2-dialer-avatar-ring {
    position: absolute;
    inset: 4px;
    border-radius: inherit;
    border: 1px solid rgba(191, 219, 254, 0.7);
    opacity: 0.8;
  }

  .glass2-dialer-title {
    font-size: 1.9rem;
    font-weight: 300;
    letter-spacing: -0.04em;
    margin-bottom: 0.25rem;
    color: #1f2937;
  }
  .glass2-dialer-subtitle {
    display: inline-block;
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.8rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: rgba(79, 70, 229, 0.85);
    background: rgba(255, 255, 255, 0.6);
    margin-bottom: 1.2rem;
  }

  .glass2-dialer-visualizer {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    gap: 3px;
    height: 32px;
  }
  .glass2-dialer-visual-bar {
    width: 4px;
    border-radius: 9999px;
    background: rgba(15, 23, 42, 0.85);
    transition: height 0.09s ease-out, opacity 0.09s ease-out;
    opacity: 0.5;
  }

  .glass2-dialer-middle {
    margin-top: 1.4rem;
    text-align: center;
  }
  .glass2-dialer-number {
    word-break: break-all;
    font-size: 1.6rem;
    font-weight: 200;
    letter-spacing: 0.12em;
    color: #111827;
  }
  .glass2-dialer-timer {
    margin-top: 0.35rem;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
    font-size: 0.95rem;
    color: rgba(75, 85, 99, 0.9);
  }

  .glass2-dialer-keypad {
    margin-top: 1.4rem;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    row-gap: 1rem;
    column-gap: 1.5rem;
    justify-items: center;
  }
  .glass2-dialer-key {
    width: 64px;
    height: 64px;
    border-radius: 9999px;
    border: 1px solid rgba(148, 163, 184, 0.6);
    background: rgba(255, 255, 255, 0.75);
    color: #1f2937;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.4rem;
    font-weight: 300;
    cursor: pointer;
    box-shadow:
      0 10px 25px rgba(15, 23, 42, 0.25),
      0 0 0 1px rgba(15, 23, 42, 0.08);
    transition: transform 0.12s ease, box-shadow 0.12s ease, background 0.12s ease;
  }
  .glass2-dialer-key:hover {
    transform: translateY(-1px) scale(1.04);
    box-shadow: 0 16px 32px rgba(15, 23, 42, 0.35);
    background: rgba(255, 255, 255, 0.9);
  }
  .glass2-dialer-key:active {
    transform: scale(0.95);
    box-shadow: 0 8px 18px rgba(15, 23, 42, 0.3);
  }

  .glass2-dialer-bottom {
    margin-top: auto;
    padding-top: 1.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2.5rem;
  }
  .glass2-dialer-circle-btn {
    width: 64px;
    height: 64px;
    border-radius: 9999px;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(15, 23, 42, 0.12);
    color: #0f172a;
    box-shadow: 0 12px 26px rgba(15, 23, 42, 0.35);
    transition: transform 0.12s ease, box-shadow 0.12s ease, background 0.12s ease, color 0.12s ease;
  }
  .glass2-dialer-circle-btn:hover {
    transform: translateY(-1px) scale(1.04);
    box-shadow: 0 20px 40px rgba(15, 23, 42, 0.45);
    background: rgba(15, 23, 42, 0.18);
  }
  .glass2-dialer-circle-btn:active {
    transform: scale(0.96);
  }
  .glass2-dialer-circle-btn-muted {
    background: #ffffff;
    color: #0f172a;
    box-shadow: 0 0 0 2px rgba(209, 213, 219, 1), 0 18px 30px rgba(15, 23, 42, 0.35);
  }
  .glass2-dialer-circle-btn-hang, .glass2-dialer-circle-btn-hang:hover {
    background: #ef4444;
    color: #ffffff;
    box-shadow: 0 18px 35px rgba(248, 113, 113, 0.6);
  }
  .glass2-dialer-bottom-menu-line {
    width: 40%;
    height: 0.25rem;
    background: rgb(30 41 59 / 0.25);
    position: absolute;
    bottom: 0.75rem;
    left: 50%;
    transform: translateX(-50%);
    right: 0;
    border-radius: 9999px;
  }
  .glass2-dialer-wrapper {
    position: relative;
    overflow: visible;
    color: white;
    cursor: default;
    border-radius: 0.75rem;
    border-radius: 40px;
    padding: 0;
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 2.2);
    box-shadow: 0 6px 6px rgba(0, 0, 0, 0.2), 0 0 20px rgba(0, 0, 0, 0.1), 0 -1px 1px 0 white, 0 1px 1px 0 white, 1px 1px 1px 0 rgba(0, 0, 0, 0.2), -1px 0 1px 0 rgba(0, 0, 0, 0.2), 0 0 10px rgba(0, 0, 0, 0.1);
}

.glass2-dialer-effect {
    position: absolute;
    z-index: 0;
    inset: 0;
    backdrop-filter: blur(2px);
    filter: url(#glass2-dialer-distortion);
    overflow: hidden;
    isolation: isolate;
    border-radius: inherit;
}

.glass2-dialer-tint {
    z-index: 1;
    position: absolute;
    inset: 0;
    background: rgba(255, 255, 255, 0.15);
    border-radius: inherit;
}

.glass2-dialer-shine {
    position: absolute;
    inset: 0;
    z-index: 2;
    overflow: hidden;
    box-shadow: inset 2px 2px 1px 0 rgba(255, 255, 255, 0.5), inset -1px -1px 1px 1px rgba(255, 255, 255, 0.5);
    border-radius: inherit;
}

.glass2-dialer-contents {
    z-index: 3;
    position: relative;
    border-radius: inherit;
    height: 100%;
    width: 100%;
}
  `,document.head.appendChild(i)}const de={MIC:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',MIC_OFF:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',PHONE_OFF:'<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><line x1="23" y1="1" x2="1" y2="23"/></svg>'};class ut{constructor(e,a,o){this.visualBars=e,this.timerEl=a,this.liquidEl=o,this.analyserInfo=null,this.volume=0,this.rafId=null,this.startMs=Date.now(),this.lastMorphMs=0,this.loop=()=>{if(this.rafId=requestAnimationFrame(this.loop),this.analyserInfo){const n=F(this.analyserInfo.analyser,this.analyserInfo.data)*100;this.volume+=(n-this.volume)*.2}else this.volume=Math.sin(Date.now()/900)*6+8;const s=this.volume,t=15;this.visualBars.forEach((n,l)=>{const u=(Math.sin(Date.now()/140+l)+1)/2,h=t+u*s;n.style.height=`${Math.max(10,Math.min(40,h))}%`});const c=Date.now();if(this.liquidEl&&c-this.lastMorphMs>180){const n=Math.max(0,Math.min(1,s/100)),l=()=>40+Math.random()*20+s/5,u=`${l()}% ${l()}% ${l()}% ${l()}% / ${l()}% ${l()}% ${l()}% ${l()}%`;this.liquidEl.style.borderRadius=u;const h=1+n*.35,p=(c-this.startMs)/1e3*5;this.liquidEl.style.transform=`rotate(${p}deg) scale(${h})`,this.lastMorphMs=c}const r=Math.floor((Date.now()-this.startMs)/1e3);this.timerEl&&(this.timerEl.textContent=z(r))},this.loop()}setAudioStreams(e,a){this.analyserInfo&&(this.analyserInfo.cleanup(),this.analyserInfo=null);const o=T(e);o&&(this.analyserInfo=o)}cleanup(){this.rafId&&cancelAnimationFrame(this.rafId),this.analyserInfo&&this.analyserInfo.cleanup()}}const ht={ensureStyles(){pt()},mount(i){le&&le.remove();const e=document.createElement("div");e.className="glass2-dialer-wrap";const a=i.number||"";e.innerHTML=`
    <svg aria-hidden="true" style="display: none;">
          <filter id="glass2-dialer-distortion" x="0%" y="0%" width="100%" height="100%" filterUnits="objectBoundingBox"><feTurbulence type="fractalNoise" baseFrequency="0.01 0.01" numOctaves="1" seed="5" result="turbulence"></feTurbulence><feComponentTransfer in="turbulence" result="mapped"><feFuncR type="gamma" amplitude="1" exponent="10" offset="0.5"></feFuncR><feFuncG type="gamma" amplitude="0" exponent="1" offset="0"></feFuncG><feFuncB type="gamma" amplitude="0" exponent="1" offset="0.5"></feFuncB></feComponentTransfer><feGaussianBlur in="turbulence" stdDeviation="3" result="softMap"></feGaussianBlur><feSpecularLighting in="softMap" surfaceScale="5" specularConstant="1" specularExponent="100" lighting-color="white" result="specLight"><fePointLight x="-200" y="-200" z="300"></fePointLight></feSpecularLighting><feComposite in="specLight" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="litImage"></feComposite><feDisplacementMap in="SourceGraphic" in2="softMap" scale="150" xChannelSelector="R" yChannelSelector="G"></feDisplacementMap></filter>
    </svg>
    <div class="glass2-dialer-wrapper">
    <div class="glass2-dialer-effect"></div>
    <div class="glass2-dialer-tint"></div>
    <div class="glass2-dialer-shine"></div>
    <div class="glass2-dialer-contents">
      <div class="glass2-dialer-card">
        <div class="glass2-dialer-shell"></div>
        <div class="glass2-dialer-noise"></div>
        <div class="glass2-dialer-liquid-wrap">
          <div class="glass2-dialer-liquid" id="glass2-dialer-liquid"></div>
        </div>
        <div class="glass2-dialer-content">
          <div class="glass2-dialer-top">
            <div class="glass2-dialer-avatar-shell">
              <div class="glass2-dialer-avatar-glow"></div>
              <div class="glass2-dialer-avatar">
                <span class="glass2-dialer-avatar-label">AI</span>
                <div class="glass2-dialer-avatar-ring"></div>
              </div>
            </div>
            <div class="glass2-dialer-title">${i.botLabel||"Voice Assistant"}</div>
            <div class="glass2-dialer-subtitle">HD Voice • Secure Line</div>

            <div class="glass2-dialer-visualizer" id="glass2-dialer-visual">
              ${Array.from({length:10}).map(()=>'<div class="glass2-dialer-visual-bar"></div>').join("")}
            </div>
          </div>

          <div class="glass2-dialer-middle">
            <div class="glass2-dialer-number" id="glass2-dialer-number">
              ${a||'<span style="opacity:0.45;">Enter number…</span>'}
            </div>
            <div class="glass2-dialer-timer" id="glass2-dialer-timer">00:00</div>
          </div>

          <div class="glass2-dialer-keypad">
            ${["1","2","3","4","5","6","7","8","9","*","0","#"].map(d=>`<button class="glass2-dialer-key" data-key="${d}">${d}</button>`).join("")}
          </div>

          <div class="glass2-dialer-bottom">
            <button class="glass2-dialer-circle-btn" id="glass2-dialer-mute">
              ${de.MIC}
            </button>
            <button class="glass2-dialer-circle-btn glass2-dialer-circle-btn-hang" id="glass2-dialer-hangup">
              ${de.PHONE_OFF}
            </button>
          </div>
          <div class="glass2-dialer-bottom-menu-line"></div>
        </div>
      </div>
      </div>
      </div>
    `,document.body.appendChild(e),le=e;const o=e.querySelector("#glass2-dialer-visual"),s=Array.from((o==null?void 0:o.querySelectorAll(".glass2-dialer-visual-bar"))||[]),t=e.querySelector("#glass2-dialer-timer"),c=e.querySelector("#glass2-dialer-number"),r=e.querySelector("#glass2-dialer-mute"),n=e.querySelector("#glass2-dialer-hangup"),l=Array.from(e.querySelectorAll(".glass2-dialer-key[data-key]")),u=e.querySelector("#glass2-dialer-liquid");let h=a;const p=new ut(s,t,u),g=()=>{c&&(c.textContent=h||"",h||(c.innerHTML='<span style="opacity:0.45;">Enter number…</span>'))};return l.forEach(d=>{d.addEventListener("click",()=>{const m=d.getAttribute("data-key")||"";m&&(h.length>=20||(h+=m,g(),i.onDTMF(m)))})}),r.addEventListener("click",()=>{i.onMuteToggle()}),n.addEventListener("click",()=>{i.onHangup()}),{startTimer:()=>{},stop:()=>{p.cleanup(),e.remove(),le=null},setMuted:d=>{r.classList.toggle("glass2-dialer-circle-btn-muted",d),r.innerHTML=d?de.MIC_OFF:de.MIC},setAudioStreams:(d,m)=>{p.setAudioStreams(d,m)}}}};let ce=null;function mt(){if(document.getElementById("liquid-morph-styles"))return;const i=document.createElement("style");i.id="liquid-morph-styles",i.textContent=`
  .liquid-morph-wrap {
    position: fixed;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    z-index: 99999;
    font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    backdrop-filter: blur(6px);
  }
  .liquid-morph-inner {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3.5rem;
    pointer-events: auto;
  }

  .liquid-morph-caption-shell {
    display: none !important;
    position: absolute;
    top: -4.5rem;
    left: 50%;
    transform: translateX(-50%);
    transition: opacity 0.3s ease, transform 0.3s ease;
  }
  .liquid-morph-caption {
    padding: 0.65rem 1.4rem;
    border-radius: 9999px;
    background: rgba(248, 250, 252, 0.92);
    color: #0f172a;
    font-size: 0.95rem;
    font-weight: 500;
    border: 1px solid rgba(226, 232, 240, 0.9);
    box-shadow:
      0 14px 30px rgba(15, 23, 42, 0.35),
      0 0 0 1px rgba(148, 163, 184, 0.3);
    white-space: nowrap;
  }

  .liquid-morph-orb-shell {
    position: relative;
    width: 260px;
    height: 260px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .liquid-morph-blob-secondary {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: linear-gradient(135deg, #22d3ee, #3b82f6);
    opacity: 0.75;
    filter: blur(10px);
    transition: transform 0.2s ease-out, border-radius 0.2s ease-out;
  }

  .liquid-morph-blob-primary {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: linear-gradient(135deg, #0ea5e9, #6366f1, #a855f7);
    box-shadow:
      0 24px 55px rgba(37, 99, 235, 0.7),
      0 0 0 1px rgba(15, 23, 42, 0.9);
    transition: transform 0.18s ease-out, border-radius 0.18s ease-out, background 0.2s ease-out;
  }

  .liquid-morph-gloss {
    position: absolute;
    top: 16%;
    left: 22%;
    width: 70px;
    height: 30px;
    border-radius: 9999px;
    background: radial-gradient(circle at 10% 0%, rgba(248, 250, 252, 0.95), transparent 70%);
    filter: blur(4px);
    opacity: 0.9;
    transform: rotate(-22deg);
  }

  .liquid-morph-center-dot {
    position: relative;
    width: 4px;
    height: 4px;
    border-radius: 9999px;
    background: #ffffff;
    box-shadow: 0 0 16px rgba(248, 250, 252, 0.95);
  }

  .liquid-morph-bottom {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.35rem 0.7rem;
    border-radius: 9999px;
    background: rgba(248, 250, 252, 0.9);
    border: 1px solid rgba(226, 232, 240, 0.95);
    box-shadow:
      0 18px 35px rgba(15, 23, 42, 0.2),
      0 0 0 1px rgba(148, 163, 184, 0.4);
    transform: scale(1.2);
  }

  .liquid-morph-bottom-left {
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
    margin-right: 0.5rem;
  }
  .liquid-morph-bottom-label {
    font-size: 0.75rem;
    font-weight: 600;
    color: #0f172a;
  }
  .liquid-morph-bottom-timer {
    font-size: 0.8rem;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
    color: #4b5563;
  }

  .liquid-morph-bottom-controls {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .liquid-morph-btn {
    width: 40px;
    height: 40px;
    border-radius: 9999px;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.16s ease, box-shadow 0.16s ease, background 0.16s ease, color 0.16s ease;
  }
  .liquid-morph-btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 12px 30px rgba(15, 23, 42, 0.35);
  }
  .liquid-morph-btn:active {
    transform: scale(0.96);
  }
  .liquid-morph-btn-mute {
    background: #e5e7eb;
    color: #0f172a;
  }
  .liquid-morph-btn-mute-muted {
    background: #0f172a;
    color: #f9fafb;
  }
  .liquid-morph-btn-hang {
    background: #ef4444;
    color: #ffffff;
  }
  .liquid-morph-btn svg {
    transform: scale(1.75);
  }
  `,document.head.appendChild(i)}const pe={MIC:'<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',MIC_OFF:'<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',PHONE_OFF:'<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><line x1="23" y1="1" x2="1" y2="23"/></svg>'};class gt{constructor(e,a,o,s,t){this.primaryEl=e,this.secondaryEl=a,this.captionShellEl=o,this.captionEl=s,this.timerEl=t,this.analyserInfo=null,this.volume=0,this.rafId=null,this.startMs=Date.now(),this.muted=!1,this.lastMorphMs=0,this.caption="",this.phrases=["Processing…","I can help with that.","Searching details…","Here are the options.","Listening…"],this.loop=()=>{if(this.rafId=requestAnimationFrame(this.loop),this.analyserInfo){const l=F(this.analyserInfo.analyser,this.analyserInfo.data)*100;this.volume+=(l-this.volume)*.2}else this.volume=Math.sin(Date.now()/900)*6+10;const c=Date.now(),r=this.volume/100;if(c-this.lastMorphMs>120){const l=this.generateMorph(r),u=this.generateMorph(r);if(this.primaryEl){this.primaryEl.style.borderRadius=l;const h=.9+r*.5,p=(c-this.startMs)/1e3*40;this.primaryEl.style.transform=`scale(${h}) rotate(${p}deg)`,r>.4?this.primaryEl.style.background="linear-gradient(135deg, #fb923c, #ec4899, #6366f1)":this.primaryEl.style.background="linear-gradient(135deg, #0ea5e9, #6366f1, #a855f7)"}if(this.secondaryEl){this.secondaryEl.style.borderRadius=u;const h=1+r*.8,p=-((c-this.startMs)/1e3)*30;this.secondaryEl.style.transform=`scale(${h}) rotate(${p}deg)`}this.lastMorphMs=c}const n=Math.floor((c-this.startMs)/1e3);if(this.timerEl&&(this.timerEl.textContent=z(n)),r>.25){if(Math.random()<.02){const l=this.phrases[Math.floor(Math.random()*this.phrases.length)];this.caption=l,this.captionEl.textContent=l,this.captionShellEl&&(this.captionShellEl.style.opacity="1",this.captionShellEl.style.transform="translateX(-50%) translateY(0)")}}else this.caption&&Math.random()<.02&&(this.caption="",this.captionEl.textContent="",this.captionShellEl&&(this.captionShellEl.style.opacity="0",this.captionShellEl.style.transform="translateX(-50%) translateY(6px)"))},this.loop()}generateMorph(e){const s=10+e*40,t=()=>Math.floor(Math.max(25,Math.min(75,50+(Math.random()*2-1)*s)));return`${t()}% ${t()}% ${t()}% ${t()}% / ${t()}% ${t()}% ${t()}% ${t()}%`}setMuted(e){this.muted=e}setAudioStreams(e,a){this.analyserInfo&&(this.analyserInfo.cleanup(),this.analyserInfo=null);const o=T(e);o&&(this.analyserInfo=o)}cleanup(){this.rafId&&cancelAnimationFrame(this.rafId),this.analyserInfo&&this.analyserInfo.cleanup()}}const bt={ensureStyles(){mt()},mount(i){ce&&ce.remove();const e=document.createElement("div");e.className="liquid-morph-wrap",e.innerHTML=`
      <div class="liquid-morph-inner">
        <div class="liquid-morph-caption-shell" id="liquid-caption-shell" style="opacity:0; transform:translateX(-50%) translateY(6px);">
          <div class="liquid-morph-caption" id="liquid-caption"></div>
        </div>

        <div class="liquid-morph-orb-shell">
          <div class="liquid-morph-blob-secondary" id="liquid-blob-secondary"></div>
          <div class="liquid-morph-blob-primary" id="liquid-blob-primary"></div>
          <div class="liquid-morph-gloss"></div>
          <div class="liquid-morph-center-dot"></div>
        </div>

        <div class="liquid-morph-bottom">
          <div class="liquid-morph-bottom-left">
            <div class="liquid-morph-bottom-label">${i.botLabel||"AI Assistant"}</div>
            <div class="liquid-morph-bottom-timer" id="liquid-timer">00:00</div>
          </div>
          <div class="liquid-morph-bottom-controls">
            <button class="liquid-morph-btn liquid-morph-btn-mute" id="liquid-mute">
              ${pe.MIC}
            </button>
            <button class="liquid-morph-btn liquid-morph-btn-hang" id="liquid-hang">
              ${pe.PHONE_OFF}
            </button>
          </div>
        </div>
      </div>
    `,document.body.appendChild(e),ce=e;const a=e.querySelector("#liquid-blob-primary"),o=e.querySelector("#liquid-blob-secondary"),s=e.querySelector("#liquid-caption-shell"),t=e.querySelector("#liquid-caption"),c=e.querySelector("#liquid-timer"),r=e.querySelector("#liquid-mute"),n=e.querySelector("#liquid-hang"),l=new gt(a,o,s,t,c);return r.addEventListener("click",()=>{i.onMuteToggle()}),n.addEventListener("click",()=>{i.onHangup()}),{startTimer:()=>{},stop:()=>{l.cleanup(),e.remove(),ce=null},setMuted:u=>{r.classList.toggle("liquid-morph-btn-mute-muted",u),r.innerHTML=u?pe.MIC_OFF:pe.MIC,l.setMuted(u)},setAudioStreams:(u,h)=>{l.setAudioStreams(u,h)}}}},k=new Map;let Me="phone";k.set("phone",ke),k.set("bar",Ge),k.set("orb",Xe),k.set("orb-classic",Ke),k.set("orb-holo",tt),k.set("bar-island",st),k.set("widget-pulse",nt),k.set("phone-glass",ct),k.set("phone-glass-2",ht),k.set("orb-liquid",bt);function Se(i,e){const a=String(i||"").trim().toLowerCase();a&&k.set(a,e)}function Ee(i){const e=String(i||"").trim().toLowerCase();k.has(e)&&(Me=e)}function ge(){return Array.from(k.keys())}function ft(i){const e=String(i||"").trim().toLowerCase(),a=e&&k.get(e)||k.get(Me)||ke;return a.ensureStyles(),a}const Ce=new Map,be=new WeakSet;let V=!1,ue=null;function M(i,e){const a=[e,e.toLowerCase(),e.replace(/[A-Z]/g,o=>"-"+o.toLowerCase()),e.replace(/-/g,"")];for(const o of a){const s=i[o];if(s!=null&&String(s).length>0)return String(s)}}function Ie(i){if(i)try{return JSON.parse(i)}catch{return}}function xt(i){const e=[{urls:"stun:stun.l.google.com:19302"}];if(!i)return e;const a=i.replace(/(\{|,|\s)(urls)\s*:/g,'$1"urls":').replace(/(\{|,|\s)(url)\s*:/g,'$1"url":'),o=Ie(a);if(Array.isArray(o)){const t=o.map(c=>{if(!c)return null;if(typeof c=="string")return{urls:c};if(Array.isArray(c))return null;const r={};return c.urls?r.urls=c.urls:c.url&&(r.urls=c.url),c.username&&(r.username=c.username),c.credential&&(r.credential=c.credential),r.urls?r:null}).filter(Boolean);if(t.length)return t}const s=i.split(/[\s,]+/).map(t=>t.trim()).filter(Boolean);return s.length?s.map(t=>({urls:t})):e}function yt(i){if(!i)return[];const e=Ie(i);return Array.isArray(e)?e.map(String).filter(Boolean):[i]}function vt(i){const e=i.dataset,a=M(e,"addresses"),s=yt(a)[0],t=M(e,"domain"),c=M(e,"botId")||M(e,"botid"),r=M(e,"botName")||M(e,"botname"),n=M(e,"botPhoneNumber")||M(e,"botphonenumber"),l=M(e,"ctcContext")||M(e,"ctccontext"),u=M(e,"iceServers"),h=xt(u),p=M(e,"outputDeviceId")||"default",g=M(e,"displayName")||"Agent",d=M(e,"autoGreet"),m=M(e,"to");return!s||!t||!c||!n?(console.error("[SavgClick2Call] Missing required data-* attributes on button. Need addresses, domain, botId, botPhoneNumber."),{}):{config:{sbcWssUrl:s,sipDomain:t,iceServers:h,displayName:g,botName:r,botId:c,phoneNumber:n,context:l,auth:{username:"embedded",password:"embedded"},audio:{outputDeviceId:p},autoGreet:d?d.toLowerCase()==="true":void 0},to:m}}function wt(i){return`${i.sbcWssUrl}|${i.sipDomain}|${i.botId}`}function Ae(i){const e=(i==null?void 0:i.selector)||".click2CallBtn",a=async o=>{var r;const s=o.target;if(!s)return;const t=s.closest(e);if(!(!t||(t.dataset.action||"call").toLowerCase()!=="call")&&!be.has(t)){be.add(t);try{const n=vt(t);if(!n.config)return;const{config:l,to:u}=n,h=wt(l);let p=Ce.get(h);p||(p=fe(l),Ce.set(h,p)),t.disabled=!0;const g=i!=null&&i.allowUISelection&&localStorage.getItem("c2c:ui")||"",d=(t.dataset.ui||"").trim();let m=((i==null?void 0:i.ui)||d||g||"").trim();if(i!=null&&i.allowUISelection&&!m)try{const C=ge();if(C.length>1){const I=window.prompt(`Select dialer UI (${C.join(", ")}):`,C[0]);I&&C.includes(I)&&(m=I)}}catch{}if(i!=null&&i.allowUISelection&&m)try{localStorage.setItem("c2c:ui",m)}catch{}const v=ft(m),W=l.phoneNumber||"",B=t.dataset.botName||l.botName||l.botId;let b,x=v.mount({number:W,botLabel:B,onDTMF:C=>{try{b==null||b.sendDTMF(C)}catch{}},onMuteToggle:()=>{if(V=!V,V)try{b==null||b.mute()}catch{}else try{b==null||b.unmute()}catch{}x==null||x.setMuted(V)},onHangup:async()=>{try{await(b==null?void 0:b.hangup())}catch{}}});(r=l.audio)!=null&&r.outputDeviceId&&await p.setOutputDevice(l.audio.outputDeviceId),await p.register(),b=await p.call({to:u||void 0});const qe=async()=>{const C=document.getElementById("savg-c2c-remote-audio");let I=null;const kt=100;for(let w=0;w<kt;w++){if(C&&C.srcObject instanceof MediaStream){I=C.srcObject;break}await new Promise(S=>setTimeout(S,50))}if(I&&(x!=null&&x.setAudioStreams)){try{const w=await navigator.mediaDevices.getUserMedia({audio:!0});x.setAudioStreams(I,w);const S=()=>{try{w.getTracks().forEach(q=>q.stop())}catch{}};try{b.on("ended",S)}catch{}try{b.on("failed",S)}catch{}}catch{x.setAudioStreams(I)}return}const H=(x==null?void 0:x.getWaveBars)&&x.getWaveBars()||null;if(!I||!H||!H.length)return;H.forEach(w=>{w.style.animation="none",w.style.animationName="none"});const Te=window.AudioContext||window.webkitAudioContext;if(!Te)return;const he=new Te,Mt=he.createMediaStreamSource(I),$=he.createAnalyser();$.fftSize=256,$.smoothingTimeConstant=.7,Mt.connect($);const xe=new Uint8Array($.frequencyBinCount),ye=new Uint8Array($.fftSize),Fe=[2,5,8,11,14,17],ze=[3,6,9,12,15,18],Be=()=>{$.getByteFrequencyData(xe);let w=0;const S=[...Fe,...ze].slice(0,H.length);for(let A=0;A<S.length;A++)w+=xe[S[A]];const q=w<S.length*4;q&&$.getByteTimeDomainData(ye),H.forEach((A,P)=>{const Y=(P%2===1?ze[Math.floor(P/2)]:Fe[Math.floor(P/2)])||2,X=q?Math.abs((ye[P*16%ye.length]-128)/128):xe[Y]/255,D=Math.max(4,Math.floor(X*64));A.style.height=`${D}px`}),ue=requestAnimationFrame(Be)};try{await he.resume()}catch{}Be();const $e=()=>{ue&&(cancelAnimationFrame(ue),ue=null);try{he.close()}catch{}};try{b.on("ended",$e)}catch{}try{b.on("failed",$e)}catch{}try{const w=H.filter((S,q)=>q%2===1);if(w.length){const S=await navigator.mediaDevices.getUserMedia({audio:!0}),q=window.AudioContext||window.webkitAudioContext,A=new q,P=A.createMediaStreamSource(S),L=A.createAnalyser();L.fftSize=256,L.smoothingTimeConstant=.8,P.connect(L);const Y=new Uint8Array(L.frequencyBinCount),X=new Uint8Array(L.fftSize);let D=null;const De=[3,6,9,12,15,18],ve=()=>{if(V){w.forEach(R=>{R.style.height="4px"}),D=requestAnimationFrame(ve);return}L.getByteFrequencyData(Y);let me=0;for(let R=0;R<w.length;R++)me+=Y[De[R]||3];const je=me<w.length*4;je&&L.getByteTimeDomainData(X),w.forEach((R,Oe)=>{const St=De[Oe]||3,Et=je?Math.abs((X[Oe*16%X.length]-128)/128):Y[St]/255,Ct=Math.max(4,Math.floor(Et*64));R.style.height=`${Ct}px`}),D=requestAnimationFrame(ve)};try{await A.resume()}catch{}ve();const Re=()=>{D&&(cancelAnimationFrame(D),D=null);try{A.close()}catch{}try{S.getTracks().forEach(me=>me.stop())}catch{}};try{b.on("ended",Re)}catch{}try{b.on("failed",Re)}catch{}}}catch{}};try{b.on("accepted",()=>{x.startTimer(),qe()})}catch{}try{b.on("confirmed",()=>{x.startTimer(),qe()})}catch{}const Le=()=>{x.stop(),t.disabled=!1};try{b.on("ended",Le)}catch{}try{b.on("failed",Le)}catch{}}catch(n){console.error("[SavgClick2Call] Call failed:",n)}finally{be.delete(t)}}};document.addEventListener("click",a)}function fe(i){return new Ne(i)}typeof window<"u"&&(window.SavgClick2Call={createClient:fe,autoWireCallButtons:Ae,registerDialerUI:Se,setDefaultDialerUI:Ee,listDialerUIs:ge}),E.autoWireCallButtons=Ae,E.createClient=fe,E.listDialerUIs=ge,E.registerDialerUI=Se,E.setDefaultDialerUI=Ee,Object.defineProperty(E,Symbol.toStringTag,{value:"Module"})});
//# sourceMappingURL=click2call.umd.js.map
