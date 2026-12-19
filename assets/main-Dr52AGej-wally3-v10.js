(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const c of i.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function n(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(r){if(r.ep)return;r.ep=!0;const i=n(r);fetch(r.href,i)}})();const ce='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/></svg>',le='<svg class="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 14 6-6 6 6"/></svg>',de=[{country:"Deutschland",handle:"@4everdry.de",href:"https://www.instagram.com/4everdry.de/"},{country:"Türkei",handle:"@4everdry.tr",href:"https://www.instagram.com/4everdry.tr/"},{country:"Albanien",handle:"@4everdry.al",href:"https://www.instagram.com/4everdry.al/"}];function ue(e){const t=document.createElement("a");t.href=e.href,t.target="_blank",t.rel="noopener noreferrer";const n=document.createElement("strong");n.textContent=e.country;const a=document.createElement("span");return a.textContent=e.handle,t.append(n,a),t}function me(){const e=document.querySelector(".footer");if(!e||e.querySelector(".ig-menu"))return;const t=document.createElement("div");t.className="wrap ig-slot";const n=document.createElement("div");n.className="ig-menu";const a=document.createElement("button");a.type="button",a.className="ig-toggle",a.setAttribute("aria-expanded","false"),a.setAttribute("aria-controls","ig-popover"),a.setAttribute("aria-haspopup","true"),a.innerHTML=`${ce}<span>Instagram</span>${le}`;const r=document.createElement("div");r.className="ig-popover",r.id="ig-popover",r.hidden=!0,r.setAttribute("role","group"),r.setAttribute("aria-label","Instagram-Profile"),de.forEach(s=>r.append(ue(s))),n.append(a,r),t.append(n),e.append(t);const i=()=>{var $;const s=a.getBoundingClientRect(),l=r.offsetWidth,o=r.offsetHeight,d=12;let m=s.left,b=s.top-o-8;const q=($=document.querySelector(".wally-fab"))==null?void 0:$.getBoundingClientRect(),L=q?q.left-d:window.innerWidth-d;m+l>L&&(m=L-l),m<d&&(m=d),b<d&&(b=d),r.style.left=`${Math.round(m)}px`,r.style.top=`${Math.round(b)}px`},c=s=>{a.setAttribute("aria-expanded",String(s)),r.hidden=!s,s&&i()};a.addEventListener("click",s=>{var o;s.stopPropagation();const l=a.getAttribute("aria-expanded")!=="true";c(l),l&&((o=r.querySelector("a"))==null||o.focus())}),document.addEventListener("click",s=>{!(s.target instanceof Node)||n.contains(s.target)||c(!1)}),document.addEventListener("keydown",s=>{s.key==="Escape"&&a.getAttribute("aria-expanded")==="true"&&(c(!1),a.focus())}),window.addEventListener("resize",()=>{r.hidden||i()}),window.addEventListener("scroll",()=>{r.hidden||i()},{passive:!0})}const pe=1700,fe=600,j=3e4,he=31500,ge=[{maxGrams:3e3,cents:900},{maxGrams:5e3,cents:1e3},{maxGrams:1e4,cents:1100},{maxGrams:15e3,cents:1200},{maxGrams:2e4,cents:1350},{maxGrams:25e3,cents:1575},{maxGrams:he,cents:1700}],be=new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR"}),ye=new Intl.NumberFormat("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2});function C(e){return be.format(e/100)}function Y({bottles:e,freight:t=!1,extraCents:u=0}){const n=Math.max(0,e),a=n*pe+u,r=n*fe,i=Math.max(0,j-a),c=n>0&&a>=j,s=ge.find(m=>r<=m.maxGrams),l=n>0&&!c&&!s,o=c?0:s&&!l?s.cents:null,d=o==null?null:a+o;return{bottles:n,freight:t,free:c,ask:l,goodsCents:a,weightGrams:r,remainingCents:i,shippingCents:o,totalCents:d,weightLabel:`${ye.format(r/1e3)} kg`,goodsLabel:C(a),shippingLabel:o==null?"":C(o),remainingLabel:C(i),totalLabel:d==null?"":C(d)}}function X(e){if(e.bottles===0&&!e.freight)return{weight:"",cost:"",gap:"",total:"",freight:""};if(e.bottles===0&&e.freight)return{weight:"",cost:"",gap:"",total:"",freight:"Spedition / Versand auf Anfrage."};let t=`Versand ${e.shippingLabel} inkl. MwSt.`,n=`Gesamt ${e.totalLabel} inkl. 19 % MwSt.`;return e.free&&(t="0,00 €, versandkostenfrei innerhalb Deutschlands."),e.ask&&(t="Versand auf Anfrage.",n=`Warenwert ${e.goodsLabel} inkl. MwSt. Versand auf Anfrage.`),{weight:`Versandgewicht ca. ${e.weightLabel}.`,cost:t,gap:e.free?"":`Noch ${e.remainingLabel} bis versandkostenfrei.`,total:n,freight:e.freight?"Spedition / Versand auf Anfrage.":""}}const we=[{max:13,holesPerM:8,spacing:12.5,bottlesPerM:1.5,mlPerM:750},{max:18,holesPerM:4,spacing:25,bottlesPerM:2,mlPerM:1e3},{max:27,holesPerM:4,spacing:25,bottlesPerM:3,mlPerM:1500},{max:36,holesPerM:4,spacing:25,bottlesPerM:4,mlPerM:2e3},{max:45,holesPerM:4,spacing:25,bottlesPerM:5,mlPerM:2500},{max:54,holesPerM:4,spacing:25,bottlesPerM:6,mlPerM:3e3},{max:63,holesPerM:4,spacing:25,bottlesPerM:7,mlPerM:3500},{max:72,holesPerM:4,spacing:25,bottlesPerM:8,mlPerM:4e3},{max:81,holesPerM:4,spacing:25,bottlesPerM:9,mlPerM:4500},{max:90,holesPerM:4,spacing:25,bottlesPerM:10,mlPerM:5e3},{max:99,holesPerM:4,spacing:25,bottlesPerM:11,mlPerM:5500}],ve=new Intl.NumberFormat("de-DE",{maximumFractionDigits:1}),Se=new Intl.NumberFormat("de-DE",{maximumFractionDigits:2}),ke=new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR"}),xe=17,Ee=250;function Me(e){return we.find(t=>t.max===Number(e))??null}function qe(e){const t=String(e??"").trim().replace(",",".");if(t==="")return null;const n=Number(t);return!Number.isFinite(n)||n<=0?null:n}function Le(e){const t=String(e??"").trim();if(t==="")return 0;const n=Number.parseInt(t,10);return!Number.isFinite(n)||n<0?null:Math.min(n,99)}function $e(e,t,n){return{max:t.max,spacing:t.spacing,holes:Math.ceil(e*t.holesPerM)+n,bottles:Math.ceil(e*t.bottlesPerM)+n,liters:e*t.mlPerM/1e3+n*.5}}function Ce(e){const t=Math.floor(e/12),n=e%12,a=Math.floor(n/8),r=n%8;return{set12:t,set8:a,flasche:r}}function Ae(e){return e===12.5?"12,5 cm":`${e} cm`}function Pe(e){return e.length<=1?e[0]??"":`${e.slice(0,-1).join(", ")} und ${e[e.length-1]}`}function Ie(e){const t=[];return e.set12>0&&t.push(`${e.set12} × 12er-Set`),e.set8>0&&t.push(`${e.set8} × 8er-Set`),e.flasche>0&&t.push(`${e.flasche} × Einzelflasche`),Pe(t)}function Ne(e){var r,i,c;const t=qe((r=e.querySelector("[data-wand]"))==null?void 0:r.value),n=Me((i=e.querySelector("[data-staerke]"))==null?void 0:i.value),a=Le((c=e.querySelector("[data-ecken]"))==null?void 0:c.value);return{meters:t,wall:n,corners:a}}function ze(e,t,n,a){const r=t>0?` Darin sind ${t} zusätzliche Flaschen für Ecken und Anschlüsse.`:"";return`Für ${ve.format(e)} m, Wand bis ${n.max} cm: ${n.holes} Bohrlöcher im Abstand von ${Ae(n.spacing)}. ${n.bottles} Flaschen à 500 ml (${Se.format(n.liters)} Liter).${r} Passend: ${Ie(a)}. Warenwert ${ke.format(n.bottles*xe)} inkl. MwSt. (34,00 €/l).`}function De(e,t){const n=e.querySelector("[data-bedarf-ship]");if(!n)return;const a=X(Y({bottles:t}));n.hidden=!1,n.replaceChildren();for(const r of[a.weight,a.cost,a.gap,a.total]){if(!r)continue;const i=document.createElement("p");i.textContent=r,n.append(i)}}function Fe(e){document.querySelectorAll(".bedarf-form").forEach(t=>{const n=t.querySelector("[data-bedarf-out]"),a=t.querySelector("[data-bedarf-add]"),r=t.querySelector("[data-bedarf-link]");if(!n)return;let i=null;const c=()=>{const{meters:s,wall:l,corners:o}=Ne(t);i=null;const d=t.querySelector("[data-bedarf-ship]");if(d&&(d.hidden=!0,d.replaceChildren()),a&&(a.disabled=!0),r&&(r.href="/flaschen/",r.setAttribute("aria-disabled","true")),o==null){n.textContent="Bitte geben Sie die Ecken als ganze Zahl an, oder lassen Sie das Feld leer.";return}if(s==null||!l){n.textContent="Geben Sie die Wandlänge ein und wählen Sie die Wandstärke. Bis 13 cm liegt der Abstand bei 12,5 cm, sonst bei 25 cm. Die Menge je Bohrloch richtet sich nach der Wandstärke: Bei Wänden bis 36 cm reicht bis zu eine 500-ml-Flasche je Bohrloch, bei dickeren Wänden wird nachgefüllt. Die genaue Menge zeigt der Mengenrechner bzw. die Bohrtabelle.";return}if(s>Ee){n.textContent="Für sehr lange Wände rechnen wir die Menge lieber mit Ihnen. Bitte rufen Sie uns an.";return}const m=$e(s,l,o);if(i=Ce(m.bottles),n.textContent=ze(s,o,m,i),De(t,m.bottles),a&&(a.disabled=!1),r){const b=new URLSearchParams({wand:String(s).replace(".",","),staerke:String(l.max),ecken:String(o)});r.href=`/flaschen/?${b}`,r.removeAttribute("aria-disabled")}};if(t.addEventListener("input",c),t.addEventListener("change",c),t.addEventListener("submit",s=>{s.preventDefault(),!(!i||t.dataset.bedarf!=="cart")&&e(i)}),t.dataset.bedarf==="cart"){const s=new URLSearchParams(window.location.search),l=t.querySelector("[data-wand]"),o=t.querySelector("[data-staerke]"),d=t.querySelector("[data-ecken]");s.has("wand")&&l&&(l.value=s.get("wand")),s.has("staerke")&&o&&(o.value=s.get("staerke")),s.has("ecken")&&d&&(d.value=s.get("ecken"))}c()})}function Be(){const e=document.querySelector("[data-demo]");if(!e)return;const t=[...e.querySelectorAll("[data-step]")],n=e.querySelector("[data-demo-next]"),a=e.querySelector("[data-demo-reset]"),r=e.querySelector("[data-demo-live]");if(!n||!a||!r||t.length===0)return;const i=t.reduce((o,d)=>Math.max(o,Number(d.dataset.step)),0);let c=0;function s(o){c=o,t.forEach(m=>{m.hidden=Number(m.dataset.step)>c});const d=c>=i;n.hidden=d,a.hidden=!d}function l(o){const d=t.filter(m=>Number(m.dataset.step)===o).map(m=>m.innerText.replace(/\s+/g," ").trim()).join(" ");r.textContent=d}e.classList.add("is-live"),s(0),n.addEventListener("click",()=>{if(c>=i)return;const o=c+1;s(o),l(o);const d=t.find(m=>Number(m.dataset.step)===o);d==null||d.scrollIntoView({block:"nearest"}),o>=i&&a.focus()}),a.addEventListener("click",()=>{var o;s(0),r.textContent="Das Beispiel startet von vorn.",n.focus(),(o=e.querySelector("[data-step='0']"))==null||o.scrollIntoView({block:"nearest"})})}/* Wally-Knopf 2.0 für 4everdry.de (Stand 02.12.2026). Aussehen UND Verhalten wie gausepohl-wally-knopf.php 2.0.0 (gleiche Klassen gpw-*, gleiches CSS):
   1. Klick öffnet nur den KI-Hinweis. 2. Erst „Gespräch starten“ lädt voice-widget.js.
   ×, Escape, Schließen per Knopf und pagehide rufen stop() auf (Mikrofon und Verbindung enden).
   Vorschau: Auf jedem Host außer 4everdry.de/www.4everdry.de oder mit <html data-wally-preview="1">
   wird nichts geladen, ein Platzhalter simuliert den Ablauf. */
const WALLY_SRC="https://gausepohl-telefonist.onrender.com/web/voice-widget.js?v=wally-2",WALLY_LIVE_HOSTS=["4everdry.de","www.4everdry.de"],WALLY_ACTIVE={connecting:1,live:1,ending:1},WALLY_LABELS={connecting:"Verbindet …",live:"Gespräch läuft. Sprechen Sie einfach.",ending:"Gespräch wird beendet …",ended:"Gespräch beendet.",error:"Gerade nicht verfügbar. Bitte rufen Sie an oder schreiben Sie uns."},WALLY_ERRORS={microphone_denied:"Das Mikrofon wurde nicht freigegeben. Sie erreichen uns telefonisch oder per E-Mail.",rejected:"Gerade nicht verfügbar. Bitte rufen Sie an oder schreiben Sie uns.",connection:"Verbindung fehlgeschlagen. Bitte später erneut oder direkt per Telefon oder E-Mail."};
function wallyBase(){const e=window.location.pathname,t=e.split("/").filter(Boolean),n=e.endsWith("/")?t.length:Math.max(0,t.length-1);return n===0?"":"../".repeat(n)}
function je(){
  if(document.getElementById("gp-wally"))return;
  const base=wallyBase(),
    preview=document.documentElement.getAttribute("data-wally-preview")==="1"||!WALLY_LIVE_HOSTS.includes(window.location.hostname),
    css=document.createElement("style");
  css.id="gp-wally-css";
  // CSS 1:1 aus gausepohl-wally-knopf.php 2.0.0; zusätzlich nur: Abstand unter dem Seitenende, Höhenbegrenzung des Hinweises bei offenem Cookie-Hinweis.
  css.textContent=`#gp-wally{position:fixed;left:18px;bottom:18px;z-index:9999;font-family:inherit;color:#1d2433;max-width:calc(100vw - 36px)}
#gp-wally *{box-sizing:border-box}
#gp-wally .gpw-open{display:flex;align-items:center;gap:8px;background:transparent;border:0;padding:0;margin:0;cursor:pointer;font:inherit;color:inherit;-webkit-appearance:none;appearance:none;-webkit-tap-highlight-color:transparent}
#gp-wally .gpw-avatar{display:block;width:62px;height:62px;flex:0 0 62px;border-radius:50%;background:#1f5fa8 url("/assets/walli-animiert-v4.webp") center/cover no-repeat;border:2px solid #fff;box-shadow:0 10px 24px rgba(31,95,168,.45);pointer-events:none}
#gp-wally .gpw-label{background:#111;color:#fff;font-weight:800;font-size:13px;line-height:1.2;padding:5px 12px;border-radius:14px;white-space:nowrap;text-align:left;box-shadow:0 4px 12px rgba(0,0,0,.18)}
#gp-wally .gpw-label small{display:block;margin-top:1px;font-weight:600;font-size:11px;opacity:.85}
#gp-wally.gpw-live .gpw-avatar{box-shadow:0 0 0 3px #c0392b,0 10px 24px rgba(192,57,43,.4)}
#gp-wally.gpw-speak .gpw-avatar{box-shadow:0 0 0 6px rgba(31,95,168,.35),0 10px 24px rgba(31,95,168,.45)}
#gp-wally .gpw-panel{position:absolute;left:0;bottom:76px;width:320px;max-width:calc(100vw - 36px);max-height:calc(100vh - 100px - var(--gpw-lift,0px));overflow:auto;background:#fff;border:1px solid #e3e8ef;border-radius:14px;box-shadow:0 12px 32px rgba(15,44,82,.22);padding:16px 16px 14px;font-size:14px;line-height:1.45;text-align:left}
#gp-wally .gpw-panel[hidden]{display:none}
#gp-wally .gpw-panel p{margin:0 0 10px;padding:0;color:#1d2433;text-align:left}
#gp-wally .gpw-panel .gpw-title{margin:0 26px 8px 0;font-weight:800;font-size:15px;color:#0b315e}
#gp-wally .gpw-links{font-size:13px}
#gp-wally .gpw-faq{margin:0 0 10px;border-top:1px solid #e3e8ef;padding-top:8px}
#gp-wally .gpw-faq .gpw-faq-title{margin:0 0 4px;font-weight:800;color:#0b315e}
#gp-wally .gpw-faq details{border-bottom:1px solid #eef1f5}
#gp-wally .gpw-faq summary{cursor:pointer;padding:6px 0;font-weight:600;color:#1f5fa8}
#gp-wally .gpw-faq details p{margin:0 0 8px}
#gp-wally .gpw-links a{color:#1f5fa8;text-decoration:underline}
#gp-wally .gpw-close{position:absolute;top:6px;right:8px;width:32px;height:32px;border:0;background:transparent;font-size:22px;line-height:1;cursor:pointer;color:#5a6475;padding:0;border-radius:0}
#gp-wally .gpw-start{display:inline-block;width:100%;padding:11px 16px;border:0;border-radius:999px;background:#1f5fa8;color:#fff;font:inherit;font-weight:700;cursor:pointer}
#gp-wally .gpw-start[disabled]{opacity:.7;cursor:wait}
#gp-wally .gpw-start.gpw-stop{background:#c0392b}
#gp-wally .gpw-panel .gpw-status{margin:8px 0 0;min-height:1.2em;font-size:13px;color:#5a6475}
#gp-wally :focus-visible{outline:3px solid #0b315e;outline-offset:3px}
@media (prefers-reduced-motion:reduce){#gp-wally .gpw-avatar{background-image:url("/assets/walli-animiert-v4-still.png")}}
@media (max-width:600px){#gp-wally{left:14px;bottom:14px}#gp-wally .gpw-panel{bottom:72px;width:calc(100vw - 28px);max-width:none}}
body .footer{padding-bottom:120px!important}
@media (max-width:1599px){#gp-wally .gpw-label{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}}
@media (max-width:767px){#gp-wally{left:auto;right:10px;bottom:10px}#gp-wally .gpw-avatar{width:52px;height:52px;flex-basis:52px}#gp-wally .gpw-panel{left:auto;right:0;bottom:64px}body{padding-bottom:76px}}`;
  document.head.append(css);
  const root=document.createElement("div");
  root.id="gp-wally";
  if(preview)root.setAttribute("data-preview","1");
  root.innerHTML=`
  <div class="gpw-panel" id="wally-panel" role="dialog" aria-modal="false" aria-labelledby="gpw-title" hidden>
    <button type="button" class="gpw-close" data-wally-close aria-label="Hinweis schließen">×</button>
    <p class="gpw-title" id="gpw-title">Wally, unser KI-Assistent</p>
    <p id="gpw-note">Sie sprechen mit einem KI-Assistenten. Ihre Stimme wird für das Gespräch live verarbeitet. Wenn Sie einen Rückruf oder Vor-Ort-Termin wünschen, erhält unser Büro die nötigen Angaben als kurze Notiz. Erst mit „Gespräch starten“ wird die Sprachfunktion geladen.</p>
    <div class="gpw-faq" id="gpw-faq">
    <p class="gpw-faq-title">Häufige Fragen an Wally</p>
    <details><summary>Wie wird 4everDry eingebracht?</summary><p>4everDry Perfect wird auf zwei Wegen ins Mauerwerk eingebracht: drucklos über Flaschen – ähnlich wie bei einer Hühnertränke steht die Flasche kopfüber im Bohrloch, und die Wand zieht das Mittel selbst ein – oder mit Niederdruck bis ca. 10 bar über eine Airless-Pumpe am Kanister mit Durchlaufzähler. Dieselbe Pumpe wird auch für die Fassaden-Hydrophobierung eingesetzt.</p></details>
    <details><summary>Wie lange dauert die Trocknung?</summary><p>Aus der Praxis trocknet die Wand in 2–3 Monaten, je nach Lüftung, Wandstärke und Feuchte.</p></details>
    <details><summary>Wann wirkt die Sperre?</summary><p>Nach Herstellerangabe ist die Sperre nach etwa drei bis vier Wochen ausgebildet.</p></details>
    <details><summary>Kann die Wand nach der Sperre noch abtrocknen?</summary><p>Nach der Sperre soll die Wand abtrocknen können. Wie lange das dauert, hängt von Lüftung, Wandstärke und Feuchte ab.</p></details>
    <details><summary>Gibt es Gebietsschutz?</summary><p>Der Gebietsschutz für Fachbetriebe ist derzeit in Abstimmung. Ob Ihre Region frei ist, klären Sie bitte direkt mit unserem Büro.</p></details>
  </div>
  <p class="gpw-links"><a href="${base}datenschutz/#ki-sprachassistent">Datenschutz</a><br>Büro ohne KI: <a href="tel:+4917656399664">0176 56399664</a> · <a href="mailto:info@4everdry.de">info@4everdry.de</a> · <a href="${base}kontakt/">Kontakt</a></p>
    <button type="button" class="gpw-start" data-wally-talk aria-describedby="gpw-note">Gespräch starten</button>
    <p class="gpw-status" data-wally-status role="status" aria-live="polite"></p>
  </div>
  <button type="button" class="gpw-open" aria-expanded="false" aria-controls="wally-panel">
    <span class="gpw-avatar" aria-hidden="true"></span>
    <span class="gpw-label">Mit Wally telefonieren<small>unser KI-Spezialist</small></span>
  </button>
  `;
  document.body.append(root);
  const panel=root.querySelector(".gpw-panel"),
    openBtn=root.querySelector(".gpw-open"),
    startBtn=root.querySelector(".gpw-start"),
    status=root.querySelector(".gpw-status");
  let voice=null,loading=null,request=0;
  function speaking(on){root.classList.toggle("gpw-speak",!!on)}
  function setState(s){
    const active=!!WALLY_ACTIVE[s];
    startBtn.textContent=active?"Gespräch beenden":"Gespräch starten";
    startBtn.classList.toggle("gpw-stop",active);
    root.classList.toggle("gpw-live",s==="live"||s==="connecting");
    if(s!=="live")speaking(false);
    status.textContent=WALLY_LABELS[s]||"";
  }
  function fakeVoice(){ // nur Vorschau: lädt nichts, überträgt nichts
    const h={state:[],error:[],speaking:[]};
    const api={state:"idle",
      on(ev,fn){(h[ev]=h[ev]||[]).push(fn);return api},
      start(){emit("state","connecting");setTimeout(()=>{if(api.state!=="connecting")return;emit("state","live");status.textContent="Vorschau: Hier würde jetzt das Gespräch laufen. Es wird nichts übertragen."},900)},
      stop(){emit("state","ending");setTimeout(()=>emit("state","ended"),400)}};
    function emit(ev,v){if(ev==="state")api.state=v;(h[ev]||[]).forEach(fn=>fn(v))}
    window.__wallyPreviewVoice=api;
    return api;
  }
  function loadVoice(){
    if(voice)return Promise.resolve(voice);
    if(loading)return loading;
    loading=new Promise((resolve,reject)=>{
      if(preview){resolve(fakeVoice());return}
      const s=document.createElement("script");
      s.src=WALLY_SRC;
      s.async=true;
      s.referrerPolicy="no-referrer";
      s.onload=()=>{window.GausepohlVoice?resolve(window.GausepohlVoice):(s.remove(),reject(new Error("Sprachmodul fehlt")))};
      s.onerror=()=>{s.remove();reject(new Error("Sprachmodul nicht erreichbar"))};
      document.head.append(s);
    }).then(api=>{
      voice=api;
      api.on("state",setState);
      api.on("speaking",on=>speaking(on));
      api.on("error",e=>{const c=e&&e.code||e;status.textContent=WALLY_ERRORS[c]||WALLY_LABELS.error});
      return api;
    });
    loading.then(null,()=>{loading=null});
    return loading;
  }
  function stopVoice(){
    request++;
    if(voice&&WALLY_ACTIVE[voice.state])voice.stop();
  }
  function openPanel(open){
    panel.hidden=!open;
    openBtn.setAttribute("aria-expanded",String(open));
    if(open)startBtn.focus();
    else{stopVoice();openBtn.focus()}
  }
  openBtn.addEventListener("click",()=>openPanel(panel.hidden));
  root.querySelector(".gpw-close").addEventListener("click",()=>openPanel(false));
  document.addEventListener("click",e=>{const t=e.target.closest("[data-wally-open]");if(t&&!root.contains(t))openPanel(true)});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden)openPanel(false)});
  window.addEventListener("pagehide",stopVoice);
  startBtn.addEventListener("click",()=>{
    if(voice&&WALLY_ACTIVE[voice.state]){stopVoice();return}
    const current=++request;
    startBtn.disabled=true;
    status.textContent="Einen Moment …";
    loadVoice().then(api=>{
      if(current!==request||panel.hidden){status.textContent="";return}
      api.start();
    },()=>{if(current===request)setState("error")}).then(()=>{startBtn.disabled=false});
  });
  // Knopf über den Cookie-Hinweis heben, solange dieser offen ist (wie bei Gausepohl).
  const consent=document.querySelector(".consent");
  function place(){
    let lift=0;
    if(consent&&!consent.hidden){const r=consent.getBoundingClientRect();if(r.height>0&&r.top<window.innerHeight){const gap=window.innerHeight-r.top;if(gap>40)lift=Math.round(gap+10)}}
    root.style.bottom=lift?lift+"px":"";
    root.style.setProperty("--gpw-lift",lift?lift+"px":"0px");
  }
  consent&&new MutationObserver(place).observe(consent,{attributes:true,attributeFilter:["hidden"]});
  window.addEventListener("resize",place);
  window.addEventListener("pageshow",place);
  place();
  setTimeout(place,1500);
  // Sprungziele (z. B. /datenschutz/#ki-sprachassistent) nicht unter dem festen Kopfbereich verstecken.
  const pad=()=>{const hd=document.querySelector(".header");document.documentElement.style.scrollPaddingTop=hd?`${hd.offsetHeight+12}px`:""};
  pad();
  window.addEventListener("resize",pad);
  if(window.location.hash.length>1){const target=document.getElementById(decodeURIComponent(window.location.hash.slice(1)));target&&requestAnimationFrame(()=>target.scrollIntoView())}
}

const F=new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR"}),ee="4everdry-cart-v1",y={flasche:{name:"500-ml-Flasche",price:17,unit:"34,00 €/l",bottles:1},set8:{name:"8er-Set",price:136,unit:"34,00 €/l",bottles:8},set12:{name:"12er-Set",price:204,unit:"34,00 €/l",bottles:12},leerflasche_ohne:{name:"Leerflasche ohne Tülle",price:1.9},leerflasche_mit:{name:"Leerflasche mit Tülle",price:3.5}},S=Object.keys(y);function D(){return{flasche:0,set8:0,set12:0,leerflasche_ohne:0,leerflasche_mit:0}}function E(e){return Object.prototype.hasOwnProperty.call(y,e)}function te(e){return!Number.isFinite(e)||e<0?0:Math.min(Math.trunc(e),999)}function k(){const e=D();try{const t=JSON.parse(localStorage.getItem(ee)??"");if(!t||typeof t!="object")return e;for(const n of S)e[n]=te(Number.parseInt(t[n],10))}catch{return D()}return e}function I(e){localStorage.setItem(ee,JSON.stringify(e))}function P(e){return S.reduce((t,n)=>t+e[n],0)}function ne(e){return S.reduce((t,n)=>{const a=y[n].price;return a==null?t:t+e[n]*a},0)}const R=document.querySelector("#page"),w=document.querySelector(".cart-button"),f=document.createElement("div");f.className="drawer-root";f.id="cart-drawer-root";f.setAttribute("aria-hidden","true");f.inert=!0;f.innerHTML=`
  <button class="backdrop" type="button" aria-label="Warenkorb schließen"></button>
  <aside class="drawer" id="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
    <div class="drawer-head">
      <h2 id="cart-title">Warenkorb</h2>
      <button class="icon-button" type="button" data-close aria-label="Schließen">×</button>
    </div>
    <p class="note">Unverbindliche Bestellanfrage, noch kein Online-Bezahlvorgang</p>
    <p class="cart-empty" id="cart-empty">Ihr Warenkorb ist noch leer.</p>
    <ul class="cart-lines" id="cart-lines"></ul>
    <div class="sum-row"><span>Zwischensumme</span><strong id="sum">0,00 €</strong></div>
    <div class="cart-ship" id="cart-ship" hidden>
      <p class="fine" data-ship-weight></p>
      <div class="sum-row"><span>Versand</span><strong data-ship-cost></strong></div>
      <p class="fine" data-ship-gap></p>
      <p class="fine" data-ship-freight hidden></p>
      <div class="sum-row"><span>Gesamt</span><strong data-ship-total></strong></div>
    </div>
    <p class="fine">Alle Preise inkl. 19 % MwSt., zzgl. Versand.</p>
    <form id="request-form">
      <div class="fields">
        <label>Name <input id="req-name" name="name" type="text" autocomplete="name"></label>
        <label>Telefon <input id="req-phone" name="phone" type="tel" autocomplete="tel"></label>
        <label>E-Mail <input id="req-mail" name="email" type="email" autocomplete="email"></label>
        <label>Hinweis zur Wand <textarea id="req-note" name="note"></textarea></label>
        <label class="hp">Website <input id="req-website" name="website" type="text" tabindex="-1" autocomplete="off"></label>
      </div>
      <button class="btn wide" type="submit">Anfrage senden</button>
      <p class="legal-note">Mit dem Absenden werden Ihre Angaben zur Bearbeitung der Anfrage verwendet. Mehr dazu in der <a href="/datenschutz/">Datenschutzerklärung</a>.</p>
    </form>
    <div class="result" id="request-result" hidden></div>
  </aside>
`;document.body.append(f);const z=f.querySelector("#cart-lines"),Ge=f.querySelector("#cart-empty"),Oe=f.querySelector("#sum"),A=f.querySelector("#request-result");function x(e){var t;f.classList.toggle("is-open",e),f.setAttribute("aria-hidden",e?"false":"true"),f.inert=!e,R&&(R.inert=e),document.body.classList.toggle("nav-lock",e),w==null||w.setAttribute("aria-expanded",e?"true":"false"),e?(t=f.querySelector("[data-close]"))==null||t.focus():w==null||w.focus()}function re(e,t){if(e.price==null)return"auf Anfrage";const n=F.format(t*e.price);return e.unit?`${n} (${e.unit})`:n}function Re(e,t){const n=y[e],a=document.createElement("li");a.dataset.line=e;const r=document.createElement("span");r.className="line-name",r.textContent=n.name;const i=document.createElement("span");i.className="line-price",i.textContent=re(n,t);const c=document.createElement("div");c.className="stepper";const s=document.createElement("button");s.type="button",s.dataset.step="-1",s.setAttribute("aria-label",`${n.name} verringern`),s.textContent="−";const l=document.createElement("input");l.type="number",l.min="0",l.max="999",l.inputMode="numeric",l.dataset.qty=e,l.value=String(t),l.setAttribute("aria-label",`Menge ${n.name}`);const o=document.createElement("button");return o.type="button",o.dataset.step="1",o.setAttribute("aria-label",`${n.name} erhöhen`),o.textContent="+",c.append(s,l,o),a.append(r,i,c),a}function M(){const e=k();for(const a of document.querySelectorAll("[data-cart-count]"))a.textContent=String(P(e));const t=document.activeElement;if(t instanceof HTMLInputElement&&t.matches("[data-qty]")&&z.contains(t)){const a=t.dataset.qty??"",r=t.closest("li"),i=r==null?void 0:r.querySelector(".line-price");if(i&&E(a)){const c=y[a];i.textContent=re(c,e[a])}}else{z.replaceChildren();for(const a of S)e[a]<=0||z.append(Re(a,e[a]))}Ge.hidden=P(e)>0,Oe.textContent=F.format(ne(e)),Ue(e);for(const a of document.querySelectorAll("#page [data-qty]")){if(document.activeElement===a)continue;const r=a.dataset.qty;E(r)&&(a.value=String(e[r]))}}function B(e,t){if(!E(e))return;const n=k();n[e]=te(t),I(n),M()}document.addEventListener("click",e=>{const t=e.target.closest("[data-step]");if(!t)return;const n=t.closest("[data-line]"),a=n==null?void 0:n.dataset.line;E(a)&&B(a,k()[a]+Number(t.dataset.step))});document.addEventListener("input",e=>{const t=e.target;if(!(t instanceof HTMLInputElement)||!t.matches("[data-qty]"))return;const n=t.dataset.qty??"";!E(n)||t.value.trim()===""||B(n,Number.parseInt(t.value,10))});document.addEventListener("focusout",e=>{const t=e.target;!(t instanceof HTMLInputElement)||!t.matches("[data-qty]")||t.value.trim()===""&&B(t.dataset.qty??"",0)});w instanceof HTMLButtonElement&&w.addEventListener("click",()=>x(!0));var K;(K=f.querySelector(".backdrop"))==null||K.addEventListener("click",()=>x(!1));var U;(U=f.querySelector("[data-close]"))==null||U.addEventListener("click",()=>x(!1));document.addEventListener("keydown",e=>{e.key==="Escape"&&f.classList.contains("is-open")&&x(!1)});function p(e){var t;return((t=document.querySelector(e))==null?void 0:t.value.trim())??""}function v(e,t,n){e.hidden=!1,e.replaceChildren();const a=document.createElement("h3");a.textContent=t;const r=document.createElement("p");r.textContent=n,e.append(a,r)}function T(e,t,n){e.hidden=!1,e.replaceChildren();const a=document.createElement("h3");a.textContent="Die Anfrage ist hier nicht angekommen";const r=document.createElement("p");r.textContent="Bitte senden Sie uns dieselben Angaben direkt. So geht nichts verloren.";const i=document.createElement("p"),c=document.createElement("a");c.href=`mailto:info@4everdry.de?subject=${encodeURIComponent(t)}&body=${encodeURIComponent(n)}`,c.textContent="info@4everdry.de",i.append(c);const s=document.createElement("p"),l=document.createElement("a");l.href="tel:+4917656399664",l.textContent="0176 56399664",s.append("Telefon: ",l),e.append(a,r,i,s)}async function W(e){const t=await fetch("/api/anfrage.php",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)});let n=null;try{n=await t.json()}catch{n=null}if(!t.ok||!n||n.ok!==!0)throw new Error(typeof(n==null?void 0:n.error)=="string"?n.error:"Versand fehlgeschlagen")}function He(e){return S.reduce((t,n)=>t+e[n]*(y[n].bottles??0),0)}function Ke(e){return S.some(t=>e[t]>0&&y[t].freight===!0)}function ae(e){const t=He(e),n=Ke(e),u=Math.round((ne(e)-t*17)*100);return t===0?{weight:"",cost:"auf Anfrage",gap:"",total:`${F.format(ne(e))} + Versand`,freight:n?"Spedition / Versand auf Anfrage.":""}:X(Y({bottles:t,freight:n,extraCents:u}))}function Ue(e){const t=f.querySelector("#cart-ship");if(!t)return;if(P(e)===0){t.hidden=!0;return}const n=ae(e);t.hidden=!1;const a=t.querySelector("[data-ship-weight]");a.textContent=n.weight,a.hidden=n.weight==="",t.querySelector("[data-ship-cost]").textContent=n.cost.replace(/^Versand /,"");const r=t.querySelector("[data-ship-gap]");r.textContent=n.gap,r.hidden=n.gap==="";const i=t.querySelector("[data-ship-freight]");i.hidden=n.freight==="",i.textContent=n.freight,t.querySelector("[data-ship-total]").textContent=n.total.replace(/^Gesamt /,"")}function Je(e){const t=[],n=[];for(const a of S){if(e[a]<=0)continue;const r=`${e[a]} × ${y[a].name}`;y[a].price==null?n.push(r):t.push(r)}return{priced:t.join(", ")||"keine",extras:n.join(", ")||"keines",sum:ne(e),count:P(e)}}var J;(J=f.querySelector("#request-form"))==null||J.addEventListener("submit",e=>{e.preventDefault();const t=e.currentTarget,n=k(),a=Je(n),r=ae(n);if(a.count===0){v(A,"Warenkorb ist leer","Bitte wählen Sie zuerst eine Menge.");return}const i=p("#req-name"),c=p("#req-phone"),s=p("#req-mail");if(!i||!c&&!s){v(A,"Angaben fehlen","Bitte tragen Sie Ihren Namen und Telefon oder E-Mail ein.");return}const l={typ:"warenkorb",name:i,telefon:c,email:s,hinweis:p("#req-note"),positionen:a.priced,zwischensumme:`${F.format(a.sum)}, inkl. MwSt.`,gewicht:r.weight,versand:[r.cost,r.gap,r.freight].filter(Boolean).join(" "),gesamt:r.total,zubehoer:a.extras,website:p("#req-website")},o=[`Name: ${i}`,`Telefon: ${c}`,`E-Mail: ${s}`,`Positionen: ${a.priced}`,`Zwischensumme: ${l.zwischensumme}`,`Versandgewicht: ${l.gewicht}`,`Versand: ${l.versand}`,`Gesamt: ${l.gesamt}`,`Zubehör: ${a.extras}`,`Hinweis: ${l.hinweis}`].join(`
`);W(l).then(()=>{I(D()),M(),t.reset(),v(A,"Vielen Dank!","Ihre Anfrage wurde an 4everDry gesendet. Wir melden uns kurzfristig bei Ihnen.")}).catch(()=>{T(A,"4everDry Anfrage Flaschenware",o)})});var Z;(Z=document.querySelector("#trade-form"))==null||Z.addEventListener("submit",e=>{e.preventDefault();const t=e.currentTarget,n=document.querySelector("#trade-result");if(!n)return;const a=p("#trade-name"),r=p("#trade-phone"),i=p("#trade-mail");if(!a||!r&&!i){v(n,"Angaben fehlen","Bitte tragen Sie Ihren Namen und Telefon oder E-Mail ein.");return}const c=[...document.querySelectorAll("#trade-form input[type='checkbox']:checked")].map(o=>o.value),s={typ:"kanister",name:a,betrieb:p("#trade-company"),rolle:p("#trade-role"),telefon:r,email:i,wunsch:c.join(", ")||"Konditionen allgemein",objekt:p("#trade-note"),website:p("#trade-website")},l=[`Name: ${a}`,`Betrieb: ${s.betrieb}`,`Rolle: ${s.rolle}`,`Telefon: ${r}`,`E-Mail: ${i}`,`Wunsch: ${s.wunsch}`,`Objekt: ${s.objekt}`].join(`
`);W(s).then(()=>{t.reset(),v(n,"Vielen Dank!","Ihre Anfrage wurde an 4everDry gesendet. Wir melden uns kurzfristig bei Ihnen.")}).catch(()=>{T(n,"4everDry Anfrage Kanister",l)})});var _;(_=document.querySelector("#partner-form"))==null||_.addEventListener("submit",e=>{e.preventDefault();const t=e.currentTarget,n=document.querySelector("#partner-result");if(!n)return;const a=p("#partner-name"),r=p("#partner-phone"),i=p("#partner-mail");if(!a||!r&&!i){v(n,"Angaben fehlen","Bitte tragen Sie Ihren Namen und Telefon oder E-Mail ein.");return}const c=[...document.querySelectorAll("#partner-form input[type='checkbox']:checked")].map(o=>o.value),s={typ:"fachbetrieb",name:a,betrieb:p("#partner-company"),telefon:r,email:i,plzgebiet:p("#partner-plz"),interesse:c.join(", ")||"Allgemein",nachricht:p("#partner-note"),website:p("#partner-website")},l=[`Name: ${a}`,`Betrieb: ${s.betrieb}`,`Postleitzahlgebiet: ${s.plzgebiet}`,`Telefon: ${r}`,`E-Mail: ${i}`,`Interesse: ${s.interesse}`,`Nachricht: ${s.nachricht}`].join(`
`);W(s).then(()=>{t.reset(),v(n,"Vielen Dank!","Ihre Anfrage wurde an 4everDry gesendet. Wir melden uns kurzfristig bei Ihnen.")}).catch(()=>{T(n,"4everDry Anfrage Fachbetrieb",l)})});Fe(e=>{const t=k();t.set12=e.set12,t.set8=e.set8,t.flasche=e.flasche,I(t),M(),x(!0)});var Q;(Q=document.querySelector("[data-add-starter]"))==null||Q.addEventListener("click",()=>{const e=k();e.set8+=1,I(e),M(),x(!0)});M();const se="4everdry_consent_v1";function Ze(){try{const e=JSON.parse(localStorage.getItem(se)??"");return!e||e.necessary!==!0||typeof e.youtube!="boolean"?null:{necessary:!0,youtube:e.youtube}}catch{return null}}function ie(e){for(const t of document.querySelectorAll("[data-youtube]")){const n=t.querySelector(".video-stage"),a=t.querySelector(".video-poster");if(!n||!a)continue;const r=n.querySelector("iframe");if(e){if(!r){const i=document.createElement("iframe");i.src=`https://www.youtube-nocookie.com/embed/${t.dataset.youtubeId}?rel=0`,i.title="Erklärvideo: Feuchte Mauern selber trocken legen",i.setAttribute("allowfullscreen",""),n.append(i)}a.hidden=!0,t.classList.add("is-playing")}else r==null||r.remove(),a.hidden=!1,t.classList.remove("is-playing")}}function oe(e){localStorage.setItem(se,JSON.stringify({necessary:!0,youtube:e})),ie(e),h.hidden=!0}const h=document.createElement("div");h.className="consent";h.hidden=!0;h.setAttribute("role","dialog");h.setAttribute("aria-labelledby","consent-title");h.innerHTML=`
  <p class="consent-title" id="consent-title">Cookies und externe Inhalte</p>
  <p>Technisch notwendige Speicherungen, zum Beispiel der Warenkorb und diese Auswahl, sind aktiv. Externe Inhalte wie YouTube-Videos werden erst mit Einwilligung geladen. <a href="/datenschutz/">Datenschutzerklärung</a></p>
  <div class="consent-actions">
    <button type="button" data-consent="necessary">Nur notwendige</button>
    <button type="button" data-consent="all">Alle akzeptieren</button>
  </div>
`;document.body.append(h);h.addEventListener("click",e=>{const t=e.target.closest("[data-consent]");t&&oe(t.dataset.consent==="all")});document.addEventListener("click",e=>{var t;if(e.target.closest("[data-youtube-load]")){oe(!0);return}e.target.closest("[data-consent-open]")&&(h.hidden=!1,(t=h.querySelector("[data-consent]"))==null||t.focus())});const H=Ze();H?ie(H.youtube):h.hidden=!1;me();Be();je();
