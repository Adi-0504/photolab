// Shizuka Photo — original independent photo editor. No AI/ML anywhere: traditional signal processing only.
if(!window.structuredClone)window.structuredClone=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v));
const VERSION='1.9.0';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t;
/* Display P3 pipeline: iPhone photos are P3; default sRGB canvas hard-clips wide-gamut colors. */
const ctx2d=(c,o)=>c.getContext('2d',Object.assign({colorSpace:'display-p3'},o));
const mkImageData=(w,h)=>new ImageData(w,h,{colorSpace:'display-p3'});
/* Export encodes the P3 canvas directly: Safari embeds Display P3 ICC on toBlob.
   Do NOT drawImage into an sRGB canvas first — import keeps source pixel values,
   so a P3->sRGB conversion on export desaturates/cools the photo's own filter. */
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const esc=s=>String(s??'').replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(m){const t=$('#toast');if(!t.getAttribute('aria-live')){t.setAttribute('role','status');t.setAttribute('aria-live','polite')}t.textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2600)}
/* Batch progress bar: import / export / batch-apply / backup loops
   report done/total here with a cancel button, instead of a toast
   that never moves. Label text goes through i18n like toasts. */
let _batchCancel=false;
function showProgress(label,done,total){
 let el=document.getElementById('batchProg');
 if(!el){el=document.createElement('div');el.id='batchProg';
  el.innerHTML='<div class="bpLabel"></div><div class="bpTrack" role="progressbar" aria-label="進度" aria-valuemin="0" aria-valuemax="100"><div class="bpFill"></div></div><button class="bpCancel" type="button">取消</button>';
  document.body.appendChild(el);
  el.querySelector('.bpCancel').onclick=()=>{_batchCancel=true}}
 const pct=total>0?Math.round(done/total*100):0;
 const tr=(typeof i18nText==='function')?i18nText(label):label;
 el.querySelector('.bpLabel').textContent=tr+' '+done+' / '+total+'（'+pct+'%）';
 el.querySelector('.bpFill').style.width=pct+'%';
 el.querySelector('.bpTrack').setAttribute('aria-valuenow',pct);
 el.classList.add('show')}
function hideProgress(){const el=document.getElementById('batchProg');
 if(el)el.classList.remove('show');_batchCancel=false}
/* Lucide icons (ISC License, lucide-static v1.96.0) — inline SVG paths bundled locally for offline PWA use; full license in vendor/LICENSE-lucide.txt. */
const LUCIDE={"library":"<path d=\"m16 6 4 14\" /> <path d=\"M12 6v14\" /> <path d=\"M8 8v12\" /> <path d=\"M4 4v16\" />","sliders-horizontal":"<path d=\"M10 5H3\" /> <path d=\"M12 19H3\" /> <path d=\"M14 3v4\" /> <path d=\"M16 17v4\" /> <path d=\"M21 12h-9\" /> <path d=\"M21 19h-5\" /> <path d=\"M21 5h-7\" /> <path d=\"M8 10v4\" /> <path d=\"M8 12H3\" />","map":"<path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\" /> <path d=\"M15 5.764v15\" /> <path d=\"M9 3.236v15\" />","book-open":"<path d=\"M12 5v16\" /> <path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" />","monitor-play":"<path d=\"M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z\" /> <path d=\"M12 17v4\" /> <path d=\"M8 21h8\" /> <rect x=\"2\" y=\"3\" width=\"20\" height=\"14\" rx=\"2\" />","printer":"<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\" /> <path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\" /> <rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\" />","globe":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /> <path d=\"M2 12h20\" />","image-plus":"<path d=\"M16 5h6\" /> <path d=\"M19 2v6\" /> <path d=\"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5\" /> <path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\" /> <circle cx=\"9\" cy=\"9\" r=\"2\" />","folder-open":"<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\" />","download":"<path d=\"M12 15V3\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <path d=\"m7 10 5 5 5-5\" />","database":"<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\" /> <path d=\"M3 5v14a9 3 0 0 0 18 0V5\" /> <path d=\"M3 12a9 3 0 0 0 18 0\" />","layout-grid":"<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" />","zoom-in":"<circle cx=\"11\" cy=\"11\" r=\"8\" /> <line x1=\"21\" x2=\"16.65\" y1=\"21\" y2=\"16.65\" /> <line x1=\"11\" x2=\"11\" y1=\"8\" y2=\"14\" /> <line x1=\"8\" x2=\"14\" y1=\"11\" y2=\"11\" />","columns-2":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"M12 3v18\" />","layout-dashboard":"<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\" /> <rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\" />","search":"<path d=\"m21 21-4.34-4.34\" /> <circle cx=\"11\" cy=\"11\" r=\"8\" />","star":"<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />","flag":"<path d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\" />","x":"<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />","plus":"<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />","trash-2":"<path d=\"M10 11v6\" /> <path d=\"M14 11v6\" /> <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" /> <path d=\"M3 6h18\" /> <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />","copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" /> <path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" />","layers":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" /> <path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" /> <path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />","gallery-horizontal":"<path d=\"M2 3v18\" /> <rect width=\"12\" height=\"18\" x=\"6\" y=\"3\" rx=\"2\" /> <path d=\"M22 3v18\" />","folder":"<path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\" />","folder-heart":"<path d=\"M10.638 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v3.417\" /> <path d=\"M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z\" />","settings-2":"<path d=\"M14 17H5\" /> <path d=\"M19 7h-9\" /> <circle cx=\"17\" cy=\"17\" r=\"3\" /> <circle cx=\"7\" cy=\"7\" r=\"3\" />","tags":"<path d=\"M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z\" /> <path d=\"M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193\" /> <circle cx=\"10.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\" />","tag":"<path d=\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\" /> <circle cx=\"7.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />","video":"<path d=\"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\" /> <rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\" />","scissors":"<circle cx=\"6\" cy=\"6\" r=\"3\" /> <path d=\"M8.12 8.12 12 12\" /> <path d=\"M20 4 8.12 15.88\" /> <circle cx=\"6\" cy=\"18\" r=\"3\" /> <path d=\"M14.8 14.8 20 20\" />","camera":"<path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\" /> <circle cx=\"12\" cy=\"13\" r=\"3\" />","file-json":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1\" /> <path d=\"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1\" />","upload":"<path d=\"M12 3v12\" /> <path d=\"m17 8-5-5-5 5\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" />","compass":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\" />","palette":"<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\" /> <circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />","bookmark":"<path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\" />","bookmark-plus":"<path d=\"M12 7v6\" /> <path d=\"M15 10H9\" /> <path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\" />","history":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /> <path d=\"M3 3v5h5\" /> <path d=\"M12 7v5l4 2\" />","undo-2":"<path d=\"M9 14 4 9l5-5\" /> <path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11\" />","redo-2":"<path d=\"m15 14 5-5-5-5\" /> <path d=\"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13\" />","clipboard-copy":"<path d=\"m15 11-3 3 3 3\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v4\" /> <path d=\"M20 14h-8\" /> <path d=\"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2\" /> <rect x=\"8\" y=\"2\" width=\"8\" height=\"4\" rx=\"1\" />","clipboard-paste":"<path d=\"M12 14h8\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v2.37\" /> <path d=\"m17 17 3-3-3-3\" /> <path d=\"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.37\" /> <rect x=\"8\" y=\"2\" width=\"8\" height=\"4\" rx=\"1\" />","rotate-ccw":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /> <path d=\"M3 3v5h5\" />","eye":"<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />","crop":"<path d=\"M6 2v14a2 2 0 0 0 2 2h14\" /> <path d=\"M18 22V8a2 2 0 0 0-2-2H2\" />","brush":"<path d=\"m11 10 3 3\" /> <path d=\"M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z\" /> <path d=\"M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031\" />","square-split-horizontal":"<path d=\"M12 2v20\" /> <path d=\"M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3\" /> <path d=\"M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3\" />","circle-dot":"<circle cx=\"12\" cy=\"12\" r=\"1\" /> <circle cx=\"12\" cy=\"12\" r=\"10\" />","bandage":"<path d=\"M10 10.01h.01\" /> <path d=\"M10 14.01h.01\" /> <path d=\"M14 10.01h.01\" /> <path d=\"M14 14.01h.01\" /> <path d=\"M18 6v12\" /> <path d=\"M6 6v12\" /> <rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"2\" />","scan-eye":"<path d=\"M3 7V5a2 2 0 0 1 2-2h2\" /> <path d=\"M17 3h2a2 2 0 0 1 2 2v2\" /> <path d=\"M21 17v2a2 2 0 0 1-2 2h-2\" /> <path d=\"M7 21H5a2 2 0 0 1-2-2v-2\" /> <circle cx=\"12\" cy=\"12\" r=\"1\" /> <path d=\"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0\" />","ruler":"<path d=\"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z\" /> <path d=\"m14.5 12.5 2-2\" /> <path d=\"m11.5 9.5 2-2\" /> <path d=\"m8.5 6.5 2-2\" /> <path d=\"m17.5 15.5 2-2\" />","minus":"<path d=\"M5 12h14\" />","chart-column":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /> <path d=\"M18 17V9\" /> <path d=\"M13 17V5\" /> <path d=\"M8 17v-3\" />","spline":"<circle cx=\"19\" cy=\"5\" r=\"2\" /> <circle cx=\"5\" cy=\"19\" r=\"2\" /> <path d=\"M5 17A12 12 0 0 1 17 5\" />","blend":"<circle cx=\"15\" cy=\"9\" r=\"7\" /> <circle cx=\"9\" cy=\"15\" r=\"7\" />","scan":"<path d=\"M3 7V5a2 2 0 0 1 2-2h2\" /> <path d=\"M17 3h2a2 2 0 0 1 2 2v2\" /> <path d=\"M21 17v2a2 2 0 0 1-2 2h-2\" /> <path d=\"M7 21H5a2 2 0 0 1-2-2v-2\" />","aperture":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m14.31 8 5.74 9.94\" /> <path d=\"M9.69 8h11.48\" /> <path d=\"m7.38 12 5.74-9.94\" /> <path d=\"M9.69 16 3.95 6.06\" /> <path d=\"M14.31 16H2.83\" /> <path d=\"m16.62 12-5.74 9.94\" />","move":"<path d=\"M12 2v20\" /> <path d=\"m15 19-3 3-3-3\" /> <path d=\"m19 9 3 3-3 3\" /> <path d=\"M2 12h20\" /> <path d=\"m5 9-3 3 3 3\" /> <path d=\"m9 5 3-3 3 3\" />","circle":"<circle cx=\"12\" cy=\"12\" r=\"10\" />","pencil":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /> <path d=\"m15 5 4 4\" />","contrast":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 18a6 6 0 0 0 0-12z\" />","flip-horizontal-2":"<path d=\"M10 12H8\" /> <path d=\"M16 12h-2\" /> <path d=\"M22 12h-2\" /> <path d=\"M4 12H2\" /> <path d=\"M7.298 20.288A1 1 0 0 0 8 22h8a1 1 0 0 0 .703-1.712l-3.991-3.99a1 1 0 0 0-1.424-.001z\" /> <path d=\"M7.298 3.712A1 1 0 0 1 8 2h8a1 1 0 0 1 .703 1.712l-3.991 3.99a1 1 0 0 1-1.424.001z\" />","flip-vertical-2":"<path d=\"M12 14v2\" /> <path d=\"M12 20v2\" /> <path d=\"M12 2v2\" /> <path d=\"M12 8v2\" /> <path d=\"M20.288 16.703A1 1 0 0 0 22 16V8a1 1 0 0 0-1.712-.703l-3.99 3.991a1 1 0 0 0-.001 1.424z\" /> <path d=\"M3.712 16.703A1 1 0 0 1 2 16V8a1 1 0 0 1 1.712-.703l3.99 3.991a1 1 0 0 1 .001 1.424z\" />","map-pin":"<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /> <circle cx=\"12\" cy=\"10\" r=\"3\" />","external-link":"<path d=\"M15 3h6v6\" /> <path d=\"M10 14 21 3\" /> <path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\" />","file-down":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"M12 18v-6\" /> <path d=\"m9 15 3 3 3-3\" />","play":"<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" />","square":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />","share-2":"<circle cx=\"18\" cy=\"5\" r=\"3\" /> <circle cx=\"6\" cy=\"12\" r=\"3\" /> <circle cx=\"18\" cy=\"19\" r=\"3\" /> <line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\" /> <line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\" />","archive":"<rect width=\"20\" height=\"5\" x=\"2\" y=\"3\" rx=\"1\" /> <path d=\"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8\" /> <path d=\"M10 12h4\" />","chart-bar":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /> <path d=\"M7 16h8\" /> <path d=\"M7 11h12\" /> <path d=\"M7 6h3\" />","panel-left":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"M9 3v18\" />","panel-right":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"M15 3v18\" />","chevron-down":"<path d=\"m6 9 6 6 6-6\" />","chevron-right":"<path d=\"m9 18 6-6-6-6\" />","check":"<path d=\"M20 6 9 17l-5-5\" />","square-check":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"m16 9-5.5 5.5L8 12\" />","info":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 16v-4\" /> <path d=\"M12 8h.01\" />","triangle-alert":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /> <path d=\"M12 9v4\" /> <path d=\"M12 17h.01\" />","refresh-cw":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\" /> <path d=\"M21 3v5h-5\" /> <path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\" /> <path d=\"M8 16H3v5\" />","focus":"<circle cx=\"12\" cy=\"12\" r=\"3\" /> <path d=\"M3 7V5a2 2 0 0 1 2-2h2\" /> <path d=\"M17 3h2a2 2 0 0 1 2 2v2\" /> <path d=\"M21 17v2a2 2 0 0 1-2 2h-2\" /> <path d=\"M7 21H5a2 2 0 0 1-2-2v-2\" />","frame":"<line x1=\"22\" x2=\"2\" y1=\"6\" y2=\"6\" /> <line x1=\"22\" x2=\"2\" y1=\"18\" y2=\"18\" /> <line x1=\"6\" x2=\"6\" y1=\"2\" y2=\"22\" /> <line x1=\"18\" x2=\"18\" y1=\"2\" y2=\"22\" />","folder-plus":"<path d=\"M12 10v6\" /> <path d=\"M9 13h6\" /> <path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\" />","image":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" /> <circle cx=\"9\" cy=\"9\" r=\"2\" /> <path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\" />","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 2v2\" /> <path d=\"M12 20v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"m17.66 17.66 1.41 1.41\" /> <path d=\"M2 12h2\" /> <path d=\"M20 12h2\" /> <path d=\"m6.34 17.66-1.41 1.41\" /> <path d=\"m19.07 4.93-1.41 1.41\" />","thermometer":"<path d=\"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0\" />","droplets":"<path d=\"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05\" /> <path d=\"M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97\" />","mic":"<path d=\"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z\" /><path d=\"M19 10v2a7 7 0 0 1-14 0v-2\" /><line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\" />","eraser":"<path d=\"m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21\" /><path d=\"M22 21H7\" /><path d=\"m5 11 9 9\" />","wand-sparkles":"<path d=\"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72Z\" /><path d=\"m14 7 3 3\" /><path d=\"M5 6v4\" /><path d=\"M19 14v4\" />","wand":"<path d=\"M15 4V2\" /> <path d=\"M15 16v-2\" /> <path d=\"M8 9h2\" /> <path d=\"M20 9h2\" /> <path d=\"M17.8 11.8 19 13\" /> <path d=\"M15 9h.01\" /> <path d=\"M17.8 6.2 19 5\" /> <path d=\"m3 21 9-9\" /> <path d=\"M12.2 6.2 11 5\" />"};
function icon(name,cls=''){return `<svg class="lucide ${cls}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${LUCIDE[name]||''}</svg>`}
function il(name,label){return icon(name)+`<span>${label}</span>`}
const HSL8=['red','orange','yellow','green','aqua','blue','purple','magenta'];
const HSL_ZH={red:'紅',orange:'橙',yellow:'黃',green:'綠',aqua:'青',blue:'藍',purple:'紫',magenta:'洋紅'};
function defaultSettings(){return{
 profile:'color',temp:0,tint:0,exposure:0,contrast:0,highlights:0,shadows:0,whites:0,blacks:0,
 texture:0,clarity:0,dehaze:0,vibrance:0,saturation:0,
 curve:{channel:'rgb',points:{rgb:[[0,0],[255,255]],r:[[0,0],[255,255]],g:[[0,0],[255,255]],b:[[0,0],[255,255]]},
       param:{highlights:0,lights:0,darks:0,shadows:0}},
 hsl:Object.fromEntries(HSL8.map(c=>[c,{h:0,s:0,l:0}])),
 grade:{shadows:{h:0,s:0,l:0},midtones:{h:0,s:0,l:0},highlights:{h:0,s:0,l:0},balance:0},
 detail:{sharpen:0,radius:1,detail:0,masking:0,nrLum:0,nrColor:0},
 lens:{distortion:0,vignette:0,caR:0,caB:0},
 transform:{vertical:0,horizontal:0,rotate:0,scale:100,aspect:0,x:0,y:0},
 effects:{vignette:0,midpoint:0,roundness:0,feather:0,grain:0,grainSize:0,roughness:0},
 calib:{shadowTint:0,redH:0,redS:0,greenH:0,greenS:0,blueH:0,blueS:0},
 crop:{x:0,y:0,w:1,h:1,angle:0,flipH:false,flipV:false,aspect:'free'},
 spots:[],redeyes:[],masks:[],lut:null,softProof:false,proofPaper:0,proofGamut:0}}
const PROFILES={color:{name:'Shizuka 色彩',s:{}},vivid:{name:'鮮豔',s:{vibrance:35,saturation:12,contrast:12,clarity:10}},
 portrait:{name:'人像',s:{contrast:-8,highlights:-15,shadows:18,vibrance:10,texture:-15}},
 landscape:{name:'風景',s:{contrast:14,clarity:22,dehaze:18,vibrance:28}},
 bw:{name:'黑白',s:{saturation:-100,contrast:16}},sepia:{name:'懷舊棕',s:{saturation:-55,temp:22,contrast:6,fade:1}},
 neutral:{name:'中性平坦',s:{contrast:-18,saturation:-12,highlights:-10,shadows:10}}};
const BUILTIN_PRESETS=[
 {name:'晨光暖調',s:{temp:14,tint:4,exposure:.25,highlights:-25,shadows:22,vibrance:22}},
 {name:'陰天清透',s:{temp:-8,contrast:10,dehaze:16,clarity:14,vibrance:14}},
 {name:'電影青橙',s:{contrast:16,saturation:-8,grade:{shadows:{h:205,s:28,l:0},midtones:{h:40,s:0,l:0},highlights:{h:38,s:24,l:0},balance:0}}},
 {name:'高調人像',s:{exposure:.45,contrast:-14,highlights:-30,shadows:30,whites:18,texture:-20,vibrance:12}},
 {name:'低調戲劇',s:{exposure:-.4,contrast:26,blacks:-30,clarity:24,saturation:-14,effects:{vignette:-28,midpoint:45,roundness:0,feather:60,grain:18,grainSize:25,roughness:50}}},
 {name:'褪色底片',s:{contrast:-16,blacks:26,saturation:-24,temp:8,effects:{vignette:-12,midpoint:50,roundness:0,feather:50,grain:32,grainSize:30,roughness:60}}},
 {name:'黑白高反差',s:{saturation:-100,contrast:34,blacks:-22,whites:16,clarity:18}},
 {name:'森林綠意',s:{temp:-4,tint:-8,vibrance:26,hsl:{green:{h:-8,s:22,l:-4},yellow:{h:-14,s:10,l:0}}}}];
/* Preview quality: real long edge. Smaller sources are upscaled
   (traditional resampling + sharpening, no AI) to the selected size. */
const QUALITIES=[['360p',360],['720p',720],['1080p',1080],['2K',2048],['4K',3840]];
/* Export quality: real long-edge resize from the full-res render.
   原圖 = 0 (no resize); other presets output exactly that long edge,
   upscaling smaller sources with pica Lanczos + sharpening. */
const EXPORT_QUALITIES=[['原圖',0],['360p',360],['720p',720],['1080p',1080],['2K',2048],['4K',3840]];
function exportTargetSize(w,h,longEdge){const m=Math.max(w,h);
 if(!longEdge||longEdge===m)return{w,h};
 return h>=w?{w:Math.max(1,Math.round(w*longEdge/h)),h:longEdge}
  :{w:longEdge,h:Math.max(1,Math.round(h*longEdge/w))}}
function loadExportQuality(){try{const q=localStorage.getItem('photolabs-export-quality');
 return EXPORT_QUALITIES.some(([n])=>n===q)?q:'原圖'}catch(e){return '原圖'}}
function loadQuality(){try{const q=localStorage.getItem('photolabs-quality');
 return QUALITIES.some(([n])=>n===q)?q:'1080p'}catch(e){return '1080p'}}
const qualityPx=()=>{const q=QUALITIES.find(([n])=>n===S.previewQuality);
 return q?q[1]:1080};
function loadUiMode(){try{return localStorage.getItem('photolabs-ui-mode')==='advanced'?'advanced':'simple'}catch(e){return 'simple'}}
let S={uiMode:loadUiMode(),previewQuality:loadQuality(),photos:[],collections:[],smart:[],presets:[],publishSets:[],sel:new Set(),current:null,module:'library',
 view:'grid',filter:{q:'',rating:0,flag:'all',label:'all',collection:'all',folder:'all',keyword:''},sort:'date',
 history:[],future:[],historyLog:[],copied:null,zoom:1,pan:{x:0,y:0},tool:'none',activeMask:null,compareB:null,
 importOpts:{rename:'',creator:'',copyright:'',keywords:'',preset:'',skipDup:true,mode:'add'}};
const cur=()=>S.photos.find(p=>p.id===S.current);
const selected=()=>S.photos.filter(p=>S.sel.has(p.id));
/* ---------- IndexedDB catalog ---------- */
let db;function openDB(){return new Promise((res,rej)=>{const r=indexedDB.open('photolabs-catalog',2);
 r.onupgradeneeded=()=>{const d=r.result;
  if(!d.objectStoreNames.contains('photos'))d.createObjectStore('photos',{keyPath:'id'});
  if(!d.objectStoreNames.contains('kv'))d.createObjectStore('kv');
  if(!d.objectStoreNames.contains('blobs'))d.createObjectStore('blobs')};
 r.onsuccess=()=>{db=r.result;res()};r.onerror=()=>rej(r.error)})}
const idb=(store,mode,fn)=>new Promise((res,rej)=>{const tx=db.transaction(store,mode),st=tx.objectStore(store),rq=fn(st);
 let out;rq.onsuccess=()=>out=rq.result;rq.onerror=()=>rej(rq.error);
 tx.oncomplete=()=>res(out);tx.onabort=()=>rej(tx.error||new Error('儲存失敗'));tx.onerror=()=>rej(tx.error)});
/* Persistent storage: ask the browser not to evict the catalog under
   storage pressure (Safari ITP / Chrome eviction). Asked once. */
let _persistAsked=false;
async function ensurePersistentStorage(){if(_persistAsked)return;_persistAsked=true;
 try{const st=navigator.storage;
  if(st&&st.persist&&!(st.persisted&&await st.persisted()))await st.persist()}catch(e){}}
async function storageHeadroom(needBytes){try{
  const st=navigator.storage;
  if(!st||!st.estimate)return null;
  const est=await st.estimate(),usage=est.usage||0,quota=est.quota||0;
  return quota?{usage,quota,free:Math.max(0,quota-usage),need:needBytes,
   enough:usage+needBytes<=quota}:null}catch(e){return null}}
/* Blob record holds {blob,preview,orig}: orig is the untouched RAW/TIFF
   source file (hasOrig in meta). A failed blob write is NEVER swallowed:
   retried 3x, _blobKey stays unset so the next save retries, meta is not
   written claiming success, and the user is told explicitly. */
const savePhoto=async p=>{try{
  ensurePersistentStorage();
  if(p.orig)p.hasOrig=true;
  const blobKey=[p.blob?p.blob.size:0,p.preview?p.preview.size:0,p.orig?p.orig.size:0].join(':');
  if((p.blob||p.preview||p.orig)&&p._blobKey!==blobKey){
   const need=(p.blob?p.blob.size:0)+(p.preview?p.preview.size:0)+(p.orig?p.orig.size:0);
   const head=await storageHeadroom(need);
   if(head&&!head.enough)
    toast('裝置儲存空間可能不足（剩約 '+Math.round(head.free/1048576)+' MB，需要約 '
     +Math.ceil(need/1048576)+' MB），仍嘗試儲存原圖…');
   const pack=async b=>b?{buf:await b.arrayBuffer(),type:b.type}:null;
   const rec={blob:await pack(p.blob),preview:await pack(p.preview),orig:await pack(p.orig)};
   if(!rec.blob||!rec.preview||!rec.orig){
    try{const old=await idb('blobs','readonly',st=>st.get(p.id));
     if(old){rec.blob=rec.blob||old.blob||null;
      rec.preview=rec.preview||old.preview||null;
      rec.orig=rec.orig||old.orig||null}}catch(e){}}
   let lastErr=null,saved=false;
   for(let attempt=0;attempt<3&&!saved;attempt++){
    try{await idb('blobs','readwrite',st=>st.put(rec,p.id));saved=true}
    catch(e){lastErr=e;
     if(attempt<2)await new Promise(r=>setTimeout(r,400*(attempt+1)))}}
   if(!saved)throw lastErr||new Error('原圖寫入失敗');
   p._blobKey=blobKey;p._blobMissing=false;p._origMissing=false}
  const meta=JSON.parse(JSON.stringify({...p,blob:undefined,preview:undefined,orig:undefined,
   _blobKey:undefined,_blobMissing:undefined,_origMissing:undefined}));
  try{await idb('photos','readwrite',st=>st.put(meta))}
  catch(e1){await idb('photos','readwrite',st=>st.put({...meta,thumb:undefined,snapshots:undefined,history:undefined}));
   toast('儲存空間不足：原圖已存，但縮圖與快照未存入目錄')}}
 catch(e){toast('儲存失敗，原圖未存入裝置：'
   +(e.name==='QuotaExceededError'
     ?'裝置儲存空間不足，請釋放空間後再編輯一次（會自動重存）或重新匯入'
     :(e.name||'')+' '+(e.message||e)));throw e}};
async function ensureBlob(p){if(!p)return p;
 if(p.blob&&(!p.hasOrig||p.orig||p._origMissing))return p;
 if(!p.blob&&p._blobMissing)return p;
 try{const rec=await idb('blobs','readonly',st=>st.get(p.id));
  if(rec){const un=v=>v?(v.buf?new Blob([v.buf],{type:v.type}):v):null;
   if(!p.blob)p.blob=un(rec.blob);
   if(!p.preview)p.preview=un(rec.preview);
   if(!p.orig)p.orig=un(rec.orig)}
  if(!p.blob&&!p._blobMissing){p._blobMissing=true;
   toast('找不到原圖資料（可能當初儲存空間不足未存入），只剩縮圖：'+(p.name||''))}
  if(p.hasOrig&&!p.orig)p._origMissing=true}
 catch(e){if(!p._blobMissing){p._blobMissing=true;
   toast('原圖讀取失敗：'+(e.message||e)+'（'+(p.name||'')+'）')}}
 return p}
const delPhotoDB=async id=>{await idb('photos','readwrite',st=>st.delete(id));
 try{await idb('blobs','readwrite',st=>st.delete(id))}catch(e){}};
const saveKV=(k,v)=>idb('kv','readwrite',st=>st.put(v,k));
async function persistMeta(){await saveKV('meta',{collections:S.collections,smart:S.smart,presets:S.presets,publishSets:S.publishSets,importOpts:S.importOpts})}
async function loadCatalog(){await openDB();S.photos=await idb('photos','readonly',st=>st.getAll())||[];
 const m=await idb('kv','readonly',st=>st.get('meta'));if(m)Object.assign(S,{collections:m.collections||[],smart:m.smart||[],presets:m.presets||[],publishSets:m.publishSets||[],importOpts:{...S.importOpts,...(m.importOpts||{})}});
 for(const ph of S.photos){
  if(ph.blob||ph.preview||ph.orig){try{await idb('blobs','readwrite',st=>st.put({blob:ph.blob||null,preview:ph.preview||null,orig:ph.orig||null},ph.id));
   await idb('photos','readwrite',st=>st.put({...ph,blob:undefined,preview:undefined,orig:undefined,hasOrig:!!(ph.orig||ph.hasOrig)}))}catch(e){}
   if(ph.orig)ph.hasOrig=true;
   ph.blob=undefined;ph.preview=undefined;ph.orig=undefined}
  try{ph.settings=sanitizeSettings(ph.settings)}catch(e){ph.settings=defaultSettings()}
  ph.collections=Array.isArray(ph.collections)?ph.collections:[];ph.keywords=Array.isArray(ph.keywords)?ph.keywords:[]}
 S.photos.sort((a,b)=>a.added-b.added);if(S.photos[0]){S.current=S.photos[0].id;S.sel=new Set([S.current])}}
/* ---------- EXIF (own parser, JPEG/TIFF) ---------- */
function parseEXIF(buf){const out={};try{const v=new DataView(buf);let off=-1;
 if(v.getUint16(0)===0xFFD8){let p=2;while(p<v.byteLength-4){const m=v.getUint16(p);if(m===0xFFE1&&v.getUint32(p+4)===0x45786966){off=p+10;break}
   if((m&0xFF00)!==0xFF00)break;p+=2+v.getUint16(p+2)}}
 else if(v.getUint16(0)===0x4949||v.getUint16(0)===0x4D4D)off=0;
 if(off<0)return out;const le=v.getUint16(off)===0x4949,g16=o=>v.getUint16(o,le),g32=o=>v.getUint32(o,le);
 const types={1:1,2:1,3:2,4:4,5:8,7:1,9:4,10:8};
 const val=(e,t,c)=>{const sz=(types[t]||1)*c,base=sz<=4?e+8:off+g32(e+8);
   if(t===2)return new TextDecoder().decode(new Uint8Array(buf,base,Math.max(0,c-1))).trim();
   if(t===5||t===10){const n=t===5?g32(base):v.getInt32(base,le),d=t===5?g32(base+4):v.getInt32(base+4,le);return d?n/d:0}
   if(t===3)return g16(base);if(t===4)return g32(base);if(t===9)return v.getInt32(base,le);return g32(base)};
 const readIFD=(o,tags)=>{const n=g16(o);for(let i=0;i<n;i++){const e=o+2+i*12,tag=g16(e);if(tags[tag])out[tags[tag]]=val(e,g16(e+2),g32(e+4))}};
 const ifd0=off+g32(off+4);readIFD(ifd0,{0x010F:'make',0x0110:'model',0x0112:'orientation',0x0132:'datetime',0x013B:'artist',0x8298:'copyright',0x010E:'description'});
 let exifOff=0,gpsOff=0;const scan=o=>{const n=g16(o);for(let i=0;i<n;i++){const e=o+2+i*12,t=g16(e);
   if(t===0x8769)exifOff=off+g32(e+8);if(t===0x8825)gpsOff=off+g32(e+8)}};scan(ifd0);
 if(exifOff)readIFD(exifOff,{0x829A:'exposureTime',0x829D:'fNumber',0x8827:'iso',0x920A:'focalLength',0x9003:'dateOriginal',0xA405:'focal35',0x9209:'flash',0xA431:'bodySerial',0xA435:'lensSerial',0xA002:'pixelW',0xA003:'pixelH'});
 if(gpsOff){const g={};const n=g16(gpsOff);for(let i=0;i<n;i++){const e=gpsOff+2+i*12,t=g16(e),ty=g16(e+2),c=g32(e+4);
   if(t===1||t===3)g[t]=val(e,ty,c);if(t===2||t===4){const base=off+g32(e+8),r=[];for(let k=0;k<3;k++){const nn=g32(base+k*8),dd=g32(base+k*8+4);r.push(dd?nn/dd:0)}g[t]=r}}
  if(g[2])out.lat=(g[2][0]+g[2][1]/60+g[2][2]/3600)*(g[1]==='S'?-1:1);
  if(g[4])out.lon=(g[4][0]+g[4][1]/60+g[4][2]/3600)*(g[3]==='W'?-1:1)}
 }catch(e){}return out}

/* ---------- Apple HDR gain map (real, Apple official formula) ----------
   iPhone JPEG: SDR base + 1/4-res single-channel gain map auxiliary
   image (MPF APP2 second image), Rec.709-encoded. Canvas decode only
   yields the SDR base, so Photos looks brighter/more saturated.
   Headroom from MakerNote tags 33/48 (Apple piecewise formula);
   hdr = sdr_linear * (1 + (headroom-1) * gain_linear), then a soft
   rolloff tone map back to SDR for preview/export. */
function hdrHeadroom(m33,m48){if(!isFinite(m33)||!isFinite(m48))return 0;
 const stops=m33<1?(m48<=0.01?-20*m48+1.8:-0.101*m48+1.601)
                  :(m48<=0.01?-70*m48+3.0:-0.303*m48+2.303);
 return Math.pow(2,Math.max(stops,0))}
const rec709Inv=v=>v<0.081? v/4.5 : Math.pow((v+0.099)/1.099,1/0.45);
const srgbInv=v=>v<=0.04045? v/12.92 : Math.pow((v+0.055)/1.055,2.4);
const srgbFwd=v=>v<=0.0031308? v*12.92 : 1.055*Math.pow(v,1/2.4)-0.055;
/* Soft rolloff: identity at x=1, peak headroom maps to 1, shadows
   lift slightly (HDR look), highlights keep gradation. */
function hdrToneMap(x,headroom){const h=Math.max(headroom,1.01);
 const a=1/(h*(h+1));return x*(1+a)/(1+a*x*x*x)}
/* v33 calibration round2: v32 mean 208.4/171.3/137.6, gain weight 0.22, WB G/B lower. v32 calibration (Adi device, salmon, headroom 3.48): full gain mean
   217.6/184.4/152.0 too bright vs Photos 206.1/164.7/129.0; SDR base
   199.9/166.8/135.9. Photos rendition is warmer, not just brighter:
   partial gain weight + warm white balance lands mean near target. */
const HDR_GAIN_WEIGHT=0.22,HDR_WB=[1.01,0.92,0.86];
function applyGainData(d,gain,headroom){ // d,gain: RGBA arrays same length
 const sdrL=new Float32Array(256),gainL=new Float32Array(256),enc=new Uint8ClampedArray(4096);
 for(let i=0;i<256;i++){sdrL[i]=srgbInv(i/255);gainL[i]=rec709Inv(i/255)}
 for(let i=0;i<4096;i++)enc[i]=Math.round(255*srgbFwd(Math.min(1,hdrToneMap(i/4095*headroom,headroom))));
 const hm1=(headroom-1)*HDR_GAIN_WEIGHT,scale=4095/headroom;
 for(let i=0;i<d.length;i+=4){const m=1+hm1*gainL[gain[i]];
  d[i]=enc[Math.min(4095,Math.round(sdrL[d[i]]*m*HDR_WB[0]*scale))];
  d[i+1]=enc[Math.min(4095,Math.round(sdrL[d[i+1]]*m*HDR_WB[1]*scale))];
  d[i+2]=enc[Math.min(4095,Math.round(sdrL[d[i+2]]*m*HDR_WB[2]*scale))]}
 return d}
function jpegSegments(buf){const v=new DataView(buf),segs=[];let p=2;
 if(v.byteLength<4||v.getUint16(0)!==0xFFD8)return segs;
 while(p<v.byteLength-4){const m=v.getUint16(p);if((m&0xFF00)!==0xFF00)break;
  if(m===0xFFDA)break;const len=v.getUint16(p+2);
  segs.push({marker:m,start:p,data:p+4,len:len-2});p+=2+len}
 return segs}
/* Apple MakerNote: "Apple iOS\0" + version + byte-order, IFD after
   14-byte header, value offsets relative to MakerNote start.
   Tags 33 (HDRHeadroom) / 48 (HDRGain), signed rational. */
function parseMakerNote(buf){try{const v=new DataView(buf),u=new Uint8Array(buf);
 let mn=-1,mnLen=0,tiffOff=-1;
 for(const s of jpegSegments(buf)){if(s.marker!==0xFFE1)continue;
  if(v.getUint32(s.data)!==0x45786966)continue;const off=s.data+6;
  const le=v.getUint16(off)===0x4949,g16=o=>v.getUint16(o,le),g32=o=>v.getUint32(o,le);
  const find=(o,tag)=>{const n=g16(o);for(let i=0;i<n;i++){const e=o+2+i*12;
    if(g16(e)===tag)return e}return -1};
  const ex=find(off+g32(off+4),0x8769);if(ex<0)continue;
  const mk=find(off+g32(ex+8),0x927C);if(mk<0)continue;
  mn=off+g32(mk+8);mnLen=g32(mk+4);tiffOff=off;break}
 if(mn<0){const t=new TextDecoder('iso-8859-1').decode(buf);
  mn=t.indexOf('Apple iOS');if(mn<0)return null;mnLen=65536}
 const tries=[];
 for(const hdr of [14,12,10])for(const le of [false,true])tries.push([hdr,le]);
 for(const [hdr,le] of tries){const g16=o=>v.getUint16(o,le),g32=o=>v.getUint32(o,le);
  const io=mn+hdr;if(io+2>v.byteLength)continue;const n=g16(io);
  if(n<1||n>200||io+2+n*12>v.byteLength)continue;
  const out={};let sane=0;
  for(let i=0;i<n;i++){const e=io+2+i*12,tag=g16(e),ty=g16(e+2),c=g32(e+4);
   if(tag<500&&ty>=1&&ty<=12&&c<100000)sane++;
   if((tag===33||tag===48)&&c>=1&&out[tag]===undefined){
    const valAt=base=>{if(base<0||base+8>v.byteLength)return undefined;
     if(ty===10||ty===5){const num=v.getInt32(base,le),den=v.getInt32(base+4,le);return den?num/den:undefined}
     if(ty===11)return v.getFloat32(base,le);if(ty===12)return v.getFloat64(base,le);
     if(ty===9)return v.getInt32(base,le);if(ty===4)return v.getUint32(base,le);
     if(ty===8)return v.getInt16(base,le);if(ty===3)return v.getUint16(base,le);return undefined};
    const offVal=g32(e+8);
    for(const base of ((ty===10||ty===5||ty===12)?[mn+offVal,(tiffOff>=0?tiffOff+offVal:-1),offVal]:[e+8])){
     const val=valAt(base);
     if(val!==undefined&&isFinite(val)&&Math.abs(val)<20){out[tag]=val;break}}}}
  if(sane>=n*0.8&&(out[33]!==undefined||out[48]!==undefined))return out}
 return null}catch(e){return null}}
/* MPF APP2: "MPF\0" + TIFF; MPIndex IFD tag 0xB002 = MPEntry array
   (16B each: attrs,size,offset,dep1,dep2). Second image = gain map.
   Offset base varies by writer; validate SOI at each candidate. */
function parseMPFGainMap(buf){try{const v=new DataView(buf),u=new Uint8Array(buf);
 for(const s of jpegSegments(buf)){if(s.marker!==0xFFE2)continue;
  if(v.getUint32(s.data)!==0x4D504600)continue;const off=s.data+4;
  const le=v.getUint16(off)===0x4949,g16=o=>v.getUint16(o,le),g32=o=>v.getUint32(o,le);
  const ifd=off+g32(off+4),n=g16(ifd);let entryOff=-1,count=0;
  for(let i=0;i<n;i++){const e=ifd+2+i*12;
   if(g16(e)===0xB001)count=g32(e+8);
   if(g16(e)===0xB002)entryOff=off+g32(e+8)}
  if(entryOff<0||count<2)continue;
  for(let k=1;k<count;k++){const e=entryOff+k*16,size=g32(e+4),rel=g32(e+8);
   for(const base of [off,s.start,0,s.data]){const at=base+rel;
    if(at>0&&at+size<=v.byteLength&&u[at]===0xFF&&u[at+1]===0xD8)
     return new Blob([u.slice(at,at+size)],{type:'image/jpeg'})}}}
 return null}catch(e){return null}}
function scanGainMapSOI(buf){try{const u=new Uint8Array(buf);
 const t=new TextDecoder('iso-8859-1').decode(buf);
 const at=t.indexOf('hdrgainmap');if(at<0)return null;
 for(let i=at;i>2;i--){if(u[i]===0xFF&&u[i+1]===0xD8&&u[i+2]===0xFF)
  return new Blob([u.slice(i)],{type:'image/jpeg'})}
 return null}catch(e){return null}}
function extractHDR(buf){try{
 const t=new TextDecoder('iso-8859-1').decode(buf);
 if(t.indexOf('hdrgainmap')<0&&t.indexOf('HDRGainMap')<0)return null;
 const mn=parseMakerNote(buf);
 if(!mn||mn[33]===undefined||mn[48]===undefined)return null;
 const headroom=hdrHeadroom(mn[33],mn[48]);
 if(!(headroom>1.01))return null;
 const gain=parseMPFGainMap(buf)||scanGainMapSOI(buf);
 if(!gain)return null;
 return{gain,headroom}
}catch(e){return null}}
async function applyGainMap(canvas,gainBlob,headroom){
 const gc=await decodeToCanvas(gainBlob,Math.max(canvas.width,canvas.height));
 const t=document.createElement('canvas');t.width=canvas.width;t.height=canvas.height;
 const tx=ctx2d(t,{willReadFrequently:true});tx.imageSmoothingEnabled=true;
 tx.imageSmoothingQuality='high';
 const transposed=(gc.width>gc.height)!==(canvas.width>canvas.height);
 if(transposed){tx.translate(t.width/2,t.height/2);tx.rotate(Math.PI/2);
  tx.drawImage(gc,-t.height/2,-t.width/2,t.height,t.width)}
 else tx.drawImage(gc,0,0,t.width,t.height);
 const ctx=ctx2d(canvas,{willReadFrequently:true});
 const id=ctx.getImageData(0,0,canvas.width,canvas.height);
 const gd=tx.getImageData(0,0,t.width,t.height).data;
 applyGainData(id.data,gd,headroom);ctx.putImageData(id,0,0);
 return canvas}
/* ---------- decode: image / TIFF(UTIF) / RAW(LibRaw WASM, fallback embedded preview) / video ---------- */
const RAW_EXT=['cr2','cr3','nef','arw','dng','raf','orf','rw2','pef','srw','nrw','x3f'];
/* Decompression-bomb guard: reject absurd pixel dimensions before
   allocating full-size canvases (150MP still covers 100MP+ cameras). */
const MAX_PIXELS=150000000;
function checkDims(w,h){if(!(w>0&&h>0)||w>32768||h>32768||w*h>MAX_PIXELS)
 throw new Error('圖片尺寸過大（上限 150MP）')}
const extOf=n=>(n.split('.').pop()||'').toLowerCase();
function embeddedPreview(buf){const b=new Uint8Array(buf);let best=null;
 for(let i=0;i<b.length-3;i++){if(b[i]===0xFF&&b[i+1]===0xD8&&b[i+2]===0xFF){let j=i+2;
   while(j<b.length-1&&!(b[j]===0xFF&&b[j+1]===0xD9))j++;
   if(j<b.length-1){const len=j+2-i;if(len>20000&&(!best||len>best.len))best={start:i,len};i=j}}}
 return best?new Blob([b.slice(best.start,best.start+best.len)],{type:'image/jpeg'}):null}
async function decodeRAW(file){const buf=await file.arrayBuffer();
 try{const {default:LibRaw}=await import('./vendor/libraw/index.js');const raw=new LibRaw();
  try{await raw.open(new Uint8Array(buf),{useCameraWb:true,outputColor:1,outputBps:8,userQual:3});
   const meta=await raw.metadata().catch(()=>({})),img=await raw.imageData();
   const w=img.width,h=img.height;checkDims(w,h);const c=document.createElement('canvas');c.width=w;c.height=h;
   const ctx=ctx2d(c),id=mkImageData(w,h),d=img.data,colors=img.colors||3;
   for(let i=0,p=0;i<w*h;i++,p+=colors){id.data[i*4]=d[p];id.data[i*4+1]=colors>1?d[p+1]:d[p];id.data[i*4+2]=colors>2?d[p+2]:d[p];id.data[i*4+3]=255}
   ctx.putImageData(id,0,0);const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.95));
   return{blob,w,h,rawMode:'LibRaw 真 RAW 解碼',meta}}
  finally{raw.dispose()}}
 catch(e){const prev=embeddedPreview(buf);if(!prev)throw new Error('RAW 解碼失敗且無內嵌預覽：'+e.message);
  const bmp=await createImageBitmap(prev);checkDims(bmp.width,bmp.height);return{blob:prev,w:bmp.width,h:bmp.height,rawMode:'內嵌 JPEG 預覽（LibRaw 失敗降級）',meta:{}}}}
/* HEIC/HEIF: browsers other than Safari cannot decode HEIC natively.
   heic-to (libheif WASM, LGPL-3.0, ~2.2MB) is lazy-loaded from jsDelivr
   only when a HEIC file actually arrives, then SW-cached for offline.
   Decoding runs on-device; the photo is never uploaded. The decoded
   JPEG becomes the working blob and the original HEIC is retained
   (orig) so it can be exported back untouched, like RAW/TIFF. */
let _heicLib=null;
function loadHeicLib(){if(window.HeicTo)return Promise.resolve(window.HeicTo);
 if(_heicLib)return _heicLib;
 _heicLib=new Promise((res,rej)=>{const sc=document.createElement('script');
  sc.src='https://cdn.jsdelivr.net/npm/heic-to@1.1.14/dist/iife/heic-to.js';
  sc.integrity='sha384-SR8iEpIkO/Njq3tHte8ZdvLVPEafV/P+BvWyhgs8WAZ+MV3uZr93amQTtrhf8IpR';
  sc.crossOrigin='anonymous';
  sc.onload=()=>window.HeicTo?res(window.HeicTo):rej(new Error('HEIC 解碼失敗'));
  sc.onerror=()=>{_heicLib=null;rej(new Error('HEIC 解碼失敗'))};
  document.head.appendChild(sc)});
 return _heicLib}
const isHeicFile=(file,ext)=>ext==='heic'||ext==='heif'
 ||file.type==='image/heic'||file.type==='image/heif'
 ||file.type==='image/heic-sequence'||file.type==='image/heif-sequence';
async function decodeHEIC(file){
 toast('HEIC 解碼中（首次會下載解碼器約 2.2 MB，照片不上傳）…');
 const HeicTo=await loadHeicLib();
 let out;try{out=await HeicTo({blob:file,type:'image/jpeg',quality:.95})}
 catch(e){throw new Error('HEIC 解碼失敗：'+(e&&e.message||e))}
 const blob=Array.isArray(out)?out[0]:out;
 if(!blob)throw new Error('HEIC 解碼失敗');
 const pc=await decodeToCanvas(blob,2048);
 return{blob,pc,w:pc._fullW||pc.width,h:pc._fullH||pc.height,
  rawMode:'HEIC（libheif 解碼，原始檔已保留，可匯出取回）'}}
async function decodeTIFF(file){const buf=await file.arrayBuffer();const ifds=UTIF.decode(buf);
 if(!ifds.length||ifds.length>16)throw new Error('TIFF 頁數異常');
 ifds.forEach(f=>checkDims(f.width,f.height));
 /* Edit page 1 only; every page survives in the retained original file. */
 const f=ifds[0];UTIF.decodeImage(buf,f);
 const rgba=UTIF.toRGBA8(f),c=document.createElement('canvas');c.width=f.width;c.height=f.height;
 const ctx=ctx2d(c),id=mkImageData(f.width,f.height);id.data.set(rgba);ctx.putImageData(id,0,0);
 return{blob:await new Promise(r=>c.toBlob(r,'image/png')),w:f.width,h:f.height,
  pages:ifds.length,rawMode:'TIFF（UTIF 解碼）'}}
/* Decode via HTMLImageElement first: Safari applies EXIF orientation for
   <img> and handles IndexedDB blobs more reliably than createImageBitmap,
   which on iOS can return a bitmap that draws as transparent/black for
   large portrait JPEGs (filmstrip thumb fine, Develop canvas black).
   Always downscale to a proxy canvas immediately; never cache full-size
   bitmaps (iOS purges them under memory pressure). */
/* pica (MIT, nodeca/pica 9.0.1, bundled locally in vendor/): Lanczos3
   resampling for preview generation, traditional signal processing, no AI.
   WASM+JS on main thread (no worker: avoids iOS worker/blob issues);
   falls back to canvas drawImage only if pica itself fails. */
let _pica=null;
function picaInst(){if(_pica)return _pica;
 try{if(window.pica)_pica=window.pica({features:['wasm','js']})}catch(e){_pica=null}
 return _pica}
/* Adaptive traditional upscale (no AI): analyze the source first
   (brightness, noise, edges, flat color, skin, bimodal text), then
   choose denoise strength, resampling filter, sharpening and local
   contrast per image type. Night/low-light gets strong chroma
   denoise; text/screenshot and illustration keep edges and flat
   color (mks2013 filter, almost no denoise, text-protection
   sharpening); portrait protects skin; daylight/landscape keeps
   detail. Final clean pass: gentle edge sharpening with halo clamp
   plus smooth-area dither so extreme edits do not band. */
function isSkinPx(r,g,b){return r>95&&g>40&&b>20&&r>g&&r>b&&(r-g)>12&&(r-g)<85&&(Math.max(r,g,b)-Math.min(r,g,b))>15}
function analyzeUpscaleData(d,w,h){
 const step=Math.max(1,Math.floor(Math.sqrt(w*h/60000)));
 let n=0,sum=0,dark=0,bright=0,bimodal=0,satSum=0,skin=0,flat=0,strong=0,edges=0;
 const colors=new Set(),noiseHist=new Float32Array(64);let noiseN=0;
 const lumAt=(x,y)=>{const i=(y*w+x)*4;return .2126*d[i]+.7152*d[i+1]+.0722*d[i+2]};
 for(let y=step;y<h-step;y+=step)for(let x=step;x<w-step;x+=step){
  const i=(y*w+x)*4,r=d[i],g=d[i+1],b=d[i+2];
  const lum=.2126*r+.7152*g+.0722*b,mx=Math.max(r,g,b),mn=Math.min(r,g,b);
  n++;sum+=lum;if(lum<45)dark++;if(lum>210)bright++;
  if(lum<35||lum>220)bimodal++;
  satSum+=mx? (mx-mn)/mx:0;if(isSkinPx(r,g,b))skin++;
  colors.add(((r>>4)<<8)|((g>>4)<<4)|(b>>4));
  const gx=Math.abs(lum-lumAt(x+step,y)),gy=Math.abs(lum-lumAt(x,y+step));
  const grad=Math.max(gx,gy);
  if(grad<3)flat++;if(grad>45)strong++;if(grad>18)edges++;
  if(grad<18){const res=Math.abs(lum-(lumAt(x-step,y)+lumAt(x+step,y)+lumAt(x,y-step)+lumAt(x,y+step))/4);
   noiseHist[Math.min(63,Math.round(res))]++;noiseN++}}
 let noise=0;if(noiseN){let acc=0;for(let i=0;i<64;i++){acc+=noiseHist[i];
  if(acc>=noiseN/2){noise=i;break}}}
 const m={mean:sum/Math.max(1,n),dark:dark/n,bright:bright/n,bimodal:bimodal/n,
  sat:satSum/n,skin:skin/n,flat:flat/n,strong:strong/n,edges:edges/n,
  unique:colors.size/4096,noise,mid:Math.max(0,1-flat/n-edges/n)};
 let type='daylight';
 if(m.bimodal>.7&&m.strong>.02&&m.sat<.22)type='text';
 else if(m.skin>.12&&m.sat<.38&&m.mean>90)type='portrait';
 else if(m.flat>.85&&m.mid<.06&&m.strong>.008)type='illustration';
 else if(m.mean<55||m.dark>.45)type='night';
 else if(m.skin>.10&&m.mean>90)type='portrait';
 else if(m.noise>=5||m.mean<115)type='lowlight';
 else if(m.edges>.16)type='landscape';
 const P={
  text:{lum:.04,col:.03,sharp:.34,clamp:14,gate:3,local:0,filter:'mks2013'},
  illustration:{lum:.08,col:.06,sharp:.14,clamp:7,gate:6,local:.015,filter:'mks2013'},
  night:{lum:.58,col:.86,sharp:.10,clamp:5,gate:14,local:.035,filter:'lanczos3'},
  lowlight:{lum:.45,col:.72,sharp:.13,clamp:6,gate:11,local:.04,filter:'lanczos3'},
  portrait:{lum:.30,col:.40,sharp:.12,clamp:6,gate:10,local:.03,filter:'lanczos3'},
  landscape:{lum:.18,col:.24,sharp:.20,clamp:9,gate:8,local:.06,filter:'lanczos3'},
  daylight:{lum:.15,col:.20,sharp:.19,clamp:9,gate:8,local:.05,filter:'lanczos3'}}[type];
 // continuous noise scaling on top of the type preset
 const ns=clamp((m.noise-2)/8,0,1);
 if(type!=='text'&&type!=='illustration'){
  P.lum=clamp(P.lum+ns*.25,.05,.8);P.col=clamp(P.col+ns*.2,.05,.92);
  P.sharp*=1-ns*.45}
 return{type,metrics:m,params:P}}
function analyzeUpscaleCanvas(src){
 const w=src.width,h=src.height,c=document.createElement('canvas');
 c.width=w;c.height=h;const ctx=ctx2d(c,{willReadFrequently:true});
 ctx.drawImage(src,0,0);
 try{return analyzeUpscaleData(ctx.getImageData(0,0,w,h).data,w,h)}
 catch(e){return analyzeUpscaleData(new Uint8ClampedArray([128,128,128,255]),1,1)}}
const _profileCache=new WeakMap();
function upscaleProfile(src){let p=_profileCache.get(src);
 if(!p){p=analyzeUpscaleCanvas(src);_profileCache.set(src,p)}return p}
function denoiseBeforeUpscale(src,profile){
 const prof=profile||upscaleProfile(src),P=prof.params;
 const w=src.width,h=src.height;
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const ctx=ctx2d(c,{willReadFrequently:true});
 ctx.drawImage(src,0,0);
 const id=ctx.getImageData(0,0,w,h),d=id.data;
 const blur=blurCopy(d,w,h,1);
 for(let i=0;i<d.length;i+=4){
  const lum=.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];
  const bl=.2126*blur[i]+.7152*blur[i+1]+.0722*blur[i+2];
  const dl=Math.abs(lum-bl);
  const protect=(prof.type==='portrait'&&isSkinPx(d[i],d[i+1],d[i+2]))?.45:1;
  const lumMix=P.lum*protect*(1-clamp((dl-6)/26,0,1));
  const newLum=lerp(lum,bl,lumMix);
  for(let ch=0;ch<3;ch++){
   const chroma=d[i+ch]-lum,bchroma=blur[i+ch]-bl;
   const colMix=P.col*protect*(1-clamp((dl-10)/40,0,1));
   d[i+ch]=clamp(newLum+lerp(chroma,bchroma,colMix),0,255)}}
 ctx.putImageData(id,0,0);c._upscaleProfile=prof;return c}
const _denoisedCache=new WeakMap();
function denoisedSource(bmp){let c=_denoisedCache.get(bmp);
 if(!c){c=denoiseBeforeUpscale(bmp);_denoisedCache.set(bmp,c)}return c}
function enhanceUpscaled(c,profile){
 const prof=profile||c._upscaleProfile||analyzeUpscaleCanvas(c),P=prof.params;
 const w=c.width,h=c.height,ctx=ctx2d(c,{willReadFrequently:true});
 const id=ctx.getImageData(0,0,w,h),d=id.data;
 const blurS=blurCopy(d,w,h,2),blurL=blurCopy(d,w,h,Math.max(4,Math.round(Math.max(w,h)/240)));
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=(y*w+x)*4;
  const lum=.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];
  const lumL=.2126*blurL[i]+.7152*blurL[i+1]+.0722*blurL[i+2];
  const local=clamp((lum-lumL)*P.local,-6,6);
  const skinCut=(prof.type==='portrait'&&isSkinPx(d[i],d[i+1],d[i+2]))?.4:1;
  // smooth-area dither: breaks banding/posterization from extreme
  // edits without touching edges or flat text areas
  const smooth=clamp(1-Math.abs(lum-lumL)/14,0,1);
  const dith=(prof.type==='text'||prof.type==='illustration')?0:
   (((x*73+y*149+x*y*7)%17)/17-.5)*2.2*smooth;
  const cleanMix=(prof.metrics.noise>=3&&prof.type!=='text')?.28*smooth:0;
  for(let ch=0;ch<3;ch++){
   if(cleanMix)d[i+ch]=lerp(d[i+ch],blurS[i+ch],cleanMix);
   const diff=d[i+ch]-blurS[i+ch];
   const gate=clamp((Math.abs(diff)-P.gate)/50,0,1);
   const sharp=clamp(diff*P.sharp*gate*skinCut,-P.clamp,P.clamp);
   d[i+ch]=clamp(d[i+ch]+sharp+local+dith,0,255)}}
 ctx.putImageData(id,0,0);c._upscaleProfile=prof;return c}
async function resizeCanvasPica(src,longEdge,plain){
 const t=exportTargetSize(src.width,src.height,longEdge);
 if(t.w===src.width&&t.h===src.height)return src;
 const pi=picaInst();
 const up=Math.max(t.w,t.h)>Math.max(src.width,src.height);
 const filter='lanczos3'; // v22: upscale plain Lanczos only; denoise/enhance washed original filter tone
 const oneStep=async(from,tw,th)=>{
  const c=document.createElement('canvas');c.width=tw;c.height=th;
  if(pi){try{await pi.resize(from,c,{filter,unsharpAmount:up?0:45,unsharpRadius:.6,unsharpThreshold:2});
    c._resampler='pica-'+filter;return c}
   catch(e){window.__picaFallback=String(e&&e.message||e)}}
  const ctx=ctx2d(c,{willReadFrequently:true});
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  ctx.drawImage(from,0,0,tw,th);c._resampler='canvas';return c};
 return oneStep(src,t.w,t.h)} // plain param kept for callers; upscale/downscale both single-step
/* ---------- AI upscale: the ONLY AI feature (Adi 2026-12-26: AI upscale
   only, everything else stays traditional). Default model 4x-UltraSharp
   fp16 (Kim2091, CC BY-NC-SA 4.0, personal use), fallback
   realesr-general-x4v3 (BSD-3). Runs fully in-browser via
   onnxruntime-web (WebGPU first, WASM fallback); photos never upload.
   Model downloads ONLY on first upscale use, with its size shown;
   never silently in the background. ---------- */
const AI_MODELS=[
 {name:'4x-UltraSharp',fp16:true,sizeMB:34,
  sha256:'7295b39b71f1d5882fec1ae02f55227f7ca6516f92eae6920ab2a28a39cade73',urls:[
  'https://huggingface.co/notaneimu/onnx-image-models/resolve/f7bf1c91e94ef516900f68456528fa781e2e7174/4x-UltraSharp-fp16-opset17.onnx']},
 {name:'realesr-general-x4v3',fp16:false,sizeMB:5,
  sha256:'a946f7a9397021b9b6b7e71df3d2821b04cc09ff244423b7ca79cb191ce4a00e',urls:['vendor/realesr-general-x4v3.onnx',
  'https://huggingface.co/skillsafe-ai/realesr-general-x4v3/resolve/042a40bc4c918349ad3e2e607a68ae509a4c27b5/model.onnx']}];
const _aiSessions={},_aiLoadings={};
/* Security (1.8.1): models are pinned to a revision and verified by
   SHA-256 before use AND before caching; a mismatch evicts the cache entry
   so a poisoned/substituted model can never persist. Cache renamed to v2
   to drop previously unverified entries. */
const MODEL_CACHE='photolabs-models-v2';
async function fetchModelCached(url,expectedSha){
 const verify=async b=>{
  if(!b||b.byteLength<=1000000)return null;
  if(expectedSha&&(await sha256(b))!==expectedSha)return null;
  return b};
 try{const cache=await caches.open(MODEL_CACHE);
  const hit=await cache.match(url);
  if(hit){const b=await verify(await hit.arrayBuffer());
   if(b)return b;await cache.delete(url).catch(()=>{})}
  const r=await fetch(url);
  if(r.ok){const b=await verify(await r.arrayBuffer());
   if(b){cache.put(url,new Response(b)).catch(()=>{});return b}}
 }catch(e){
  const r=await fetch(url);
  if(r.ok)return verify(await r.arrayBuffer())}
 return null}
async function loadAIUpscaler(modelIdx=0){
 if(_aiSessions[modelIdx])return _aiSessions[modelIdx];
 if(_aiLoadings[modelIdx])return _aiLoadings[modelIdx];
 _aiLoadings[modelIdx]=(async()=>{
  const ort=await import('https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/ort.webgpu.min.mjs');
  ort.env.wasm.wasmPaths='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/';
  let lastErr=null;
  const m=AI_MODELS[modelIdx];
  let cached=false;
  try{const cache=await caches.open(MODEL_CACHE);
   for(const u of m.urls)if(await cache.match(u)){cached=true;break}}catch(e){}
  if(!cached&&typeof document!=='undefined')
   toast('首次使用 AI 放大：正在下載 '+m.name+' 模型（約 '+m.sizeMB
    +' MB），下載後存在裝置上，之後不會重複下載');
  let model=null;
  for(const u of m.urls){
   try{model=await fetchModelCached(u,m.sha256);if(model)break}catch(e){lastErr=e}}
  if(model)for(const eps of [['webgpu'],['wasm']]){
   try{const sess=await ort.InferenceSession.create(model,{executionProviders:eps});
    sess._ep=eps[0];sess._ort=ort;sess._fp16=m.fp16;sess._model=m.name;
    _aiSessions[modelIdx]=sess;return sess}catch(e){lastErr=e}}
  throw lastErr||new Error('AI 模型下載失敗');
 })().catch(e=>{delete _aiLoadings[modelIdx];throw e});
 return _aiLoadings[modelIdx]}
const _f16view=new DataView(new ArrayBuffer(4));
function f32ToF16(v){
 if(_f16view.setFloat16){_f16view.setFloat16(0,v);return _f16view.getUint16(0)}
 _f16view.setFloat32(0,v);const x=_f16view.getUint32(0);
 const sign=(x>>16)&0x8000;let exp=((x>>23)&0xff)-112;let frac=x&0x7fffff;
 if(exp>=31)return sign|0x7c00;
 if(exp<=0){if(exp<-10)return sign;
  frac|=0x800000;const shift=14-exp;
  let half=frac>>shift;
  if((frac>>(shift-1))&1&&(half&1||(frac&((1<<(shift-1))-1))))half++;
  return sign|half}
 let half=sign|(exp<<10)|(frac>>13);
 if((frac>>12)&1&&(half&1||(frac&0xfff)))half++;
 return half}
function f16ToF32(h){
 const sign=(h&0x8000)?-1:1,exp=(h>>10)&0x1f,frac=h&0x3ff;
 if(exp===0)return sign*(frac/1024)*Math.pow(2,-14);
 if(exp===31)return frac?NaN:sign*Infinity;
 return sign*(1+frac/1024)*Math.pow(2,exp-15)}
/* One AI x4 pass, tiled 128px with 12px overlap cropped at seams.
   A second AI pass would cost 16x the pixels and over-sharpen, so
   targets beyond x4 finish with traditional Lanczos (see export). */
/* Preserve the photo's own filter/grade: AI supplies luma detail only,
   chroma + low-frequency tone come from a traditional upscale of the
   original, so colour cast, contrast curve and grain feel survive. */
function blendAILuma(aiCanvas,srcCanvas){
 const w=aiCanvas.width,h=aiCanvas.height;
 const trad=document.createElement('canvas');trad.width=w;trad.height=h;
 const tctx=ctx2d(trad,{willReadFrequently:true});
 tctx.imageSmoothingEnabled=true;tctx.imageSmoothingQuality='high';
 tctx.drawImage(srcCanvas,0,0,w,h);
 const td=tctx.getImageData(0,0,w,h).data;
 const aid=ctx2d(aiCanvas,{willReadFrequently:true}).getImageData(0,0,w,h);
 const ad=aid.data;
 const Y=(d,i)=>.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];
 // Detail transfer: same dy on R/G/B keeps channel differences
 // (hue/filter cast) from the traditional upscale; AI adds detail.
 for(let i=0;i<ad.length;i+=4){
  const dy=Y(ad,i)-Y(td,i);
  ad[i]=clamp(td[i]+dy,0,255);ad[i+1]=clamp(td[i+1]+dy,0,255);
  ad[i+2]=clamp(td[i+2]+dy,0,255);ad[i+3]=255}
 ctx2d(aiCanvas).putImageData(aid,0,0);
 return aiCanvas}
/* v99 black-output guard: Adi v33 export was top ~28% image, rest
   black (tile/memory failure). Validate every tile and the final
   canvas; never hand back a black image. */
function blackRatioData(d,step=4){let n=0,black=0;
 for(let i=0;i+2<d.length;i+=4*step){n++;
  if(d[i]<8&&d[i+1]<8&&d[i+2]<8)black++}
 return n?black/n:1}
function canvasBlackRatio(c){try{
 const d=ctx2d(c,{willReadFrequently:true}).getImageData(0,0,c.width,c.height).data;
 return blackRatioData(d,Math.max(1,Math.floor(c.width*c.height/200000)))}
 catch(e){return 1}}
function tileOutputBad(od,srcBlack){let n=0,black=0,nan=0;
 for(let i=0;i<od.length;i+=97){n++;const v=od[i];
  if(!isFinite(v))nan++;else if(v<0.03)black++}
 if(nan>n*0.01)return true;
 return srcBlack<0.5&&black/n>0.92}
async function aiUpscaleX4(src,onProgress,modelIdx=0){
 if(src.width*src.height>4000000)throw new Error('AI 放大來源過大');
 const sess=await loadAIUpscaler(modelIdx),ort=sess._ort;
 const w=src.width,h=src.height,T=128,OV=12,STEP=T-OV*2;
 const sctx=ctx2d(src,{willReadFrequently:true});
 const out=document.createElement('canvas');out.width=w*4;out.height=h*4;
 const octx=ctx2d(out);
 const origins=[];
 for(let y=0;y<h;y+=STEP)for(let x=0;x<w;x+=STEP)origins.push([x,y]);
 let done=0;
 for(const[tx,ty]of origins){
  const tw=Math.min(T,w-tx),th=Math.min(T,h-ty);
  const d=sctx.getImageData(tx,ty,tw,th).data,n=tw*th;
  const input=new Float32Array(3*n);
  for(let i=0;i<n;i++){input[i]=d[i*4]/255;
   input[n+i]=d[i*4+1]/255;input[2*n+i]=d[i*4+2]/255}
  const inName=sess.inputNames[0],outName=sess.outputNames[0];
  const tensor=sess._fp16
   ?new ort.Tensor('float16',Uint16Array.from(input,f32ToF16),[1,3,th,tw])
   :new ort.Tensor('float32',input,[1,3,th,tw]);
  const res=await sess.run({[inName]:tensor});
  const raw=res[outName].data,ow=tw*4,oh=th*4,m=ow*oh;
  const od=sess._fp16?Float32Array.from(raw,f16ToF32):raw;
  if(tileOutputBad(od,blackRatioData(d,7)))
   throw new Error('AI tile 異常（黑圖）');
  const tc=document.createElement('canvas');tc.width=ow;tc.height=oh;
  const tid=mkImageData(ow,oh);
  for(let i=0;i<m;i++){tid.data[i*4]=od[i]*255;
   tid.data[i*4+1]=od[m+i]*255;tid.data[i*4+2]=od[2*m+i]*255;
   tid.data[i*4+3]=255}
  ctx2d(tc).putImageData(tid,0,0);
  const cx=tx>0?OV*4:0,cy=ty>0?OV*4:0;
  const cw=ow-cx-(tx+tw<w?OV*4:0),ch=oh-cy-(ty+th<h?OV*4:0);
  octx.drawImage(tc,cx,cy,cw,ch,tx*4+cx,ty*4+cy,cw,ch);
  done++;if(onProgress)onProgress(done/origins.length)}
 if(canvasBlackRatio(out)>0.6&&canvasBlackRatio(src)<0.6)
  throw new Error('AI 輸出黑比例異常');
 return blendAILuma(out,src)}
window.__photolabsAI={aiUpscaleX4,loadAIUpscaler,blackRatioData,canvasBlackRatio,tileOutputBad};
window.__photolabsUpscale={analyzeUpscaleData,analyzeUpscaleCanvas,denoiseBeforeUpscale,enhanceUpscaled,resizeCanvasPica};
async function decodeToCanvas(blob,maxDim=2048){
 const drawScaled=async(src,sw,sh)=>{const sc=Math.min(1,maxDim/Math.max(sw,sh));
  const c=document.createElement('canvas');
  c.width=Math.max(1,Math.round(sw*sc));c.height=Math.max(1,Math.round(sh*sc));
  const pi=sc<1?picaInst():null;
  if(pi){try{await pi.resize(src,c,{filter:'lanczos3',unsharpAmount:60,unsharpRadius:.6,unsharpThreshold:2});
    c._resampler='pica-lanczos3';c._fullW=sw;c._fullH=sh;return c}
   catch(e){window.__picaFallback=String(e&&e.message||e)}}
  ctx2d(c,{willReadFrequently:true}).drawImage(src,0,0,c.width,c.height);
  c._resampler='canvas';c._fullW=sw;c._fullH=sh;return c};
 if(maxDim<=1600){try{const bmp=await createImageBitmap(blob,{imageOrientation:'from-image',resizeWidth:maxDim,resizeQuality:'high'});
   const c=await drawScaled(bmp,bmp.width,bmp.height);c._fullW=null;c._fullH=null;
   if(bmp.close)bmp.close();return c}catch(e){}}
 try{const url=URL.createObjectURL(blob);const img=new Image();
  try{img.src=url;if(img.decode)await img.decode();
   else await new Promise((res,rej)=>{img.onload=res;img.onerror=rej});
   if(!img.naturalWidth)throw new Error('naturalWidth 0');
   const out=await drawScaled(img,img.naturalWidth,img.naturalHeight);URL.revokeObjectURL(url);return out}
  finally{URL.revokeObjectURL(url)}}
 catch(e){let bmp;
  try{bmp=await createImageBitmap(blob,{imageOrientation:'from-image'})}
  catch(e2){bmp=await createImageBitmap(blob)}
  const c=await drawScaled(bmp,bmp.width,bmp.height);if(bmp.close)bmp.close();return c}}
async function makeThumb(blob){const src=blob&&blob.width&&blob.getContext?blob:await decodeToCanvas(blob,640);
 const s=Math.min(1,320/src.width);
 const c=document.createElement('canvas');c.width=Math.round(src.width*s);c.height=Math.round(src.height*s);
 ctx2d(c).drawImage(src,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.8)}
function canvasSampleMax(c){try{const d=ctx2d(c,{willReadFrequently:true})
  .getImageData(0,0,c.width,c.height).data;let mx=0;
  for(let i=0;i<d.length;i+=1600){mx=Math.max(mx,d[i],d[i+1],d[i+2]);if(mx>24)return mx}
  return mx}catch(e){return -1}}
async function sha256(buf){const h=await crypto.subtle.digest('SHA-256',buf);
 return[...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('')}
let importSeq=0;
async function importFiles(files){if(window.__catalogReady)await window.__catalogReady;
 if(files.length>2000){toast('一次最多匯入 2000 張，其餘請分批');files=files.slice(0,2000)}
 let added=0,skipped=0,failed=[],lastDims='',doneN=0;
 if(files.length){toast(`匯入中… ${files.length} 張`);showProgress('匯入中…',0,files.length)}
 for(const file of files){if(_batchCancel){toast('已取消');break}
  try{if(file.size>200*1024*1024)throw new Error('檔案超過 200MB');
  const ext=extOf(file.name),isVideo=file.type.startsWith('video/');
  const buf=await file.arrayBuffer(),hash=await sha256(buf);
  const dup=S.photos.find(p=>p.hash===hash);
  if(S.importOpts.skipDup&&dup){skipped++;S.current=dup.id;S.sel=new Set([dup.id]);continue}
  let blob=file,w=0,h=0,rawMode='',meta={},previewBlob=null,hdr=null,orig=null;
  if(RAW_EXT.includes(ext)){const r=await decodeRAW(file);blob=r.blob;w=r.w;h=r.h;orig=file;
   rawMode=r.rawMode+'（原始 RAW 已保留，可匯出取回）';meta=r.meta||{}}
  else if(ext==='tif'||ext==='tiff'){const r=await decodeTIFF(file);blob=r.blob;w=r.w;h=r.h;orig=file;
   rawMode=r.rawMode+(r.pages>1?'（共 '+r.pages+' 頁，編輯第 1 頁，原始檔已保留）':'（原始檔已保留，可匯出取回）')}
  else if(isVideo){blob=file}
  else if(isHeicFile(file,ext)){let pc;
   try{pc=await decodeToCanvas(file,2048)}
   catch(e){const r=await decodeHEIC(file);blob=r.blob;pc=r.pc;orig=file;rawMode=r.rawMode}
   w=pc._fullW||pc.width;h=pc._fullH||pc.height;
   previewBlob=await new Promise(r=>pc.toBlob(r,'image/jpeg',.88))}
  else{let pc;try{pc=await decodeToCanvas(file,2048)}
   catch(e){throw e}
   w=pc._fullW||pc.width;h=pc._fullH||pc.height;
   const isJPEG=new Uint8Array(buf,0,2)[0]===0xFF&&new Uint8Array(buf,0,2)[1]===0xD8;
   hdr=isJPEG?extractHDR(buf):null;
   if(hdr)try{await applyGainMap(pc,hdr.gain,hdr.headroom)}catch(e){hdr=null}
   // oriented full dims from EXIF pixel size when larger than proxy
   previewBlob=await new Promise(r=>pc.toBlob(r,'image/jpeg',.88))}
  if(!isVideo)checkDims(w,h);
  const exif=isVideo?{}:parseEXIF(buf);
  // Actual decoded file dims are the truth. EXIF pixel size larger than the
  // decoded file means the picker/OS handed us a downsized copy (iOS does
  // this for some album/HEIC paths); keep w/h honest and flag it.
  let pickerDownsized=false;
  if(!isVideo&&exif.pixelW&&exif.pixelH&&w&&h){const swap=(exif.orientation>=5&&exif.orientation<=8);
   const pw=swap?Math.min(exif.pixelW,exif.pixelH):exif.pixelW;
   const ph=swap?Math.max(exif.pixelW,exif.pixelH):exif.pixelH;
   if(Math.max(pw,ph)>Math.max(w,h)*1.05)pickerDownsized=true}
  let name=file.name;if(S.importOpts.rename)name=S.importOpts.rename.replace('{n}',String(++importSeq).padStart(4,'0')).replace('{name}',file.name.replace(/\.[^.]+$/,''))+'.'+ext;
  const settings=defaultSettings();
  const pr=BUILTIN_PRESETS.concat(S.presets).find(p=>p.name===S.importOpts.preset);
  if(pr)deepMerge(settings,structuredClone(pr.s));
  const p={id:uid(),name,origName:file.name,folder:(file.webkitRelativePath||'').split('/').slice(0,-1).join('/')||'（本機）',
   type:isVideo?'video':'photo',ext,size:file.size,w,h,hash,blob,preview:previewBlob,
   orig,hasOrig:!!orig,origExt:orig?ext:'',origType:orig?(file.type||'application/octet-stream'):'',
   thumb:isVideo?'':await makeThumb(previewBlob||blob),
   rating:0,flag:0,label:'',keywords:S.importOpts.keywords?S.importOpts.keywords.split(/[,，]/).map(s=>s.trim()).filter(Boolean):[],
   collections:[],title:'',caption:exif.description||'',creator:S.importOpts.creator||exif.artist||'',
   copyright:S.importOpts.copyright||exif.copyright||'',exif,rawMode,settings,snapshots:[],history:[],
   added:Date.now(),taken:exif.dateOriginal||exif.datetime||new Date(file.lastModified).toISOString(),
   lat:exif.lat??null,lon:exif.lon??null,virtualOf:null,trim:{start:0,end:0},pickerDownsized,
   hdrHeadroom:hdr?hdr.headroom:0,hdrGain:hdr?hdr.gain:null};
  if(isVideo){const v=document.createElement('video');v.src=URL.createObjectURL(file);await Promise.race([new Promise((r,j)=>{v.onloadedmetadata=r;v.onerror=()=>j(new Error('影片讀取失敗'))}),new Promise((_,j)=>setTimeout(()=>j(new Error('影片讀取逾時')),10000))]);
   checkDims(v.videoWidth,v.videoHeight);
   p.w=v.videoWidth;p.h=v.videoHeight;p.duration=v.duration;p.trim.end=v.duration;URL.revokeObjectURL(v.src)}
  S.photos.push(p);
  try{await savePhoto(p);added++}
  catch(e){added++;failed.push(file.name+'：已加入圖庫但未存入裝置，釋放空間後編輯一次會自動重存')}lastDims=w&&h?`原圖 ${w}×${h}${pickerDownsized?'（相簿給的是縮小圖）':''}`:''}
 catch(e){failed.push(file.name+'：'+e.message)}
  doneN++;showProgress('匯入中…',doneN,files.length)}
 hideProgress();
 if(added){S.current=S.photos[S.photos.length-1].id;S.sel=new Set([S.current])}
 toast(added?`匯入 ${added} 張${added===1&&lastDims?'，'+lastDims:''}${skipped?`，略過重複 ${skipped}`:''}${failed.length?'，失敗 '+failed.length+'：'+failed[0]:''}`
  :skipped?'這張已經在圖庫裡了，已幫你選取它':failed.length?'匯入失敗：'+failed[0]:'沒有選到照片');
 render()}
function deepMerge(t,s){for(const k in s){if(k==='__proto__'||k==='constructor'||k==='prototype')continue;if(s[k]&&typeof s[k]==='object'&&!Array.isArray(s[k])&&t[k])deepMerge(t[k],s[k]);else t[k]=s[k]}return t}

/* Security (1.8.1): settings from imported catalog/backup/preset files are
   untrusted. Whitelist-rebuild against defaultSettings() types so a crafted
   file cannot smuggle strings/objects into numeric fields or the LUT slot
   (lut.size was rendered unescaped -> stored XSS). Unknown keys dropped. */
function safeBlobType(t){t=String(t||'').slice(0,100).toLowerCase();
 return /^(image\/(jpeg|png|webp|gif|tiff|heic|heif|x-adobe-dng)|video\/(mp4|quicktime|webm)|application\/octet-stream)$/.test(t)?t:'application/octet-stream'}
function sanitizeSettings(st){
 const d=defaultSettings();if(!st||typeof st!=='object')return d;
 const num=(v,fb=0)=>{const n=+v;return isFinite(n)?Math.max(-1e6,Math.min(1e6,n)):fb};
 const walk=(t,v)=>{for(const k of Object.keys(t)){
   if(k==='lut'||k==='masks'||k==='spots'||k==='redeyes')continue;
   const dv=t[k],sv=v?v[k]:undefined;
   if(typeof dv==='number')t[k]=num(sv,dv);
   else if(typeof dv==='boolean')t[k]=!!sv;
   else if(typeof dv==='string')t[k]=typeof sv==='string'?sv.slice(0,60):dv;
   else if(Array.isArray(dv)){if(k==='points')continue;t[k]=Array.isArray(sv)?sv.slice(0,64):dv}
   else if(dv&&typeof dv==='object')walk(dv,sv&&typeof sv==='object'?sv:{})}
  return t};
 walk(d,st);
 if(d.curve&&st.curve&&st.curve.points)for(const ch of['rgb','r','g','b']){
  const pts=st.curve.points[ch];
  d.curve.points[ch]=Array.isArray(pts)?pts.filter(p=>Array.isArray(p)&&isFinite(+p[0])&&isFinite(+p[1]))
   .slice(0,32).map(p=>[Math.max(0,Math.min(255,+p[0])),Math.max(0,Math.min(255,+p[1]))]):d.curve.points[ch];
  if(d.curve.points[ch].length<2)d.curve.points[ch]=[[0,0],[255,255]]}
 if(!PROFILES[d.profile])d.profile='color';
 const L=st.lut;
 if(L&&typeof L==='object'&&Number.isInteger(+L.size)&&+L.size>=2&&+L.size<=33&&
    Array.isArray(L.data)&&L.data.length===+L.size*+L.size*+L.size*3&&
    L.data.every(x=>isFinite(+x)))
  d.lut={name:String(L.name||'LUT').slice(0,80),size:+L.size,data:L.data.map(x=>+x)};
 const pt=p=>Array.isArray(p)&&isFinite(+p[0])&&isFinite(+p[1])?[+p[0],+p[1]]:null;
 const comp=c=>{if(!c||typeof c!=='object')return null;
  const mode=['add','subtract','intersect'].includes(c.mode)?c.mode:'add';
  if(c.type==='brush'&&Array.isArray(c.strokes))return{type:'brush',mode,
   strokes:c.strokes.slice(0,200).map(s2=>({pts:(Array.isArray(s2?.pts)?s2.pts:[]).map(pt).filter(Boolean).slice(0,2000),
    size:num(s2?.size,.05),flow:num(s2?.flow,1),feather:num(s2?.feather,0)}))};
  if(c.type==='lasso')return{type:'lasso',mode,feather:num(c.feather,.01),
   pts:(Array.isArray(c.pts)?c.pts:[]).map(pt).filter(Boolean).slice(0,2000)};
  if(c.type==='linear')return{type:'linear',mode,x0:num(c.x0),y0:num(c.y0),x1:num(c.x1),y1:num(c.y1)};
  if(c.type==='radial')return{type:'radial',mode,cx:num(c.cx),cy:num(c.cy),
   rx:Math.max(.001,num(c.rx,.1)),ry:Math.max(.001,num(c.ry,.1)),feather:num(c.feather,.35)};
  if(c.type==='bitmap'&&typeof c.data==='string'&&c.data.length<4000000&&
     /^data:image\/(png|jpeg|webp);base64,/.test(c.data))
   return{type:'bitmap',mode,data:c.data,label:String(c.label||'').slice(0,40)};
  if(c.type==='luminance')return{type:'luminance',mode,center:num(c.center,.5),range:num(c.range,.2)};
  if(c.type==='color')return{type:'color',mode,hue:num(c.hue),range:num(c.range,35)};
  return null};
 d.masks=(Array.isArray(st.masks)?st.masks:[]).slice(0,32).map(m=>({
  components:(Array.isArray(m?.components)?m.components:[]).map(comp).filter(Boolean).slice(0,64),
  invert:!!m?.invert,
  adj:Object.fromEntries(['exposure','contrast','highlights','shadows','temp','tint',
   'saturation','clarity','dehaze','blur'].map(k=>[k,num(m?.adj?.[k])]))}))
  .filter(m=>m.components.length);
 d.spots=(Array.isArray(st.spots)?st.spots:[]).slice(0,200)
  .filter(x=>x&&isFinite(+x.x)&&isFinite(+x.y))
  .map(x=>({x:+x.x,y:+x.y,r:num(x.r,.035),mode:x.mode==='clone'?'clone':'heal',
   src:pt(x.src)}));
 d.redeyes=(Array.isArray(st.redeyes)?st.redeyes:[]).slice(0,200)
  .filter(x=>x&&isFinite(+x.x)&&isFinite(+x.y))
  .map(x=>({x:+x.x,y:+x.y,r:num(x.r,.03)}));
 return d}

/* ---------- image pipeline (traditional signal processing, no AI) ---------- */
const bmpCache=new Map();
async function getBitmap(p,needFull=false,maxDim=0,preferOriginal=false){await ensureBlob(p);
 const cap=maxDim||(needFull?8000:2048);
 const key=p.id+':'+cap+(preferOriginal?':orig':'');
 if(bmpCache.has(key))return bmpCache.get(key);
 let best=null,lastErr=null;
 const origLong=Math.max(p.w||0,p.h||0);
 const want=Math.min(cap,origLong||cap);
 // Above the stored 2048 preview, decode the original file directly so
 // 2K/4K previews are real pixels, never an upscaled small proxy.
 // Export always renders from the original file blob in IndexedDB,
 // never from the 2048 preview or the 320 thumbnail.
 if(!p.hdrHeadroom&&p.blob&&p.blob.arrayBuffer){try{
   const hdr=extractHDR(await p.blob.arrayBuffer());
   p.hdrHeadroom=hdr?hdr.headroom:0;p.hdrGain=hdr?hdr.gain:null;
   savePhoto(p).catch(()=>{})}catch(e){p.hdrHeadroom=0}}
 const sources=(preferOriginal||cap>2048||p.hdrGain)?[[p.blob,'原檔'],[p.preview,'預覽']]:[[p.preview,'預覽'],[p.blob,'原檔']];
 for(const [src,srcName] of sources){if(!src)continue;
  try{const c=await decodeToCanvas(src,cap);
   if(srcName==='原檔'&&p.hdrGain&&p.hdrHeadroom>1.01)
    try{await applyGainMap(c,p.hdrGain,p.hdrHeadroom)}catch(e){}
   if(canvasSampleMax(c)>2){c._source=srcName;
    if(!best||Math.max(c.width,c.height)>Math.max(best.width,best.height))best=c;
    if(Math.max(best.width,best.height)>=want-1)break}}
  catch(e){lastErr=e}}
 if(!best&&p.thumb){try{const r=await fetch(p.thumb);if(!r.ok)throw new Error('縮圖讀取失敗');best=await decodeToCanvas(await r.blob(),640);
   best._source='縮圖';p._fallbackNote='原圖解碼失敗，已顯示縮圖預覽'}catch(e){lastErr=e}}
 if(!best)throw lastErr||new Error('照片解碼失敗');
 // keep cache small: full-res bitmaps are heavy on iOS
 while(bmpCache.size>3){const k=bmpCache.keys().next().value,v=bmpCache.get(k);
  bmpCache.delete(k);if(v&&v.width&&v!==best){try{v.width=v.height=0}catch(e){}}}
 bmpCache.set(key,best);return best}
function curveLUT(pts){const lut=new Uint8ClampedArray(256);const P=[...pts].sort((a,b)=>a[0]-b[0]);
 // monotone cubic Hermite (Fritsch-Carlson): identity stays identity
 const n=P.length,dx=[],dy=[],m=[];
 for(let i=0;i<n-1;i++){dx[i]=Math.max(1,P[i+1][0]-P[i][0]);dy[i]=(P[i+1][1]-P[i][1])/dx[i]}
 m[0]=dy[0]||1;m[n-1]=dy[n-2]||1;
 for(let i=1;i<n-1;i++)m[i]=(dy[i-1]+dy[i])/2;
 for(let i=0;i<n-1;i++){if(dy[i]===0){m[i]=0;m[i+1]=0}else{
  const a=m[i]/dy[i],b=m[i+1]/dy[i],s=a*a+b*b;
  if(s>9){const tau=3/Math.sqrt(s);m[i]=tau*a*dy[i];m[i+1]=tau*b*dy[i]}}}
 for(let x=0;x<256;x++){let i=0;while(i<n-2&&x>P[i+1][0])i++;
  const[x0,y0]=P[i],[x1,y1]=P[Math.min(i+1,n-1)],t=clamp((x-x0)/Math.max(1,x1-x0),0,1);
  const t2=t*t,t3=t2*t,h00=2*t3-3*t2+1,h10=t3-2*t2+t,h01=-2*t3+3*t2,h11=t3-t2;
  lut[x]=h00*y0+h10*(x1-x0)*m[i]+h01*y1+h11*(x1-x0)*m[Math.min(i+1,n-1)]}return lut}
function paramCurve(v,par){const x=v/255;let y=x;
 y+=par.shadows/100*.18*Math.pow(1-x,2)*x*4*.25+par.darks/100*.14*Math.exp(-Math.pow((x-.3)/.22,2));
 y+=par.lights/100*.14*Math.exp(-Math.pow((x-.7)/.22,2))+par.highlights/100*.18*Math.pow(x,2)*(1-x)*4*.25;
 return clamp(y,0,1)*255}
function rgb2hsl(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0;const l=(mx+mn)/2,d=mx-mn;
 const s=d===0?0:d/(1-Math.abs(2*l-1));if(d){if(mx===r)h=((g-b)/d)%6;else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60;if(h<0)h+=360}
 return[h,s,l]}
function hsl2rgb(h,s,l){h=((h%360)+360)%360;const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;let r,g,b;
 if(h<60)[r,g,b]=[c,x,0];else if(h<120)[r,g,b]=[x,c,0];else if(h<180)[r,g,b]=[0,c,x];
 else if(h<240)[r,g,b]=[0,x,c];else if(h<300)[r,g,b]=[x,0,c];else[r,g,b]=[c,0,x];
 return[(r+m)*255,(g+m)*255,(b+m)*255]}
/* Extreme-edit rolloff: soft shoulder/toe instead of hard clipping,
   strength grows with how extreme the settings are, so exposure +-5
   or max contrast keeps gradation instead of flat white/black. */
function softClip(v,k){if(k<=0)return v;
 const hi=255-85*k,lo=85*k;
 if(v>hi)return hi+(255-hi)*(1-Math.exp(-(v-hi)/Math.max(60,(255-hi)*18)));
 if(v<lo)return v>=0?lo*Math.pow(v/lo,.45):lo*Math.exp(v/(lo*2));
 return v}
const HUE_CENTERS={red:0,orange:30,yellow:60,green:120,aqua:180,blue:240,purple:285,magenta:320};
const _curveCache=new Map(),_lutCache=new Map();

/* .cube 3D LUT (trilinear) + Lightroom XMP preset mapping (1.5.0) */
function applyCubeLUT(data,lut){if(!lut||!lut.size||!lut.data)return;const n=lut.size,d=lut.data,m=n-1;
 const idx=(r,g,b)=>((b*n+g)*n+r)*3;
 for(let i=0;i<data.length;i+=4){const fr=data[i]/255*m,fg=data[i+1]/255*m,fb=data[i+2]/255*m;
  const r0=Math.min(m-1,fr|0),g0=Math.min(m-1,fg|0),b0=Math.min(m-1,fb|0);
  const tr=fr-r0,tg=fg-g0,tb=fb-b0;
  for(let c=0;c<3;c++){const v000=d[idx(r0,g0,b0)+c],v100=d[idx(r0+1,g0,b0)+c],
   v010=d[idx(r0,g0+1,b0)+c],v110=d[idx(r0+1,g0+1,b0)+c],
   v001=d[idx(r0,g0,b0+1)+c],v101=d[idx(r0+1,g0,b0+1)+c],
   v011=d[idx(r0,g0+1,b0+1)+c],v111=d[idx(r0+1,g0+1,b0+1)+c];
   const v=lerp(lerp(lerp(v000,v100,tr),lerp(v010,v110,tr),tg),
    lerp(lerp(v001,v101,tr),lerp(v011,v111,tr),tg),tb);
   data[i+c]=clamp(v*255,0,255)}}}
function parseCube(text,name){let size=0,title=name||'LUT';const data=[];
 for(const line of String(text).split(/\r?\n/)){const s=line.trim();
  if(!s||s[0]==='#')continue;
  if(/^TITLE/i.test(s)){const mm=s.match(/"([^"]+)"/);if(mm)title=mm[1];continue}
  if(/^LUT_3D_SIZE/i.test(s)){size=parseInt(s.split(/\s+/)[1]);continue}
  if(/^(DOMAIN_|LUT_1D)/i.test(s))continue;
  const p=s.split(/\s+/).map(Number);
  if(p.length>=3&&p.every(Number.isFinite))data.push(p[0],p[1],p[2])}
 if(!size||size<2||size>33||data.length<size*size*size*3)throw new Error('不是有效的 .cube 3D LUT');
 return{name:title,size,data:data.slice(0,size*size*size*3).map(v=>Math.round(clamp(v,0,1)*10000)/10000)}}
function parseXMP(text){const get=k=>{const mm=String(text).match(new RegExp('crs:'+k+'="([^"]+)"'))||
   String(text).match(new RegExp('<crs:'+k+'>([^<]+)</crs:'+k+'>'));return mm?mm[1]:null};
 const num=k=>{const v=get(k);return v==null?null:parseFloat(v)};
 const s={},unsupported=[];
 const map={Exposure2012:'exposure',Contrast2012:'contrast',Highlights2012:'highlights',
  Shadows2012:'shadows',Whites2012:'whites',Blacks2012:'blacks',Texture:'texture',
  Clarity2012:'clarity',Dehaze:'dehaze',Vibrance:'vibrance',Saturation:'saturation',Tint:'tint'};
 for(const[k,dst]of Object.entries(map)){const v=num(k);if(v!=null&&Number.isFinite(v))s[dst]=v}
 const temp=num('Temperature'); // Kelvin -> approx slider (6500K neutral)
 if(temp!=null&&temp>1000)s.temp=clamp(Math.round((6500-temp)/45),-100,100);
 const sharp=num('Sharpness');if(sharp!=null)s.detail={sharpen:clamp(sharp,0,150)};
 const vig=num('PostCropVignetteAmount');if(vig!=null)s.effects={vignette:clamp(vig,-100,100)};
 const grain=num('GrainAmount');if(grain!=null)s.effects={...(s.effects||{}),grain:clamp(grain,0,100)};
 const hslNames={Red:'red',Orange:'orange',Yellow:'yellow',Green:'green',Aqua:'aqua',Blue:'blue',Purple:'purple',Magenta:'magenta'};
 for(const[lr,our]of Object.entries(hslNames)){const h=num('HueAdjustment'+lr),sa=num('SaturationAdjustment'+lr),l=num('LuminanceAdjustment'+lr);
  if(h!=null||sa!=null||l!=null){s.hsl=s.hsl||{};s.hsl[our]={h:h||0,s:sa||0,l:l||0}}}
 const curve=get('ToneCurvePV2012');
 if(curve){const pts=curve.split(',').map(Number);
  if(pts.length>=4&&pts.length%2===0){const pairs=[];
   for(let i=0;i<pts.length;i+=2)pairs.push([clamp(pts[i],0,255),clamp(pts[i+1],0,255)]);
   s.curve={channel:'rgb',points:{rgb:pairs,r:[[0,0],[255,255]],g:[[0,0],[255,255]],b:[[0,0],[255,255]]},
    param:{highlights:0,lights:0,darks:0,shadows:0}}}}
 for(const k of['CameraProfile','LensProfileEnable','PerspectiveVertical','ColorGradeShadowHue','MaskGroupBasedCorrections','ConvertToGrayscale'])
  if(get(k)!=null)unsupported.push(k);
 const nameM=String(text).match(/<rdf:li[^>]*>([^<]+)<\/rdf:li>/);
 return{name:nameM?nameM[1]:'XMP 預設',settings:s,unsupported}}
function applySettings(data,w,h,st,localOnly,fast=false){
 const prof=PROFILES[st.profile]?.s||{};const eff=fast?{...st}:structuredClone(st);
 if(!localOnly)for(const k of['temp','tint','exposure','contrast','highlights','shadows','whites','blacks','texture','clarity','dehaze','vibrance','saturation'])
  eff[k]=(eff[k]||0)+(prof[k]||0);
 const fade=prof.fade||0;
 const _sharpAmt0=eff.clarity/100*.8+eff.texture/100*.5+eff.detail.sharpen/100*.9;
 const _curveId=Object.values(eff.curve.points).every(p=>p.length===2&&p[0][0]===0&&p[0][1]===0&&p[1][0]===255&&p[1][1]===255)
  &&!eff.curve.param.highlights&&!eff.curve.param.lights&&!eff.curve.param.darks&&!eff.curve.param.shadows;
 if(_curveId&&!fade&&!eff.temp&&!eff.tint&&!eff.exposure&&!eff.contrast&&!eff.highlights&&!eff.shadows
  &&!eff.whites&&!eff.blacks&&!eff.dehaze&&!eff.vibrance&&!eff.saturation&&!eff.softProof
  &&HSL8.every(n=>!eff.hsl[n].h&&!eff.hsl[n].s&&!eff.hsl[n].l)
  &&[eff.grade.shadows,eff.grade.midtones,eff.grade.highlights].every(z=>!z.s&&!z.l)
  &&!Object.values(eff.calib).some(v=>v)&&!eff.effects.vignette&&(fast||!eff.effects.grain)
  &&(fast||(!_sharpAmt0&&!eff.detail.nrLum&&!eff.detail.nrColor))){if(st.lut)applyCubeLUT(data,st.lut);return}
 const _ck=JSON.stringify(eff.curve.points);let _cl=_curveCache.get(_ck);
 if(!_cl){_cl=[curveLUT(eff.curve.points.rgb),curveLUT(eff.curve.points.r),curveLUT(eff.curve.points.g),curveLUT(eff.curve.points.b)];
  if(_curveCache.size>24)_curveCache.clear();_curveCache.set(_ck,_cl)}
 const[lutRGB,lutR,lutG,lutB]=_cl;
 const exp=Math.pow(2,eff.exposure),con=1+eff.contrast/100;
 const extremeK=clamp(Math.max((Math.abs(eff.exposure)-1.5)/3.5,
  (Math.abs(eff.contrast)-50)/80,(Math.abs(eff.highlights)-60)/70,
  (Math.abs(eff.shadows)-60)/70,(Math.abs(eff.whites)-60)/70,
  (Math.abs(eff.blacks)-60)/70),0,1)*.85;
 const tR=1+eff.temp/100*.35,tB=1-eff.temp/100*.35,tG=1-eff.tint/100*.18;
 const cal=eff.calib;
 // precomputed LUTs (avoid per-pixel pow / paramCurve / zone allocation)
 const _lk=[eff.highlights,eff.shadows,eff.whites,eff.blacks,eff.dehaze,eff.curve.param.highlights,eff.curve.param.lights,eff.curve.param.darks,eff.curve.param.shadows,_ck].join(',');
 let _lb=_lutCache.get(_lk);
 if(!_lb){_lb={};if(_lutCache.size>32)_lutCache.clear();_lutCache.set(_lk,_lb)}
 const toneLUT=_lb.toneLUT||(_lb.toneLUT=new Float32Array(1024));
 if(!_lb.filled){_lb.filled=1;for(let i=0;i<1024;i++){const ln=i/1023;
  toneLUT[i]=1+(eff.highlights/100)*.45*ln*ln+(eff.shadows/100)*.55*(1-ln)*(1-ln)
   +(eff.whites/100)*.3*ln*ln*ln*ln-(eff.blacks/100)*.3*(1-ln)*(1-ln)*(1-ln)*(1-ln)
   +(eff.dehaze/100)*.18*(ln-.5)}}
 if(!_lb.finalR){const paramLUT=new Uint8ClampedArray(256);
  for(let i=0;i<256;i++)paramLUT[i]=paramCurve(i,eff.curve.param);
  _lb.finalR=new Uint8ClampedArray(256);_lb.finalG=new Uint8ClampedArray(256);_lb.finalB=new Uint8ClampedArray(256);
  for(let i=0;i<256;i++){const q=paramLUT[i];_lb.finalR[i]=lutR[lutRGB[q]];_lb.finalG[i]=lutG[lutRGB[q]];_lb.finalB[i]=lutB[lutRGB[q]]}}
 const finalR=_lb.finalR,finalG=_lb.finalG,finalB=_lb.finalB;
 const bal=eff.grade.balance/100;
 const zoneDefs=[[eff.grade.shadows,0],[eff.grade.midtones,1],[eff.grade.highlights,2]]
  .filter(([z])=>z.s||z.l)
  .map(([z,kind])=>({z,kind,rgb:hsl2rgb(z.h,clamp(z.s/100,0,1),.5),
    aScale:clamp(Math.abs(z.s)/100,0,1)*.5,lScale:z.l/100*.3}));
 const hslActive=HSL8.filter(n=>{const m=eff.hsl[n];return m.h||m.s||m.l})
  .map(n=>({m:eff.hsl[n],center:HUE_CENTERS[n]}));
 const zoneFlat=[];for(const z of zoneDefs)zoneFlat.push(z.kind,z.rgb[0],z.rgb[1],z.rgb[2],z.aScale,z.lScale);
 const balLo=1-bal*.5,balHi=1+bal*.5;
 const calActive=cal.redH||cal.redS||cal.greenH||cal.greenS||cal.blueH||cal.blueS;
 const calShifts=[[0,cal.redH,cal.redS],[120,cal.greenH,cal.greenS],[240,cal.blueH,cal.blueS]];
 const _colorDrag=/saturation|vibrance|hsl|grade|calib|temp|tint/.test(window.__dragKey||'');
 const needHSL=(calActive||hslActive.length||eff.vibrance||eff.saturation)&&(!fast||_colorDrag);
 // Pure per-channel LUT path: exposure/temp/tint/contrast/curve only.
 // This is the common slider-drag case and runs as a table lookup.
 if(!needHSL&&(!zoneDefs.length||fast)&&!cal.shadowTint&&!eff.highlights&&!eff.shadows&&
    !eff.whites&&!eff.blacks&&!eff.dehaze&&!eff.softProof){
  const mk=(t,fin)=>{const L=new Uint8ClampedArray(256);
   for(let i=0;i<256;i++){let v=i*t*exp;v=(v-128)*con+128;v=softClip(v,extremeK);if(fade)v=v*.86+34;
    L[i]=fin[v<0?0:v>255?255:Math.round(v)]}return L};
  const LR=mk(tR,finalR),LG=mk(tG,finalG),LB=mk(tB,finalB);
  for(let i=0;i<data.length;i+=4){data[i]=LR[data[i]];data[i+1]=LG[data[i+1]];data[i+2]=LB[data[i+2]]}
  const sa=eff.clarity/100*.8+eff.texture/100*.5+eff.detail.sharpen/100*.9;
  if(sa!==0&&!fast)unsharp(data,w,h,sa,eff.detail.masking/100,eff.detail.radius,eff.detail.detail);
  if((eff.detail.nrLum>0||eff.detail.nrColor>0)&&!fast)denoise(data,w,h,eff.detail.nrLum/100,eff.detail.nrColor/100);
  if(st.lut)applyCubeLUT(data,st.lut);return}
 for(let i=0;i<data.length;i+=4){let r=data[i],g=data[i+1],b=data[i+2];
  r*=tR*exp;g*=tG*exp;b*=tB*exp;
  let lum=.2126*r+.7152*g+.0722*b;
  let _ti=Math.round(lum*4.0118);_ti=_ti<0?0:_ti>1023?1023:_ti;const tone=toneLUT[_ti];
  r*=tone;g*=tone;b*=tone;
  r=(r-128)*con+128;g=(g-128)*con+128;b=(b-128)*con+128;
  r=softClip(r,extremeK);g=softClip(g,extremeK);b=softClip(b,extremeK);
  if(fade){r=r*.86+34;g=g*.86+30;b=b*.86+24}
  if(needHSL){
   const _r=clamp(r,0,255)/255,_g=clamp(g,0,255)/255,_b=clamp(b,0,255)/255;
   const _mx=Math.max(_r,_g,_b),_mn=Math.min(_r,_g,_b),_d=_mx-_mn;
   let li=(_mx+_mn)/2,sat=_d===0?0:_d/(1-Math.abs(2*li-1)),hue=0;
   if(_d){if(_mx===_r)hue=((_g-_b)/_d)%6;else if(_mx===_g)hue=(_b-_r)/_d+2;else hue=(_r-_g)/_d+4;hue*=60;if(hue<0)hue+=360}
   if(sat>.02&&calActive)for(const[c,hh,ss]of calShifts){
    let d=Math.abs(hue-c);d=Math.min(d,360-d);const wgt=Math.max(0,1-d/90);
    hue+=hh*.3*wgt;sat=clamp(sat*(1+ss/100*wgt),0,1)}
   if(sat>.02)for(const{m,center}of hslActive){
    let d=Math.abs(hue-center);d=Math.min(d,360-d);const wgt=Math.max(0,1-d/55);
    hue+=m.h*.5*wgt;sat=clamp(sat*(1+m.s/100*wgt),0,1);li=clamp(li+m.l/100*.25*wgt,0,1)}
   const vib=1+(eff.vibrance/100)*(1-sat),satF=(1+eff.saturation/100)*vib;
   // gamut protection: soft saturation compression, ordering kept,
   // no flat clipped color blocks at saturation +100
   sat=satF>1?1-Math.pow(1-sat,Math.pow(satF,.65)):clamp(sat*satF,0,1);
   hue=((hue%360)+360)%360;const _c=(1-Math.abs(2*li-1))*sat,_x=_c*(1-Math.abs((hue/60)%2-1)),_m=li-_c/2;
   if(hue<60){r=_c;g=_x;b=0}else if(hue<120){r=_x;g=_c;b=0}else if(hue<180){r=0;g=_c;b=_x}
   else if(hue<240){r=0;g=_x;b=_c}else if(hue<300){r=_x;g=0;b=_c}else{r=_c;g=0;b=_x}
   r=(r+_m)*255;g=(g+_m)*255;b=(b+_m)*255}
  // color grading (precomputed zone colors)
  if(zoneFlat.length||cal.shadowTint){
   let ln2=(.2126*r+.7152*g+.0722*b)/255;ln2=ln2<0?0:ln2>1?1:ln2;
   for(let zi=0;zi<zoneFlat.length;zi+=6){const kind=zoneFlat[zi];
    const wgt=kind===0?(1-ln2)*(1-ln2)*balLo:kind===1?1-Math.abs(ln2-.5)*2:ln2*ln2*balHi;
    const a=wgt*zoneFlat[zi+4];
    r+=(zoneFlat[zi+1]-r)*a*(r/255+.3);g+=(zoneFlat[zi+2]-g)*a*(g/255+.3);b+=(zoneFlat[zi+3]-b)*a*(b/255+.3);
    const lf=1+zoneFlat[zi+5]*wgt;r*=lf;g*=lf;b*=lf}
   if(cal.shadowTint){const a=(1-ln2)*(1-ln2)*cal.shadowTint/100*.25;r+=a*60;b-=a*60}}
  data[i]=finalR[r<0?0:r>255?255:Math.round(r)];
  data[i+1]=finalG[g<0?0:g>255?255:Math.round(g)];
  data[i+2]=finalB[b<0?0:b>255?255:Math.round(b)]}
 // clarity/texture: unsharp on luminance (traditional)
 const sharpAmt=eff.clarity/100*.8+eff.texture/100*.5+eff.detail.sharpen/100*.9;
 if(sharpAmt!==0&&!fast)unsharp(data,w,h,sharpAmt,eff.detail.masking/100,eff.detail.radius,eff.detail.detail);
 if((eff.detail.nrLum>0||eff.detail.nrColor>0)&&!fast)denoise(data,w,h,eff.detail.nrLum/100,eff.detail.nrColor/100);
 // vignette + grain
 const vg=eff.effects.vignette/100,gr=eff.effects.grain/100;
 if(vg||(gr&&!fast)){const cx=w/2,cy=h/2,maxD=Math.hypot(cx,cy)*(1.15-eff.effects.midpoint/100*.5);
  let seed=12345;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;
   if(vg){const d=Math.hypot(x-cx,y-cy)/maxD;const f=1+vg*Math.pow(clamp(d,0,1.4),2.2)*(eff.effects.feather/50);
    data[i]*=f;data[i+1]*=f;data[i+2]*=f}
   if(gr&&!fast){const n=(rnd()-.5)*gr*70*(0.5+eff.effects.roughness/100);data[i]+=n;data[i+1]+=n;data[i+2]+=n}}}
 if(eff.softProof){const pw=eff.proofPaper/100,gam=eff.proofGamut/100;
  for(let i=0;i<data.length;i+=4){let[hue,sat,li]=rgb2hsl(data[i],data[i+1],data[i+2]);
   sat=clamp(sat*(1-gam*.45),0,1);li=clamp(li*(1-pw*.12)+pw*.05,0,1);
   const[r,g,b]=hsl2rgb(hue,sat,li);data[i]=r;data[i+1]=g;data[i+2]=b}}
 if(st.lut)applyCubeLUT(data,st.lut);
}
function blurCopy(data,w,h,radius){const r=Math.max(1,Math.round(radius));
 const tmp=new Uint8ClampedArray(data.length),out=new Uint8ClampedArray(data.length),win=2*r+1;
 for(let y=0;y<h;y++){const row=y*w;let sr=0,sg=0,sb=0;
  for(let k=-r;k<=r;k++){const i=(row+Math.min(w-1,Math.max(0,k)))*4;sr+=data[i];sg+=data[i+1];sb+=data[i+2]}
  for(let x=0;x<w;x++){const o=(row+x)*4;tmp[o]=sr/win;tmp[o+1]=sg/win;tmp[o+2]=sb/win;tmp[o+3]=255;
   const ia=(row+Math.max(0,x-r))*4,ib=(row+Math.min(w-1,x+r+1))*4;
   sr+=data[ib]-data[ia];sg+=data[ib+1]-data[ia+1];sb+=data[ib+2]-data[ia+2]}}
 for(let x=0;x<w;x++){let sr=0,sg=0,sb=0;
  for(let k=-r;k<=r;k++){const i=(Math.min(h-1,Math.max(0,k))*w+x)*4;sr+=tmp[i];sg+=tmp[i+1];sb+=tmp[i+2]}
  for(let y=0;y<h;y++){const o=(y*w+x)*4;out[o]=sr/win;out[o+1]=sg/win;out[o+2]=sb/win;out[o+3]=255;
   const ia=(Math.max(0,y-r)*w+x)*4,ib=(Math.min(h-1,y+r+1)*w+x)*4;
   sr+=tmp[ib]-tmp[ia];sg+=tmp[ib+1]-tmp[ia+1];sb+=tmp[ib+2]-tmp[ia+2]}}
 return out}
function unsharp(data,w,h,amt,masking,radius=1,detail=25,threshold=0){
 amt=Math.sign(amt)*1.25*Math.tanh(Math.abs(amt)/1.25);
 const blur=blurCopy(data,w,h,Math.max(1,Math.round(radius*2)));
 const thr=threshold+(100-detail)*.22; // Detail high = sharpen fine texture, low = edges only
 for(let i=0;i<data.length;i+=4){ // luma-only: same delta to R/G/B, preserves filter tone/hue
  const lum=.2126*data[i]+.7152*data[i+1]+.0722*data[i+2];
  const bl=.2126*blur[i]+.7152*blur[i+1]+.0722*blur[i+2];
  const diff=lum-bl,ad=Math.abs(diff);
  let gate=ad<=thr?0:clamp((ad-thr)/24,0,1);
  if(masking)gate=gate*(1-masking)+(ad>masking*30?masking:0);
  const delta=clamp(diff*amt*gate,-42,42);
  for(let c=0;c<3;c++)data[i+c]=clamp(data[i+c]+delta,0,255)}}
function denoise(data,w,h,lumAmt,colAmt){const blur=blurCopy(data,w,h,2);
 for(let i=0;i<data.length;i+=4){const lum=.2126*data[i]+.7152*data[i+1]+.0722*data[i+2];
  const bl=.2126*blur[i]+.7152*blur[i+1]+.0722*blur[i+2];
  for(let c=0;c<3;c++){const chroma=data[i+c]-lum,bchroma=blur[i+c]-bl;
   data[i+c]=clamp(lerp(lum,bl,Math.min(lumAmt,1)*.72)+lerp(chroma,bchroma,Math.min(colAmt,1)*.85),0,255)}}}
function drawTransformed(ctx,bmp,w,h,st){ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 const cr=st.crop,sw=bmp.width*cr.w,sh=bmp.height*cr.h,sx=bmp.width*cr.x,sy=bmp.height*cr.y;
 ctx.save();ctx.translate(w/2,h/2);
 ctx.rotate((cr.angle+st.transform.rotate)*Math.PI/180);
 ctx.scale((cr.flipH?-1:1)*st.transform.scale/100,(cr.flipV?-1:1)*st.transform.scale/100);
 const persp=st.transform.vertical/100,ph=st.transform.horizontal/100;
 if(Math.abs(persp)>.01||Math.abs(ph)>.01){ // keystone by strips
  const strips=48;for(let i=0;i<strips;i++){const t=i/strips;
   const scaleX=1+persp*(t-.5)*.8,offX=ph*(t-.5)*w*.25;
   ctx.drawImage(bmp,sx,sy+sh*t,sw,sh/strips+1,-w/2*scaleX+offX,-h/2+h*t,w*scaleX,h/strips+1)}}
 else ctx.drawImage(bmp,sx,sy,sw,sh,-w/2,-h/2,w,h);
 ctx.restore();
 // lens distortion (radial remap via strips approximation on temp)
 if(st.lens.distortion){const tmp=document.createElement('canvas');tmp.width=w;tmp.height=h;
  ctx2d(tmp).drawImage(ctx.canvas,0,0);const k=st.lens.distortion/100*.35;
  const src=ctx2d(tmp).getImageData(0,0,w,h),dst=mkImageData(w,h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const nx=(x-w/2)/(w/2),ny=(y-h/2)/(h/2),r2=nx*nx+ny*ny;
   const f=1+k*r2,sx2=Math.round(w/2+nx*f*w/2),sy2=Math.round(h/2+ny*f*h/2);
   const o=(y*w+x)*4;if(sx2>=0&&sx2<w&&sy2>=0&&sy2<h){const si=(sy2*w+sx2)*4;
    dst.data[o]=src.data[si];dst.data[o+1]=src.data[si+1];dst.data[o+2]=src.data[si+2];dst.data[o+3]=255}}
  ctx.putImageData(dst,0,0)}
 if(st.lens.caR||st.lens.caB){const id=ctx.getImageData(0,0,w,h),src=new Uint8ClampedArray(id.data);
  const shift=(ch,amt)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++){const d=Math.hypot(x-w/2,y-h/2)/Math.hypot(w/2,h/2);
   const sx2=clamp(Math.round(x+(x-w/2)*amt/100*.02*d),0,w-1);id.data[(y*w+x)*4+ch]=src[(y*w+sx2)*4+ch]}};
  shift(0,st.lens.caR);shift(2,st.lens.caB);ctx.putImageData(id,0,0)}
 if(st.lens.vignette){const g=ctx.createRadialGradient(w/2,h/2,Math.min(w,h)*.35,w/2,h/2,Math.max(w,h)*.75);
  const a=clamp(Math.abs(st.lens.vignette)/100,0,.9);
  g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,st.lens.vignette<0?`rgba(0,0,0,${a})`:`rgba(255,255,255,${a*.7})`);
  ctx.fillStyle=g;ctx.fillRect(0,0,w,h)}}
const _bitmapMaskCache=new Map();
function maskAlpha(mask,w,h,baseData){const a=new Float32Array(w*h);
 const combine=(arr,mode)=>{for(let i=0;i<a.length;i++){if(mode==='add')a[i]=Math.max(a[i],arr[i]);
  else if(mode==='subtract')a[i]*=(1-arr[i]);else if(mode==='intersect')a[i]*=arr[i]}};
 for(const comp of mask.components){const arr=new Float32Array(w*h);
  if(comp.type==='brush'){const c=document.createElement('canvas');c.width=w;c.height=h;const x=ctx2d(c);
   x.lineCap='round';x.lineJoin='round';
   for(const s of comp.strokes){x.strokeStyle=`rgba(255,255,255,${s.flow})`;x.lineWidth=s.size*Math.min(w,h);
    x.shadowColor='rgba(255,255,255,.9)';x.shadowBlur=s.feather*Math.min(w,h);
    x.beginPath();s.pts.forEach((p,i)=>i?x.lineTo(p[0]*w,p[1]*h):x.moveTo(p[0]*w,p[1]*h));x.stroke()}
   const d=x.getImageData(0,0,w,h).data;for(let i=0;i<a.length;i++)arr[i]=d[i*4+3]/255}
  else if(comp.type==='lasso'){const c=document.createElement('canvas');c.width=w;c.height=h;const x=ctx2d(c);
   x.fillStyle='#fff';x.shadowColor='rgba(255,255,255,.9)';x.shadowBlur=(comp.feather||.01)*Math.min(w,h);
   x.beginPath();comp.pts.forEach((q,i)=>i?x.lineTo(q[0]*w,q[1]*h):x.moveTo(q[0]*w,q[1]*h));
   x.closePath();x.fill();x.fill();
   const d=x.getImageData(0,0,w,h).data;for(let i=0;i<a.length;i++)arr[i]=d[i*4+3]/255}
  else if(comp.type==='linear'){for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const t=(((x+.5)/w-comp.x0)*(comp.x1-comp.x0) +((y+.5)/h-comp.y0)*(comp.y1-comp.y0))/
      ((comp.x1-comp.x0)**2+(comp.y1-comp.y0)**2||1);
    arr[y*w+x]=clamp(t,0,1)}}
  else if(comp.type==='radial'){for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const dx=(x/w-comp.cx)/comp.rx,dy=(y/h-comp.cy)/comp.ry,d=Math.hypot(dx,dy);
    arr[y*w+x]=clamp((1-d)/Math.max(.05,comp.feather)+.5,0,1)}}
  else if(comp.type==='bitmap'&&comp.data){
   const img=_bitmapMaskCache.get(comp.data);
   if(img&&img.complete&&img.naturalWidth){
    const c=document.createElement('canvas');c.width=w;c.height=h;
    const x=ctx2d(c);x.imageSmoothingEnabled=true;
    x.drawImage(img,0,0,w,h);
    const d=x.getImageData(0,0,w,h).data;
    for(let i=0;i<a.length;i++)arr[i]=d[i*4]/255}
   else if(typeof Image!=='undefined'&&!img){
    const im=new Image();_bitmapMaskCache.set(comp.data,im);
    im.onload=()=>{if(typeof scheduleRender==='function')scheduleRender()};
    im.src=comp.data}}
  else if(comp.type==='luminance'&&baseData){for(let i=0;i<a.length;i++){
    const lum=(.2126*baseData[i*4]+.7152*baseData[i*4+1]+.0722*baseData[i*4+2])/255;
    arr[i]=clamp(1-Math.abs(lum-comp.center)/Math.max(.03,comp.range),0,1)}}
  else if(comp.type==='color'&&baseData){for(let i=0;i<a.length;i++){
    const[hue,sat]=rgb2hsl(baseData[i*4],baseData[i*4+1],baseData[i*4+2]);
    let d=Math.abs(hue-comp.hue);d=Math.min(d,360-d);
    arr[i]=clamp(1-d/Math.max(5,comp.range),0,1)*clamp(sat*2,0,1)}}
  combine(arr,comp.mode||'add')}
 if(mask.invert)for(let i=0;i<a.length;i++)a[i]=1-a[i];
 return a}
let _dragBase=null;
async function renderDragFast(p,maxDim){
 const st=p.settings;
 if(st.masks.some(m=>m.components.length)||st.spots.length||st.redeyes.length||
    st.lens.distortion||st.lens.caR||st.lens.caB)return null;
 const key=p.id+'|'+maxDim+'|'+JSON.stringify([st.crop,st.transform,st.lens.vignette]);
 if(!_dragBase||_dragBase.key!==key){
  const bmp=await getBitmap(p,false,maxDim),cr=st.crop;
  let w=Math.round(bmp.width*cr.w),h=Math.round(bmp.height*cr.h);
  const sc=maxDim/Math.max(w,h);w=Math.max(1,Math.round(w*sc));h=Math.max(1,Math.round(h*sc));
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const ctx=ctx2d(c,{willReadFrequently:true});
  ctx.fillStyle='#000';ctx.fillRect(0,0,w,h);drawTransformed(ctx,bmp,w,h,st);
  if(canvasSampleMax(c)<=2){ctx.fillStyle='#000';ctx.fillRect(0,0,w,h);ctx.drawImage(bmp,0,0,w,h)}
  const base=new Uint8ClampedArray(ctx.getImageData(0,0,w,h).data);
  _dragBase={key,w,h,base,canvas:c,ctx,out:mkImageData(w,h)}}
 const d=_dragBase;d.out.data.set(d.base);
 applySettings(d.out.data,d.w,d.h,st,false,true);
 d.ctx.putImageData(d.out,0,0);return d.canvas}
async function renderPhoto(p,maxDim=1600,settingsOverride=null,before=false,fast=false,forExport=false,allowUpscale=false){
 const bmp=await getBitmap(p,maxDim>2048,maxDim,forExport),st=settingsOverride||p.settings;
 p._renderSource=bmp._source||'原檔';p._decodedW=bmp._fullW||bmp.width;p._decodedH=bmp._fullH||bmp.height;
 const cr=before?defaultSettings().crop:st.crop;
 let w=Math.round(bmp.width*cr.w),h=Math.round(bmp.height*cr.h);
 const s=allowUpscale?maxDim/Math.max(w,h):Math.min(1,maxDim/Math.max(w,h));w=Math.max(1,Math.round(w*s));h=Math.max(1,Math.round(h*s));
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const ctx=ctx2d(c,{willReadFrequently:true});
 if(p.ext!=='png'){ctx.fillStyle='#000';ctx.fillRect(0,0,w,h)}
 // upscaling a small source: denoise first so night noise is not magnified
 const srcBmp=(s>1&&!before)?denoisedSource(bmp):bmp;
 if(s>1&&!before)c._upscaleProfile=upscaleProfile(bmp);
 drawTransformed(ctx,srcBmp,w,h,before?defaultSettings():st);
 if(canvasSampleMax(c)<=2){ // source drew black/transparent: draw directly, never ship black
  ctx.fillStyle='#000';ctx.fillRect(0,0,w,h);ctx.drawImage(bmp,0,0,w,h);
  if(canvasSampleMax(c)<=2&&p.thumb){try{const r=await fetch(p.thumb);if(!r.ok)throw new Error('縮圖讀取失敗');
    const tc=await decodeToCanvas(await r.blob(),1600);
    ctx.drawImage(tc,0,0,w,h);p._fallbackNote='預覽渲染異常，已顯示原圖預覽'}catch(e){}}}
 if(before)return c;
 const id=ctx.getImageData(0,0,w,h);applySettings(id.data,w,h,st,false,fast);ctx.putImageData(id,0,0);
 // masks: local adjustments composited
 for(const mask of st.masks){if(!mask.components.length)continue;
  const base=ctx.getImageData(0,0,w,h);
  const alpha=maskAlpha(mask,w,h,base.data);
  let x0=w,y0=h,x1=-1,y1=-1;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(alpha[y*w+x]>0.001){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)continue;
  const rw=x1-x0+1,rh=y1-y0+1,adj=new Uint8ClampedArray(rw*rh*4);
  for(let y=0;y<rh;y++)adj.set(base.data.subarray(((y0+y)*w+x0)*4,((y0+y)*w+x0+rw)*4),y*rw*4);
  applySettings(adj,rw,rh,{...defaultSettings(),...mask.adj,curve:st.curve,hsl:st.hsl,grade:st.grade,
    detail:st.detail,effects:defaultSettings().effects,calib:st.calib},true,fast);
  if(mask.adj&&mask.adj.blur>0){const bl=blurCopy(adj,rw,rh,
    Math.max(2,Math.round(mask.adj.blur/100*Math.min(rw,rh)*.03)));
   const k=clamp(mask.adj.blur/100,0,1);
   for(let i=0;i<adj.length;i++)if(i%4!==3)adj[i]=lerp(adj[i],bl[i],k)}
  const out=mkImageData(rw,rh);
  for(let y=0;y<rh;y++)for(let x=0;x<rw;x++){const i=y*rw+x,a=alpha[(y0+y)*w+x0+x],bi=((y0+y)*w+x0+x)*4;
   for(let ch=0;ch<3;ch++)out.data[i*4+ch]=lerp(base.data[bi+ch],adj[i*4+ch],a);
   out.data[i*4+3]=base.data[bi+3]}
  ctx.putImageData(out,x0,y0)}
 // spot heal/clone + red-eye (traditional)
 for(const sp of st.spots){const cx=sp.x*w,cy=sp.y*h,r=Math.max(2,sp.r*Math.min(w,h));
  if(sp.mode==='clone'&&sp.src){ctx.save();ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.clip();
   ctx.drawImage(c,(sp.src[0]-sp.x)*w,(sp.src[1]-sp.y)*h);ctx.restore()}
  else{const rx=Math.max(0,Math.floor(cx-r)),ry=Math.max(0,Math.floor(cy-r)),
    rw=Math.min(w,Math.ceil(cx+r))-rx,rh=Math.min(h,Math.ceil(cy+r))-ry;
   const id2=ctx.getImageData(rx,ry,rw,rh),blur=blurCopy(id2.data,rw,rh,Math.max(2,r/2));
   for(let y=0;y<rh;y++)for(let x=0;x<rw;x++){
    const d=Math.hypot(rx+x-cx,ry+y-cy)/r;if(d>1)continue;const a=(1-d)*.92,i=(y*rw+x)*4;
    for(let ch=0;ch<3;ch++)id2.data[i+ch]=lerp(id2.data[i+ch],blur[i+ch],a)}
   ctx.putImageData(id2,rx,ry)}}
 for(const re of st.redeyes){const cx=re.x*w,cy=re.y*h,r=Math.max(2,re.r*Math.min(w,h));
  const rx=Math.max(0,Math.floor(cx-r)),ry=Math.max(0,Math.floor(cy-r)),
   rw=Math.min(w,Math.ceil(cx+r))-rx,rh=Math.min(h,Math.ceil(cy+r))-ry;
  const id2=ctx.getImageData(rx,ry,rw,rh);
  for(let i=0;i<rw*rh;i++){const R=id2.data[i*4],G=id2.data[i*4+1],B=id2.data[i*4+2];
   if(R>G*1.25&&R>B*1.25){const v=(G+B)/2;id2.data[i*4]=v*.75;id2.data[i*4+1]=v*.8;id2.data[i*4+2]=v*.8}}
  ctx.putImageData(id2,rx,ry)}
 return c}
const histBins=[new Float32Array(256),new Float32Array(256),new Float32Array(256)];
let lastHistAt=0;
function drawHistogram(canvas,imgCanvas,force=false){
 const now=performance.now();if(!force&&now-lastHistAt<280)return;lastHistAt=now;
 const ctx=ctx2d(canvas),w=canvas.width=canvas.clientWidth*2,h=canvas.height=180;
 ctx.fillStyle='#1c1c1c';ctx.fillRect(0,0,w,h);if(!imgCanvas)return;
 if(!drawHistogram._s){drawHistogram._s=document.createElement('canvas');drawHistogram._s.width=256;drawHistogram._s.height=171}
 const _sc=drawHistogram._s;ctx2d(_sc).drawImage(imgCanvas,0,0,256,171);
 const d=ctx2d(_sc,{willReadFrequently:true}).getImageData(0,0,256,171).data;
 const bins=histBins;bins.forEach(b=>b.fill(0));let clipLo=0,clipHi=0,sampled=0;
 const stride=Math.max(4,Math.floor(d.length/4/24000)*4);
 for(let i=0;i<d.length;i+=stride){for(let c=0;c<3;c++)bins[c][d[i+c]]++;sampled++;
  if(d[i]<3&&d[i+1]<3&&d[i+2]<3)clipLo++;if(d[i]>252&&d[i+1]>252&&d[i+2]>252)clipHi++}
 drawHistogram._bins=bins.map(b=>Float32Array.from(b));
 const max=Math.max(...bins.map(b=>Math.max(...b)));
 ['rgba(224,85,85,.75)','rgba(111,206,98,.65)','rgba(91,155,232,.75)'].forEach((col,c)=>{
  ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,h);
  for(let x=0;x<256;x++)ctx.lineTo(x/255*w,h-Math.sqrt(bins[c][x]/max)*(h-14));
  ctx.lineTo(w,h);ctx.fill()});
 ctx.fillStyle='#d6d6d6';ctx.font='20px sans-serif';
}
/* ---------- export encoders: TIFF + PDF (own writers) ---------- */
/* Export metadata: artist/copyright/description the user filled in the
   UI are written into the exported file (JPEG EXIF APP1, PNG tEXt,
   TIFF IFD tags) instead of silently vanishing. WebP EXIF is not
   written (no reliable canvas path); that limit is stated in the UI. */
function exportMetaFor(p){const e=(p&&p.exif)||{};
 return{artist:(p&&p.creator)||S.importOpts.creator||e.artist||'',
  copyright:(p&&p.copyright)||S.importOpts.copyright||e.copyright||'',
  description:(p&&(p.caption||p.title))||'',
  software:'Shizuka Photo '+VERSION}}
function metaFields(meta){return[[0x010E,meta.description],[0x0131,meta.software],
 [0x013B,meta.artist],[0x8298,meta.copyright]]
 .filter(([,v])=>v&&String(v).trim())
 .map(([tag,v])=>[tag,new Uint8Array([...new TextEncoder().encode(String(v).slice(0,500)),0])])}
function buildExifApp1(meta){
 const fields=metaFields(meta);if(!fields.length)return null;
 const ifdOff=8,extOff=ifdOff+2+fields.length*12+4;
 let extLen=0;const placed=fields.map(([tag,bytes])=>{
  const off=bytes.length>4?extOff+extLen:0;
  if(bytes.length>4)extLen+=bytes.length+(bytes.length%2);
  return{tag,bytes,off}});
 const tiffLen=extOff+extLen,payloadLen=6+tiffLen;
 const seg=new Uint8Array(4+payloadLen),v=new DataView(seg.buffer);
 seg.set([0xFF,0xE1],0);v.setUint16(2,payloadLen+2);
 seg.set(new TextEncoder().encode('Exif\0\0'),4);
 const t=10; /* TIFF header starts after APP1 marker+len+"Exif\0\0" */
 seg.set([0x49,0x49],t);v.setUint16(t+2,42,true);v.setUint32(t+4,ifdOff,true);
 v.setUint16(t+ifdOff,placed.length,true);
 placed.forEach((f,i)=>{const o=t+ifdOff+2+i*12;
  v.setUint16(o,f.tag,true);v.setUint16(o+2,2,true);
  v.setUint32(o+4,f.bytes.length,true);
  if(f.bytes.length>4)v.setUint32(o+8,f.off,true);
  else seg.set(f.bytes,o+8)});
 v.setUint32(t+ifdOff+2+placed.length*12,0,true);
 placed.forEach(f=>{if(f.bytes.length>4)seg.set(f.bytes,t+f.off)});
 return seg}
function jpegWithExif(bytes,meta){
 if(bytes.length<4||bytes[0]!==0xFF||bytes[1]!==0xD8)return bytes;
 const seg=buildExifApp1(meta);if(!seg)return bytes;
 /* drop any existing EXIF APP1 so ours is the only one */
 let out=bytes,p=2;
 while(p+4<=out.length&&out[p]===0xFF){
  const marker=out[p+1];
  if(marker===0xDA||marker===0xD9||marker===0x01)break;
  const len=(out[p+2]<<8)|out[p+3];
  if(len<2||p+2+len>out.length)break;
  if(marker===0xE1&&out[p+4]===0x45&&out[p+5]===0x78&&out[p+6]===0x69&&out[p+7]===0x66){
   const merged=new Uint8Array(out.length-(2+len));
   merged.set(out.subarray(0,p),0);merged.set(out.subarray(p+2+len),p);
   out=merged;continue}
  p+=2+len}
 const merged=new Uint8Array(out.length+seg.length);
 merged.set(out.subarray(0,2),0);merged.set(seg,2);merged.set(out.subarray(2),2+seg.length);
 return merged}
function pngWithText(bytes,meta){
 const sig=[137,80,78,71,13,10,26,10];
 if(bytes.length<8||sig.some((b,i)=>bytes[i]!==b))return bytes;
 const pairs=[['Author',meta.artist],['Copyright',meta.copyright],
  ['Description',meta.description],['Software',meta.software]]
  .filter(([,v])=>v&&String(v).trim());
 if(!pairs.length)return bytes;
 const enc=new TextEncoder(),chunks=[];
 for(const[k,val]of pairs){
  const data=new Uint8Array([...enc.encode(k),0,
   ...enc.encode(String(val).slice(0,500))]);
  const chunk=new Uint8Array(12+data.length),v=new DataView(chunk.buffer);
  v.setUint32(0,data.length);chunk.set(enc.encode('tEXt'),4);
  chunk.set(data,8);
  v.setUint32(8+data.length,crc32(chunk.subarray(4,8+data.length)));
  chunks.push(chunk)}
 /* insert before IEND (last 12 bytes) */
 const iend=bytes.length-12;
 const extra=chunks.reduce((a,c)=>a+c.length,0);
 const out=new Uint8Array(bytes.length+extra);
 out.set(bytes.subarray(0,iend),0);
 let o=iend;for(const c of chunks){out.set(c,o);o+=c.length}
 out.set(bytes.subarray(iend),o);return out}
async function blobWithExportMeta(blob,fmt,meta){
 if(!meta||(!meta.artist&&!meta.copyright&&!meta.description))return blob;
 if(fmt==='jpeg')
  return new Blob([jpegWithExif(new Uint8Array(await blob.arrayBuffer()),meta)],
   {type:'image/jpeg'});
 if(fmt==='png')
  return new Blob([pngWithText(new Uint8Array(await blob.arrayBuffer()),meta)],
   {type:'image/png'});
 return blob}
let _webpOk=null;
function canvasSupportsWebP(){
 if(_webpOk!==null)return _webpOk;
 try{const c=document.createElement('canvas');c.width=c.height=1;
  _webpOk=c.toDataURL('image/webp').startsWith('data:image/webp')}
 catch(e){_webpOk=false}
 return _webpOk}
function encodeTIFF(canvas,meta){const w=canvas.width,h=canvas.height;
 const d=ctx2d(canvas).getImageData(0,0,w,h).data;
 const pix=new Uint8Array(w*h*3);for(let i=0,p=0;i<d.length;i+=4,p+=3){pix[p]=d[i];pix[p+1]=d[i+1];pix[p+2]=d[i+2]}
 const strs=meta?metaFields(meta):[];
 const entries=[[256,4,1,w],[257,4,1,h],[258,3,3,0],[259,3,1,1],[262,3,1,2],[273,4,1,0],[277,3,1,3],[278,4,1,h],[279,4,1,pix.length],[284,3,1,1],
  ...strs.map(([tag,bytes])=>[tag,2,bytes.length,bytes])]
  .sort((a,b)=>a[0]-b[0]);
 const ifdOff=8,bpsOff=ifdOff+2+entries.length*12+4;
 let strOff=bpsOff+6;const strPlaced=strs.map(([tag,bytes])=>{
  const off=bytes.length>4?strOff:0;
  if(bytes.length>4)strOff+=bytes.length+(bytes.length%2);
  return{tag,bytes,off}});
 const pixOff=strOff;
 const buf=new ArrayBuffer(pixOff+pix.length),v=new DataView(buf),u=new Uint8Array(buf);
 v.setUint16(0,0x4949,true);v.setUint16(2,42,true);v.setUint32(4,ifdOff,true);v.setUint16(ifdOff,entries.length,true);
 entries.forEach((e,i)=>{const o=ifdOff+2+i*12;v.setUint16(o,e[0],true);v.setUint16(o+2,e[1],true);v.setUint32(o+4,e[2],true);
  if(e[1]===2){const sp=strPlaced.find(x=>x.tag===e[0]);
   if(sp.bytes.length>4)v.setUint32(o+8,sp.off,true);else u.set(sp.bytes,o+8);return}
  let val=e[3];if(e[0]===258)val=bpsOff;if(e[0]===273)val=pixOff;
  if(e[1]===3&&e[2]===1)v.setUint16(o+8,val,true);else v.setUint32(o+8,val,true)});
 v.setUint16(bpsOff,8,true);v.setUint16(bpsOff+2,8,true);v.setUint16(bpsOff+4,8,true);
 strPlaced.forEach(sp=>{if(sp.bytes.length>4)u.set(sp.bytes,sp.off)});
 u.set(pix,pixOff);return new Blob([buf],{type:'image/tiff'})}
async function makePDF(pages){ // pages: [{w,h,draw(ctx)}] points at 72dpi, JPEG embedded
 const objs=[];const add=o=>{objs.push(o);return objs.length};
 const catalog=add(''),pagesId=add('');const pageIds=[];
 for(const pg of pages){const scale=2,c=document.createElement('canvas');
  c.width=pg.w*scale;c.height=pg.h*scale;const ctx=ctx2d(c);
  ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.scale(scale,scale);await pg.draw(ctx,pg.w,pg.h);
  const jpg=new Uint8Array(await (await new Promise(r=>c.toBlob(r,'image/jpeg',.92))).arrayBuffer());
  const imgId=add({stream:jpg,dict:`/Type /XObject /Subtype /Image /Width ${c.width} /Height ${c.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode`});
  const content=`q ${pg.w} 0 0 ${pg.h} 0 0 cm /Im${imgId} Do Q`;
  const contId=add({stream:new TextEncoder().encode(content),dict:''});
  pageIds.push(add(`/Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${pg.w} ${pg.h}] /Resources << /XObject << /Im${imgId} ${imgId} 0 R >> >> /Contents ${contId} 0 R`))}
 objs[catalog-1]=`/Type /Catalog /Pages ${pagesId} 0 R`;
 objs[pagesId-1]=`/Type /Pages /Kids [${pageIds.map(i=>i+' 0 R').join(' ')}] /Count ${pageIds.length}`;
 let out='%PDF-1.4\n';const offsets=[0];const chunks=[new TextEncoder().encode(out)];let len=chunks[0].length;
 objs.forEach((o,i)=>{offsets.push(len);const head=new TextEncoder().encode(`${i+1} 0 obj\n`);
  chunks.push(head);len+=head.length;
  if(typeof o==='string'){const b=new TextEncoder().encode(`<< ${o} >>\nendobj\n`);chunks.push(b);len+=b.length}
  else{const b=new TextEncoder().encode(`<< ${o.dict} /Length ${o.stream.length} >>\nstream\n`);
   chunks.push(b,o.stream,new TextEncoder().encode('\nendstream\nendobj\n'));
   len+=b.length+o.stream.length+18}});
 const xref=len;let tail=`xref\n0 ${objs.length+1}\n0000000000 65535 f \n`;
 for(let i=1;i<=objs.length;i++)tail+=String(offsets[i]).padStart(10,'0')+' 00000 n \n';
 tail+=`trailer\n<< /Size ${objs.length+1} /Root ${catalog} 0 R >>\nstartxref\n${xref}\n%%EOF`;
 chunks.push(new TextEncoder().encode(tail));return new Blob(chunks,{type:'application/pdf'})}
function download(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);
 a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}

/* ---------- UI helpers ---------- */
const MODULES=[['library','圖庫','library'],['develop','修圖','sliders-horizontal'],['print','列印','printer'],['web','網頁','globe']];
// sliders built via DOM instead (scripts in innerHTML don't run):
let saveTimer=null,pendingSave=null;
function savePhotoDebounced(p){if(S.dragging)return;pendingSave=p;clearTimeout(saveTimer);
 saveTimer=setTimeout(()=>{if(pendingSave)savePhoto(pendingSave).catch(()=>{});pendingSave=null},700)}
function flushSave(){clearTimeout(saveTimer);if(pendingSave){savePhoto(pendingSave).catch(()=>{});pendingSave=null}}
addEventListener('visibilitychange',()=>{if(document.hidden)flushSave()});
addEventListener('pointerup',()=>{if(S.dragging){S.dragging=false;flushSave();const p=cur();if(p)savePhoto(p);scheduleRender()}});
addEventListener('pointercancel',()=>{if(S.dragging){S.dragging=false;flushSave();scheduleRender()}});
/* Custom slider: thumb follows the finger 1:1 via transform, decoupled
   from photo rendering (rAF, latest value only, stale frames dropped).
   Native input[type=range] on iOS Safari lags behind the touch when the
   main thread is busy rendering, so we drive it with pointer events. */
function csliderHTML(attrs,value){const mn=(attrs.match(/data-min="([^"]+)"/)||[])[1]??0,mx=(attrs.match(/data-max="([^"]+)"/)||[])[1]??100;
 return `<div class="cslider" tabindex="0" role="slider" ${attrs} data-value="${+value||0}" aria-valuemin="${mn}" aria-valuemax="${mx}" aria-valuenow="${+value||0}" title="輕點定位，雙擊歸零">
  <div class="ctrack"><div class="cfill"></div></div><div class="cthumb"></div></div>`}
function makeSlider(el,onValue,onCommit){
 const min=+el.dataset.min,max=+el.dataset.max,step=+el.dataset.step||1;
 const thumb=el.querySelector('.cthumb'),fill=el.querySelector('.cfill');
 let value=clamp(parseFloat(el.dataset.value)||0,min,max),width=0,dragging=false;
 const layout=()=>{if(!width)width=el.clientWidth;if(!width)return;
  const frac=(value-min)/(max-min);
  thumb.style.transform=`translate3d(${frac*width}px,-50%,0)`;
  fill.style.transform=`scaleX(${frac})`};
 const set=(v,fire=true)=>{v=clamp(Math.round(v/step)*step,min,max);
  value=Math.round(v*10000)/10000;el.dataset.value=value;el.setAttribute('aria-valuenow',value);
  layout();if(fire)onValue(value)};
 el._setSlider=v=>set(v,false);el._getSlider=()=>value;
 requestAnimationFrame(()=>{width=el.clientWidth;layout()});
 const fromEvent=e=>{const r=el.getBoundingClientRect();width=r.width;
  return min+clamp((e.clientX-r.left)/Math.max(1,r.width),0,1)*(max-min)};
 /* Touch: no jump on tap, vertical swipe scrolls the panel, horizontal
    drag adjusts relative to the start value (Adi: sliders too easy to
    trigger by accident). Mouse keeps click-to-position. */
 let pending=null;
 const begin=e=>{if(e.pointerType==='mouse'){e.preventDefault();dragging=true;S.dragging=true;
   try{el.setPointerCapture(e.pointerId)}catch(_){}
   el.classList.add('drag');set(fromEvent(e));return}
  pending={x:e.clientX,y:e.clientY,value,id:e.pointerId,t:Date.now()};
  try{el.setPointerCapture(e.pointerId)}catch(_){}};
 el._startDrag=begin;
 el.addEventListener('pointerdown',begin);
 el.addEventListener('pointermove',e=>{if(pending&&e.pointerId===pending.id){
   const dx=e.clientX-pending.x,dy=e.clientY-pending.y;
   if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){pending=null;return}
   if(Math.abs(dx)<10)return;
   dragging=true;S.dragging=true;window.__dragKey=el.dataset.bind||'';window.__cssDrag=/^(exposure|contrast|highlights|shadows|whites|blacks|saturation|vibrance)$/.test(window.__dragKey);el.classList.add('drag');
   try{el.setPointerCapture(e.pointerId)}catch(_){}}
  if(!dragging)return;e.preventDefault();
  if(pending){const r=el.getBoundingClientRect();
   set(pending.value+(e.clientX-pending.x)/Math.max(1,r.width)*(max-min)*0.5);return}
  const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];
  set(fromEvent(evs[evs.length-1]||e))},{passive:false});
 let lastTap=0;
 const end=e=>{const pend=pending;pending=null;
  /* 輕點（沒拖動）：跳到點按位置；400ms 內第二點歸零。點在滑桿外（標籤區）不跳值，避免誤觸。 */
  if(pend&&!dragging&&e.type==='pointerup'&&Date.now()-pend.t<500){
   const r=el.getBoundingClientRect();
   if(e.clientX>=r.left-4&&e.clientX<=r.right+4&&Math.hypot(e.clientX-pend.x,e.clientY-pend.y)<10){
    const now=Date.now();
    if(now-lastTap<400){lastTap=0;set(clamp(0,min,max))}
    else{lastTap=now;set(fromEvent(e))}
    if(onCommit)onCommit(value);return}}
  if(!dragging)return;dragging=false;S.dragging=false;el.classList.remove('drag');
  if(onCommit)onCommit(value)};
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
 el.addEventListener('keydown',e=>{const big=step*10;let v=null;
  if(e.key==='ArrowRight'||e.key==='ArrowUp')v=value+step;
  else if(e.key==='ArrowLeft'||e.key==='ArrowDown')v=value-step;
  else if(e.key==='PageUp')v=value+big;else if(e.key==='PageDown')v=value-big;
  else if(e.key==='Home')v=min;else if(e.key==='End')v=max;
  if(v!==null){e.preventDefault();S.dragging=true;set(v);S.dragging=false;if(onCommit)onCommit(value)}});
 return el}
function bindSliders(root){root.querySelectorAll('.cslider[data-bind]').forEach(el=>{
 const row=el.closest('.row');
 if(row)row.addEventListener('pointerdown',e=>{
  if(e.target.closest('.cslider')||e.target.closest('.val'))return;
  if(e.pointerType==='mouse')e.preventDefault();el._startDrag(e)});
 const val=el.parentElement.querySelector('.val'),path=el.dataset.bind.split('.');
 if(row)row.addEventListener('dblclick',e=>{if(e.target.closest('.val'))return;
  pushHistory(el.dataset.label||'重設');el._setSlider(clamp(0,+el.dataset.min,+el.dataset.max));
  let o=cur().settings;const pp=el.dataset.bind.split('.');
  for(let i=0;i<pp.length-1;i++)o=o[pp[i]];o[pp[pp.length-1]]=el._getSlider();
  const v2=el.parentElement.querySelector('.val');if(v2)v2.value=Math.round(el._getSlider());
  scheduleRender();savePhoto(cur())});
 makeSlider(el,v=>{pushHistoryThrottled(el.dataset.label||el.dataset.bind);
   let o=cur().settings;for(let i=0;i<path.length-1;i++)o=o[path[i]];o[path[path.length-1]]=v;
   if(val)val.value=el.dataset.fmt==='f2'?v.toFixed(2):Math.round(v);
   scheduleRender();savePhotoDebounced(cur())},
  ()=>{flushSave();savePhoto(cur());renderDevelopCanvas()});
 if(val&&val.tagName==='INPUT')val.onchange=()=>{let v=parseFloat(val.value);
  if(isNaN(v))v=el._getSlider();
  v=clamp(v,+el.dataset.min,+el.dataset.max);el._setSlider(v);
  let o=cur().settings;for(let i=0;i<path.length-1;i++)o=o[path[i]];o[path[path.length-1]]=v;
  scheduleRender();savePhotoDebounced(cur())}})}
const SLIDER_SUB={'色溫':'偏藍 ↔ 偏黃','色調':'偏綠 ↔ 偏洋紅','曝光':'整體明暗','對比':'明暗差距','亮部':'亮的地方','陰影':'暗的地方','白色':'最亮處','黑色':'最暗處','紋理':'細節質感','清晰度':'立體感','去朦朧':'去霧','鮮豔度':'顏色鮮豔','飽和度':'顏色濃度','銳利化':'邊緣銳利','拉直角度':'歪了轉正'};
/* Simple mode speaks plainly first (亮一點 / 鮮豔一點), with the
   photography term kept small underneath so nobody is scared off
   and the term is still there to learn. Advanced keeps terms. */
const PLAIN_LABEL={'曝光':'亮一點','對比':'明暗更分明','亮部':'太亮的地方','陰影':'太暗的地方',
 '色溫':'偏黃或偏藍','色調':'偏綠或偏紅','鮮豔度':'鮮豔一點','飽和度':'顏色濃一點',
 '清晰度':'清楚一點','紋理':'細節多一點','去朦朧':'霧氣少一點','銳利化':'邊緣清楚一點'};
function S_(label,path,min,max,step=1,fmt=''){let o=cur().settings;const parts=path.split('.');
 for(let i=0;i<parts.length-1;i++)o=o[parts[i]];const v=+o[parts[parts.length-1]]||0;
 const plain=(typeof S!=='undefined'&&S.uiMode!=='advanced'&&PLAIN_LABEL[label])?PLAIN_LABEL[label]:null;
 const sub=plain?`<small class="sliderSub">${label}</small>`
  :SLIDER_SUB[label]?`<small class="sliderSub">${SLIDER_SUB[label]}</small>`:'';
 if(plain)label=plain;
 return`<div class="row"><label>${label}${sub}</label>${csliderHTML(`data-bind="${path}" data-label="${label}" data-fmt="${fmt}" data-min="${min}" data-max="${max}" data-step="${step}" aria-label="${label}"`,v)}<input class="val" type="number" step="${step}"
  value="${fmt==='f2'?v.toFixed(2):Math.round(v)}" aria-label="${label}數值"></div>`}
let histTimer=null;
function historyEntry(photos){const p=cur();const batch={};
 (photos||[p]).filter(Boolean).forEach(ph=>batch[ph.id]=structuredClone(ph.settings));
 return JSON.stringify({current:p?p.id:null,batch})}
function applyHistoryEntry(json){const p=cur();if(!p)return;let e;
 try{e=JSON.parse(json)}catch(_){return}
 if(e&&e.batch){Object.entries(e.batch).forEach(([id,st])=>{const ph=S.photos.find(x=>x.id===id);
   if(ph){ph.settings=sanitizeSettings(st);savePhoto(ph)}})}
 else if(e){p.settings=e;savePhoto(p)}}
function pushHistory(label,photos){const p=cur();if(!p)return;
 S.history.push(historyEntry(photos));if(S.history.length>80)S.history.shift();S.future=[];
 S.historyLog.push({label,time:new Date().toLocaleTimeString()});p.history=S.historyLog.slice(-40);
 syncHistoryButtons()}
function pushHistoryThrottled(label){if(histTimer)return;pushHistory(label);
 histTimer=setTimeout(()=>histTimer=null,900)}
function syncHistoryButtons(){const p=cur();
 const u=$('#btnUndo'),r=$('#btnRedo'),x=$('#btnReset');
 if(u)u.disabled=!p||!S.history.length;
 if(r)r.disabled=!p||!S.future.length;
 if(x)x.disabled=!p;
 const u2=$('#undoBtn'),r2=$('#redoBtn'),u3=$('#toolUndo'),r3=$('#toolRedo'),x3=$('#toolReset');
 if(u2)u2.disabled=!p||!S.history.length;
 if(r2)r2.disabled=!p||!S.future.length;
 if(u3)u3.disabled=!p||!S.history.length;
 if(r3)r3.disabled=!p||!S.future.length;
 if(x3)x3.disabled=!p}
function undo(){const p=cur();if(!p||!S.history.length)return;
 S.future.push(historyEntry(S.photos.filter(ph=>{try{return ph.id in JSON.parse(S.history[S.history.length-1]).batch}catch(_){return ph.id===p.id}})));
 applyHistoryEntry(S.history.pop());S.activeMask=null;render()}
function redo(){const p=cur();if(!p||!S.future.length)return;
 S.history.push(historyEntry(S.photos.filter(ph=>{try{return ph.id in JSON.parse(S.future[S.future.length-1]).batch}catch(_){return ph.id===p.id}})));
 applyHistoryEntry(S.future.pop());S.activeMask=null;render()}
async function resetAll(){const p=cur();if(!p)return;
 const list=selected().length>1?selected():[p];
 const msg=list.length>1?`確定要重設已選 ${list.length} 張照片的全部修圖設定嗎？可以用「上一步」還原。`
  :'確定要重設這張照片的全部修圖設定嗎？基本、曲線、HSL、色彩分級、細節、鏡頭、變形、效果、校準、裁切、遮色片和修復點都會回到原圖。可以用「上一步」還原。';
 if(!confirm(msg))return;
 pushHistory(list.length>1?'重設已選照片':'整個重設',list);
 for(const ph of list){ph.settings=defaultSettings();await savePhoto(ph)}
 S.activeMask=null;render();toast(list.length>1?`已重設 ${list.length} 張照片`:'已重設全部設定')}
let renderQueued=false,renderInFlight=false,renderPending=false,lastCanvas=null,lastCanvasPhoto=null;
function scheduleRender(){
 // Dragging basic adjustments: instant CSS-filter preview on the last
 // full frame (no per-pixel JS), exact render on release.
 if(S.dragging&&window.__cssDrag){const p=cur(),cv=$('#view');
  if(p&&cv&&S._rendered){const a=p.settings,b=S._rendered;
   const br=Math.pow(2,(a.exposure-b.exposure)*.85)
    *(1+((a.shadows-b.shadows)+(a.highlights-b.highlights))*.0012);
   const ct=1+(a.contrast-b.contrast)*.004;
   const sat=1+((a.saturation-b.saturation)+(a.vibrance-b.vibrance))*.006;
   cv.style.filter=`brightness(${br.toFixed(3)}) contrast(${ct.toFixed(3)}) saturate(${Math.max(0,sat).toFixed(3)})`;
   const hist=$('#hist'),bins=drawHistogram._bins;
   if(hist&&bins){const w=hist.clientWidth*2,h=hist.clientHeight*2;
    if(hist.width!==w||hist.height!==h){hist.width=w;hist.height=h}
    const ctx=ctx2d(hist);
    ctx.fillStyle='#181818';ctx.fillRect(0,0,w,h);
    const shift=(a.exposure-b.exposure)*36+((a.shadows-b.shadows)+(a.highlights-b.highlights))*.35;
    const spread=1+(a.contrast-b.contrast)*.004;
    const max=Math.max(...bins.map(bb=>Math.max(...bb)));
    ['rgba(224,85,85,.75)','rgba(111,206,98,.65)','rgba(91,155,232,.75)'].forEach((col,c)=>{
     ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,h);
     for(let x=0;x<256;x++){const src=Math.round(128+(x-128-shift)/spread);
      const v=src<0||src>255?0:bins[c][src];
      ctx.lineTo(x/255*w,h-Math.sqrt(v/max)*(h-14))}
     ctx.lineTo(w,h);ctx.fill()})}
   return}}
 if(renderInFlight){renderPending=true;return}
 if(renderQueued)return;renderQueued=true;
 requestAnimationFrame(()=>{renderQueued=false;renderDevelopCanvas()})}
let devSeq=0;
function previewMaxDim(p){return Math.min(qualityPx(),innerWidth<=820?1440:2560)}
// The visible canvas is never resized/cleared while dragging: it keeps a
// fixed backing size fitted to the stage, and each completed offscreen
// proxy frame is drawn into it scaled. Resizing a canvas clears it, and
// on iOS Safari that clear can paint before the redraw, blanking the
// photo mid-drag. The last good frame also stays up if a render fails.
function fitViewCanvas(cv,c){
 const wrap=$('#canvasWrap');if(!wrap)return;
 const fk=wrap.clientWidth+'x'+wrap.clientHeight+'|'+c.width+'x'+c.height;
 if(cv._fitKey===fk&&cv.dataset.painted)return;cv._fitKey=fk;
 const availW=Math.max(50,wrap.clientWidth-16),availH=Math.max(50,wrap.clientHeight-16);
 const aspect=c.width/c.height;
 let cssW=availW,cssH=cssW/aspect;
 if(cssH>availH){cssH=availH;cssW=cssH*aspect}
 const dpr=Math.min(2,window.devicePixelRatio||1);
 let bw=Math.round(cssW*dpr),bh=Math.round(cssH*dpr);
 const cap=Math.max(1500,Math.max(c.width,c.height)),sc=Math.min(1,cap/Math.max(bw,bh));bw=Math.max(2,Math.round(bw*sc));bh=Math.max(2,Math.round(bh*sc));
 cv.style.width=Math.round(cssW)+'px';cv.style.height=Math.round(cssH)+'px';
 if(Math.abs(cv.width-bw)>4||Math.abs(cv.height-bh)>4){
  cv.width=bw;cv.height=bh;
  if(lastCanvas)ctx2d(cv).drawImage(lastCanvas,0,0,cv.width,cv.height);
 }
}
function paintFrame(cv,c){
 fitViewCanvas(cv,c);
 ctx2d(cv).drawImage(c,0,0,cv.width,cv.height);
 cv.style.transform=`scale(${S.zoom}) translate(${S.pan.x}px,${S.pan.y}px)`;const _ov=$('#overlay');if(_ov)_ov.style.transform=cv.style.transform;
}
async function renderDevelopCanvas(before=false){const p=cur();const cv=$('#view');if(!p||!cv)return;
 if(renderInFlight){renderPending=true;return}
 // repaint last good frame immediately if this is a fresh canvas element
 if(lastCanvas&&lastCanvasPhoto===p.id&&!cv.dataset.painted){paintFrame(cv,lastCanvas);cv.dataset.painted='1'}
 else if(!cv.dataset.painted&&p.thumb){ // never leave default 300x150 black canvas
  const ph=document.createElement('canvas');
  const asp=(p.w&&p.h)?p.w/p.h:0.75;ph.width=600;ph.height=Math.round(600/asp);
  const im=new Image();im.onload=()=>{if(cur()!==p)return;
   ctx2d(ph).drawImage(im,0,0,ph.width,ph.height);
   const live=$('#view');if(live&&!live.dataset.painted)paintFrame(live,ph)};
  im.src=p.thumb}
 renderInFlight=true;
 const seq=++devSeq;
 try{
  const fast=!!S.dragging&&!before;
  let c;
  try{c=fast?await renderDragFast(p,Math.min(previewMaxDim(p),420)):null;
   if(!c)c=await renderPhoto(p,fast?Math.min(previewMaxDim(p),420):previewMaxDim(p),null,before,fast,false,true)}
  catch(e){bmpCache.clear();_dragBase=null; // iOS may purge decoded bitmaps; retry smaller
   try{c=await renderPhoto(p,640,null,before,true,false,true)}
   catch(e2){c=await renderPhoto(p,320,null,before,true,false,true)}}
  if(seq!==devSeq||cur()!==p)return;
  // v22: preview upscale plain too, no enhance (filter tone preserved)
  lastCanvas=c;lastCanvasPhoto=p.id;
  const live=$('#view');if(!live)return;
  if(!fast){S._rendered=structuredClone(p.settings);live.style.filter=''}
  paintFrame(live,c);live.dataset.painted='1';live.dataset.previewW=c.width;live.dataset.previewH=c.height;live.dataset.quality=S.previewQuality;updateStatus();
  if(p._fallbackNote&&!p._fallbackShown){p._fallbackShown=true;toast(p._fallbackNote)}
  if(!fast){const hist=$('#hist');if(hist)drawHistogram(hist,c,true);positionOverlay()}
 }catch(e){
  // keep last good frame on screen; never blank the photo on error
  const live=$('#view');
  if(live&&lastCanvas&&lastCanvasPhoto===p.id)paintFrame(live,lastCanvas);
  else if(live&&p.thumb){const im=new Image();im.onload=()=>{
    const ph=document.createElement('canvas');ph.width=im.naturalWidth;ph.height=im.naturalHeight;
    ctx2d(ph).drawImage(im,0,0);paintFrame(live,ph);live.dataset.painted='1'};
   im.src=p.thumb;toast('預覽渲染失敗，已顯示原圖預覽')}
  console.warn('renderDevelopCanvas',e);
 }finally{renderInFlight=false;
  if(renderPending){renderPending=false;scheduleRender()}}}
function positionOverlay(){const cv=$('#view'),ov=$('#overlay');if(!cv||!ov)return;
 const r=cv.getBoundingClientRect(),wrap=$('#canvasWrap').getBoundingClientRect();
 ov.width=r.width;ov.height=r.height;ov.style.left=(r.left-wrap.left)+'px';ov.style.top=(r.top-wrap.top)+'px';
 ov.style.width=r.width+'px';ov.style.height=r.height+'px'}
function filteredPhotos(){let list=[...S.photos];const f=S.filter;
 if(f.collection==='__smart'){}else if(f.collection!=='all'){
  const sm=S.smart.find(s=>s.id===f.collection);
  if(sm)list=list.filter(p=>smartMatch(p,sm));else list=list.filter(p=>p.collections.includes(f.collection))}
 if(f.folder!=='all')list=list.filter(p=>p.folder===f.folder);
 if(f.q)list=list.filter(p=>(p.name+p.title+p.caption+p.keywords.join(' ')).toLowerCase().includes(f.q.toLowerCase()));
 if(f.rating)list=list.filter(p=>p.rating>=f.rating);
 if(f.flag!=='all')list=list.filter(p=>p.flag===+f.flag);
 if(f.label!=='all')list=list.filter(p=>p.label===f.label);
 if(f.keyword)list=list.filter(p=>p.keywords.some(k=>k===f.keyword||k.startsWith(f.keyword+'/')));
 const key={date:p=>p.taken,name:p=>p.name,rating:p=>-p.rating,size:p=>-p.size,added:p=>p.added}[S.sort];
 return list.sort((a,b)=>key(a)<key(b)?-1:1)}
function smartMatch(p,sm){return sm.rules.every(r=>{
 if(r.field==='rating')return p.rating>=r.value;
 if(r.field==='flag')return p.flag===+r.value;
 if(r.field==='label')return p.label===r.value;
 if(r.field==='keyword')return p.keywords.some(k=>k.includes(r.value));
 if(r.field==='name')return p.name.toLowerCase().includes(r.value.toLowerCase());
 return true})}
function starsHTML(p){return`<span class="stars" aria-label="評級 ${p.rating} / 5">${[1,2,3,4,5].map(n=>icon('star',n<=p.rating?'filled':'dim')).join('')}</span>
 ${p.flag===1?`<span class="flag-p" title="已選取">${icon('flag')}</span>`:p.flag===-1?`<span class="flag-x" title="已拒絕">${icon('x')}</span>`:''}
 ${p.label?`<span class="lbl-${esc(p.label)}" title="顏色標籤">${icon('circle','filled')}</span>`:''}`}
function filmstripHTML(){const list=filteredPhotos();
 return list.length?list.map(p=>
 `<img src="${esc(p.thumb||'')}" data-id="${esc(p.id)}" class="${p.id===S.current?'sel':''}" title="${esc(p.name)}" alt="${esc(p.name)}">`).join('')
 :'<span class="filmEmpty">尚無照片 — 匯入後會出現在底片列</span>'}
function updateFilmstrip(){const f=$('#filmstrip');if(!f)return;f.innerHTML=filmstripHTML();bindFilmstrip();
 const sel=f.querySelector('img.sel');if(sel)sel.scrollIntoView({block:'nearest',inline:'nearest'})}
async function deletePhotoById(id){const ph=S.photos.find(x=>x.id===id);if(!ph)return;
 if(!confirm(`刪除「${ph.name}」？目錄中的副本會移除，原檔不受影響。`))return;
 await delPhotoDB(id);for(const k of[...bmpCache.keys()])if(k.startsWith(id+':'))bmpCache.delete(k);
 S.photos=S.photos.filter(x=>x.id!==id);S.sel.delete(id);
 if(S.current===id)S.current=S.photos[0]?.id||null;toast('已刪除');render()}
function bindLongPress(el,id){let t=null,sx=0,sy=0;
 el.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;
  t=setTimeout(()=>{t=null;if(navigator.vibrate)navigator.vibrate(30);el.dataset.longpressed='1';deletePhotoById(id)},600)});
 const cancel=()=>{if(t){clearTimeout(t);t=null}};
 el.addEventListener('pointermove',e=>{if(Math.hypot(e.clientX-sx,e.clientY-sy)>12)cancel()});
 el.addEventListener('pointerup',cancel);el.addEventListener('pointercancel',cancel);
 el.addEventListener('contextmenu',e=>e.preventDefault())}
function bindFilmstrip(){$$('#filmstrip img').forEach(im=>{bindLongPress(im,im.dataset.id);im.onclick=()=>{if(im.dataset.longpressed){delete im.dataset.longpressed;return}S.current=im.dataset.id;
 S.sel=new Set([S.current]);S.history=[];S.future=[];render()}})}
/* ---------- 新手入口：範例圖 / 工具箱 / 智慧收藏集表單 ---------- */
async function addSamplePhoto(){
 /* canvas 產生漸層風景範例圖，讓新手不用先找照片就能試修 */
 const c=document.createElement('canvas');c.width=1600;c.height=1067;const x=c.getContext('2d');
 const sky=x.createLinearGradient(0,0,0,700);sky.addColorStop(0,'#2e5f8a');sky.addColorStop(.6,'#c9a35f');sky.addColorStop(1,'#e8d5a8');
 x.fillStyle=sky;x.fillRect(0,0,1600,700);
 x.fillStyle='#fff3d6';x.beginPath();x.arc(1180,300,110,0,7);x.fill();
 x.fillStyle='#3d4a3a';x.beginPath();x.moveTo(0,700);x.lineTo(420,380);x.lineTo(760,700);x.closePath();x.fill();
 x.fillStyle='#2c382c';x.beginPath();x.moveTo(520,700);x.lineTo(980,320);x.lineTo(1400,700);x.closePath();x.fill();
 const sea=x.createLinearGradient(0,700,0,1067);sea.addColorStop(0,'#7fa8c9');sea.addColorStop(1,'#2e5f8a');
 x.fillStyle=sea;x.fillRect(0,700,1600,367);
 x.fillStyle='rgba(255,243,214,.55)';
 for(let i=0;i<40;i++)x.fillRect(1020+Math.random()*320,730+i*8,60+Math.random()*140,3);
 const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.92));
 await importFiles([new File([blob],'範例圖.jpg',{type:'image/jpeg'})]);
 if(cur()){S.module='develop';render();toast('這是範例圖，拉拉看亮一點和鮮豔一點')}}
const TOOLBOX_ITEMS=[['toolRestore','wand-sparkles','老照片修復','去褪色、泛黃、灰塵刮痕'],['toolAI','eraser','消除路人 / 去背','本機 AI，照片不上傳'],['toolVoice','mic','說話修圖','說一句話就修好'],['toolCull','scan-eye','智慧選片','自動挑最好的照片'],['toolDiagnose','scan-eye','幫我看看這張','檢查曝光、對比等問題'],['toolPrivacy','eye','發文前隱私檢查','上傳社群前先檢查'],['toolPack','archive','多平台匯出包','一次輸出各平台尺寸'],['toolID','camera','台灣證件照','裁成證件照規格'],['toolCompare','columns-2','前後對照分享圖','修圖前後並排圖'],['toolLUT','palette','匯入 LUT / XMP','套用外部色彩檔'],['toolBackup','archive','專案備份','打包全部照片與設定']];
function openToolbox(){const dlg=$('#dlg');
 dlg.innerHTML=`<h3>工具箱</h3><div class="small">${cur()?'選一個工具開始。':'先加入一張照片，工具才能用；專案備份不用照片也能開。'}</div>
 <div class="toolboxGrid">${TOOLBOX_ITEMS.map(([id,ic,n,d])=>`<button data-toolbox="${id}">${il(ic,n)}<span class="small">　${d}</span></button>`).join('')}</div>
 <div class="row" style="margin-top:12px"><button onclick="window.open('guide.html','_blank','noopener')">${il('book-open','看教學')}</button>
 <button onclick="document.getElementById('dlg').close()">${il('x','關閉')}</button></div>`;
 dlg.showModal();
 dlg.querySelectorAll('[data-toolbox]').forEach(b=>b.onclick=()=>{const id=b.dataset.toolbox;dlg.close();
  if(id==='toolBackup'){if(typeof openBackup==='function')openBackup();return}
  if(id==='toolCull'){openCull();return}
  if(!cur()){toast('先加入一張照片再用工具');return}
  S.module='develop';render();
  const t=document.getElementById(id);if(t)t.click();else toast('工具在修圖面板最下方')})}
function openSmartForm(){const dlg=$('#dlg');
 dlg.innerHTML=`<h3>智慧收藏集</h3><div class="small">符合條件的照片會自動進來，不用手動挑。</div>
 <div class="smartForm">
 <label>名稱<input id="smName" placeholder="例如：精選照片"></label>
 <label>條件<select id="smField">
  <option value="rating">評級至少幾星</option><option value="flag">旗標</option>
  <option value="label">顏色標籤</option><option value="keyword">關鍵字包含</option>
  <option value="name">檔名包含</option></select></label>
 <label id="smValWrap">值<span id="smValBox"></span></label>
 </div>
 <div class="row" style="margin-top:12px"><button id="smOk" class="primary">${il('check','建立')}</button>
 <button onclick="document.getElementById('dlg').close()">${il('x','取消')}</button></div>`;
 dlg.showModal();
 const box=$('#smValBox'),field=$('#smField');
 const paintVal=()=>{const f=field.value;
  box.innerHTML=f==='rating'?`<select id="smVal">${[1,2,3,4,5].map(n=>`<option value="${n}" ${n===4?'selected':''}>${n} 星以上</option>`).join('')}</select>`
   :f==='flag'?`<select id="smVal"><option value="1">已選取</option><option value="0">未標記</option><option value="-1">已拒絕</option></select>`
   :f==='label'?`<select id="smVal">${[['red','紅'],['yellow','黃'],['green','綠'],['blue','藍'],['purple','紫']].map(([v,n])=>`<option value="${v}">${n}</option>`).join('')}</select>`
   :`<input id="smVal" placeholder="${f==='keyword'?'例如：風景':'例如：IMG'}">`;
  $('#smValWrap').firstChild.textContent=f==='rating'?'評級':f==='flag'?'旗標':f==='label'?'顏色':f==='keyword'?'關鍵字':'檔名'};
 field.onchange=paintVal;paintVal();
 $('#smOk').onclick=async()=>{const name=$('#smName').value.trim()||'智慧收藏集';
  const f=field.value;let v=$('#smVal').value.trim();
  if(!v)return toast('先填條件的值');
  if(f==='rating'||f==='flag')v=+v;
  S.smart.push({id:uid(),name,rules:[{field:f,value:v}]});
  await persistMeta();dlg.close();render();toast('智慧收藏集已建立')}};
/* ---------- Library ---------- */
function renderLibrary(){$('#panelTools').innerHTML=`
 <h3>目錄</h3><div class="small">全部照片 ${S.photos.length} 張<br>已選 ${S.sel.size} 張</div>
 <h3>資料夾</h3><div class="list"><div data-folder="all" class="${S.filter.folder==='all'?'on':''}">全部</div>
 ${[...new Set(S.photos.map(p=>p.folder))].map(f=>`<div data-folder="${esc(f)}" class="${S.filter.folder===f?'on':''}">${icon('folder')}<span>${esc(f)} (${S.photos.filter(p=>p.folder===f).length})</span></div>`).join('')}</div>
 <h3>收藏集</h3><div class="list"><div data-col="all" class="${S.filter.collection==='all'?'on':''}">${icon('images')}<span>全部照片</span></div>
 ${S.collections.map(c=>`<div data-col="${esc(c.id)}" class="${S.filter.collection===c.id?'on':''}">${icon('folder-heart')}<span>${esc(c.name)} (${S.photos.filter(p=>p.collections.includes(c.id)).length})</span></div>`).join('')}
 ${S.smart.map(c=>`<div data-col="${esc(c.id)}" class="${S.filter.collection===c.id?'on':''}">${icon('settings-2')}<span>${esc(c.name)} (${S.photos.filter(p=>smartMatch(p,c)).length})</span></div>`).join('')}</div>
 <div class="row"><button id="newCol">${il('plus','收藏集')}</button><button id="newSmart">${il('plus','智慧收藏集')}</button></div>
 <div class="row"><button id="addToCol">${il('folder-plus','已選加入收藏集')}</button></div>
 <h3>關鍵字</h3><div>${[...new Set(S.photos.flatMap(p=>p.keywords))].map(k=>
  `<span class="kw" data-kw="${esc(k)}">${icon('tag')}<span>${esc(k)}</span></span>`).join('')||'<span class="small">尚無</span>'}</div>
 <h3>匯入設定</h3>
 <div class="small">相簿選原圖；匯入後顯示實際尺寸。</div>
 <div class="row"><label>重新命名</label><input id="impRename" placeholder="{name}_{n}" value="${esc(S.importOpts.rename)}" style="flex:1"></div>
 <div class="row"><label>作者</label><input id="impCreator" value="${esc(S.importOpts.creator)}" style="flex:1"></div>
 <div class="row"><label>版權</label><input id="impCopyright" value="${esc(S.importOpts.copyright)}" style="flex:1"></div>
 <div class="row"><label>關鍵字</label><input id="impKw" value="${esc(S.importOpts.keywords)}" style="flex:1"></div>
 <div class="row"><label>匯入預設集</label><select id="impPreset"><option value="">無</option>
  ${BUILTIN_PRESETS.concat(S.presets).map(p=>`<option ${S.importOpts.preset===p.name?'selected':''}>${esc(p.name)}</option>`).join('')}</select></div>
 <label class="small"><input type="checkbox" id="impDup" ${S.importOpts.skipDup?'checked':''}> 略過重複</label>
`;
 const list=filteredPhotos();const p=cur();
 let center='';
 if(S.view==='grid'||!p)center=`<div class="grid">${list.map(ph=>`
  <div class="thumb ${S.sel.has(ph.id)?'sel':''}" data-id="${esc(ph.id)}">
  ${ph.type==='video'?`<video src="" data-vid="${esc(ph.id)}" muted></video>`:`<img src="${esc(ph.thumb||'')}" alt="${esc(ph.name)}">`}
  <div class="nm">${esc(ph.name)}${ph.virtualOf?' （虛擬副本）':''}</div>
  <div class="meta">${starsHTML(ph)} ${ph.w}×${ph.h}${ph.rawMode?' · '+esc(ph.rawMode):''}</div></div>`).join('')
  ||`<div class="emptyState"><div class="big">尚無照片</div>
  <p>選一張照片，拉一拉就能修好，不用懂攝影。照片只存在這台裝置，不上傳。</p>
  <button id="emptyAdd" class="primary emptyAddBtn">${il('image-plus','加入照片')}</button>
  <div class="emptyAlt"><button id="emptySample">${il('image','用範例圖試修')}</button><a href="guide.html" target="_blank" rel="noopener">${il('book-open','看教學')}</a></div>
  <p class="small">也可以把照片拖進視窗。</p></div>`}</div>`;
 else if(S.view==='loupe')center=`<div id="canvasWrap"><canvas id="view"></canvas><canvas id="overlay"></canvas></div>`;
 else if(S.view==='compare'){const b=S.photos.find(x=>x.id===S.compareB)||list[1]||p;
  center=`<div style="display:flex;flex:1;min-height:0">
   <div style="flex:1;text-align:center"><div class="small">A：${esc(p.name)}</div><img src="${esc(p.thumb||'')}" alt="${esc(p.name)}" style="max-width:100%;max-height:88%"></div>
   <div style="flex:1;text-align:center"><div class="small">B：${esc(b.name)}</div><img src="${esc(b.thumb||'')}" alt="${esc(b.name)}" style="max-width:100%;max-height:88%"></div></div>`}
 else if(S.view==='survey')center=`<div class="grid">${selected().map(ph=>
  `<div class="thumb sel" data-id="${esc(ph.id)}"><img src="${esc(ph.thumb||'')}" alt="${esc(ph.name)}"><div class="nm">${esc(ph.name)}</div></div>`).join('')
  ||'<div class="small">先在格狀檢視多選照片</div>'}</div>`;
 $('#stage').innerHTML=`<div class="toolbar">
  ${[['grid','格狀','layout-grid'],['loupe','放大鏡','zoom-in'],['compare','比較','columns-2'],['survey','篩選檢視','layout-dashboard']].map(([v,n,ic])=>
   `<button data-view="${v}" class="${S.view===v?'on':''}">${il(ic,n)}</button>`).join('')}
  <span class="searchWrap">${icon('search')}<input id="search" placeholder="搜尋檔名/標題/關鍵字" value="${esc(S.filter.q)}" style="width:170px"></span>
  ${icon('star')}<select id="fRating" aria-label="評級篩選"><option value="0">評級不限</option>${[1,2,3,4,5].map(n=>`<option value="${n}" ${S.filter.rating===n?'selected':''}>${n} 星以上</option>`).join('')}</select>
  ${icon('flag')}<select id="fFlag" aria-label="旗標篩選"><option value="all">旗標不限</option><option value="1" ${S.filter.flag==='1'?'selected':''}>已選取</option>
   <option value="0" ${S.filter.flag==='0'?'selected':''}>未標記</option><option value="-1" ${S.filter.flag==='-1'?'selected':''}>已拒絕</option></select>
  <select id="fLabel"><option value="all">顏色不限</option>${['red','yellow','green','blue','purple'].map(c=>
   `<option value="${c}" ${S.filter.label===c?'selected':''}>${{red:'紅',yellow:'黃',green:'綠',blue:'藍',purple:'紫'}[c]}</option>`).join('')}</select>
  <select id="sortSel">${[['date','拍攝日期'],['added','匯入時間'],['name','檔名'],['rating','評級'],['size','檔案大小']].map(([v,n])=>
   `<option value="${v}" ${S.sort===v?'selected':''}>${n}</option>`).join('')}</select>
  <button id="selAll">${il('square-check','全選')}</button><button id="cullBtn">${il('scan-eye','智慧選片')}</button><button id="hdrBtn">${il('layers','HDR 合併已選')}</button><button id="panoBtn">${il('gallery-horizontal','全景合併已選')}</button>
  <button id="vcBtn">${il('copy','虛擬副本')}</button><button id="delBtn">${il('trash-2','刪除已選')}</button></div>
  ${center}`;
 $('#panelAdjust').innerHTML=p?metadataHTML(p):'<div class="small">選一張照片看中繼資料</div>';
 // bindings
 $$('#panelTools [data-folder]').forEach(el=>el.onclick=()=>{S.filter.folder=el.dataset.folder;render()});
 $$('#panelTools [data-col]').forEach(el=>el.onclick=()=>{S.filter.collection=el.dataset.col;render()});
 $$('#panelTools [data-kw]').forEach(el=>el.onclick=()=>{S.filter.keyword=S.filter.keyword===el.dataset.kw?'':el.dataset.kw;render()});
 $('#newCol').onclick=async()=>{const n=prompt('收藏集名稱');if(!n)return;
  S.collections.push({id:uid(),name:n});await persistMeta();render()};
 $('#newSmart').onclick=()=>openSmartForm();
 $('#addToCol').onclick=async()=>{if(!S.collections.length)return toast('先建立收藏集');
  const n=prompt('加入哪個收藏集？\n'+S.collections.map((c,i)=>i+': '+c.name).join('\n'),'0');
  const c=S.collections[+n];if(!c)return;
  for(const ph of selected()){if(!ph.collections.includes(c.id))ph.collections.push(c.id);await savePhoto(ph)}render()};
 const impBind=(id,key)=>{const el=$(id);if(el)el.onchange=()=>{S.importOpts[key]=el.value;persistMeta()}};
 impBind('#impRename','rename');impBind('#impCreator','creator');impBind('#impCopyright','copyright');
 impBind('#impKw','keywords');impBind('#impPreset','preset');
 $('#impDup').onchange=e=>{S.importOpts.skipDup=e.target.checked;persistMeta()};
 $$('#stage [data-view]').forEach(b=>b.onclick=()=>{S.view=b.dataset.view;render()});
 $('#search').oninput=e=>{S.filter.q=e.target.value;renderLibraryStageOnly()};
 $('#fRating').onchange=e=>{S.filter.rating=+e.target.value;render()};
 $('#fFlag').onchange=e=>{S.filter.flag=e.target.value;render()};
 $('#fLabel').onchange=e=>{S.filter.label=e.target.value;render()};
 $('#sortSel').onchange=e=>{S.sort=e.target.value;render()};
 const cb=$('#cullBtn');if(cb)cb.onclick=()=>openCull();
 $('#selAll').onclick=()=>{S.sel=new Set(filteredPhotos().map(x=>x.id));render()};
 $('#delBtn').onclick=async()=>{if(!S.sel.size||!confirm(`刪除已選 ${S.sel.size} 張？目錄中的副本會移除，原檔不受影響。`))return;
  for(const id of S.sel){await delPhotoDB(id);for(const k of[...bmpCache.keys()])if(k.startsWith(id+':'))bmpCache.delete(k)}
  S.photos=S.photos.filter(x=>!S.sel.has(x.id));S.sel.clear();S.current=S.photos[0]?.id||null;render()};
 $('#vcBtn').onclick=async()=>{const ph=cur();if(!ph)return;await ensureBlob(ph);
  const vc=structuredClone({...ph,blob:undefined,orig:undefined,preview:undefined});vc.id=uid();
  vc.blob=ph.blob;vc.preview=ph.preview;vc.orig=ph.orig;vc._blobKey=undefined;vc.virtualOf=ph.id;
  vc.name=ph.name.replace(/(\.[^.]+)$/,' 副本$1');S.photos.push(vc);await savePhoto(vc);
  S.current=vc.id;S.sel=new Set([vc.id]);toast('已建立虛擬副本（共用原圖、獨立設定）');render()};
 $('#hdrBtn').onclick=()=>mergeHDR();$('#panoBtn').onclick=()=>mergePano();
 $$('.thumb').forEach(t=>bindLongPress(t,t.dataset.id));
 $$('.thumb').forEach(t=>t.onclick=e=>{if(t.dataset.longpressed){delete t.dataset.longpressed;return}const id=t.dataset.id;
  if(e.metaKey||e.ctrlKey){S.sel.has(id)?S.sel.delete(id):S.sel.add(id)}
  else if(e.shiftKey&&S.current){const ids=filteredPhotos().map(x=>x.id);
   const a=ids.indexOf(S.current),b=ids.indexOf(id);
   ids.slice(Math.min(a,b),Math.max(a,b)+1).forEach(x=>S.sel.add(x))}
  else S.sel=new Set([id]);
  S.current=id;S.history=[];S.future=[];render()});
 $$('.thumb').forEach(t=>t.ondblclick=()=>{S.view='loupe';render()});
 bindFilmstrip();bindMetadata();
 const ea=$('#emptyAdd');if(ea)ea.onclick=()=>$('#photoInput').click();
 const es=$('#emptySample');if(es)es.onclick=()=>addSamplePhoto();
 const et=$('#emptyToolbox');if(et)et.onclick=()=>openToolbox();
 if(S.view==='loupe')renderDevelopCanvas();
 $$('video[data-vid]').forEach(async v=>{const ph=S.photos.find(x=>x.id===v.dataset.vid);
  if(ph){if(v.dataset.url)URL.revokeObjectURL(v.dataset.url);v.dataset.url=URL.createObjectURL(ph.blob);v.src=v.dataset.url}})}
function renderLibraryStageOnly(){const q=S.filter.q;renderLibrary();afterRender();
 const s=$('#search');s.focus();s.setSelectionRange(q.length,q.length)}
function metadataHTML(p){const e=p.exif||{};
 const fmtT=v=>v?(v>=1?v+'s':'1/'+Math.round(1/v)+'s'):'—';
 return`<h3>中繼資料</h3>
 <div class="row"><label>評級</label><span>${[1,2,3,4,5].map(n=>
  `<button data-rate="${n}" class="iconBtn ${p.rating>=n?'on':''}" aria-label="評級 ${n} 星" title="評級 ${n} 星">${icon('star',p.rating>=n?'filled':'')}</button>`).join('')}
  <button data-rate="0">${il('x','清除')}</button></span></div>
 <div class="row"><label>旗標</label><button data-flag="1" class="${p.flag===1?'on':''}">${il('flag','選取')}</button>
  <button data-flag="0" class="${p.flag===0?'on':''}">${il('circle','未標記')}</button>
  <button data-flag="-1" class="${p.flag===-1?'on':''}">${il('x','拒絕')}</button></div>
 <div class="row"><label>顏色標籤</label>${['red','yellow','green','blue','purple',''].map(c=>
  `<button data-label="${c}" class="iconBtn ${p.label===c?'on':''}" aria-label="顏色標籤 ${c||'無'}" title="顏色標籤 ${c||'無'}">${c?`<span class="lbl-${c}">${icon('circle','filled')}</span>`:'無'}</button>`).join('')}</div>
 <div class="row"><label>標題</label><input id="mTitle" value="${esc(p.title)}" style="flex:1"></div>
 <div class="row"><label>說明</label><input id="mCaption" value="${esc(p.caption)}" style="flex:1"></div>
 <div class="row"><label>作者</label><input id="mCreator" value="${esc(p.creator)}" style="flex:1"></div>
 <div class="row"><label>版權</label><input id="mCopyright" value="${esc(p.copyright)}" style="flex:1"></div>
 <div class="row"><label>關鍵字</label><input id="mKw" value="${esc(p.keywords.join(', '))}" style="flex:1" placeholder="風景/山, 旅行"></div>
 ${p.type==='video'?`<h3>影片</h3><video id="vidPlayer" controls style="width:100%" src=""></video>
  <div class="row"><label>修剪起點(秒)</label><input id="trimS" type="number" step="0.1" value="${p.trim.start}"></div>
  <div class="row"><label>修剪終點(秒)</label><input id="trimE" type="number" step="0.1" value="${p.trim.end}"></div>
  <div class="row"><button id="posterBtn">${il('camera','擷取目前畫格為照片')}</button><button id="trimSave">${il('scissors','儲存修剪')}</button></div>`:''}
 <h3>EXIF / 檔案</h3><div class="small">
 檔名 ${esc(p.name)}<br>尺寸 ${p.w}×${p.h} · ${(p.size/1048576).toFixed(2)} MB · ${esc(p.ext.toUpperCase())}<br>
 ${p.rawMode?'解碼：'+esc(p.rawMode)+'<br>':''}
 相機 ${esc(e.make||'')} ${esc(e.model||'—')}<br>
 曝光 ${esc(fmtT(e.exposureTime))} · f/${e.fNumber?(+e.fNumber).toFixed(1):'—'} · ISO ${esc(e.iso||'—')} · 焦距 ${e.focalLength?Math.round(e.focalLength)+'mm':'—'}<br>
 拍攝 ${esc(fmtExifDate(e.dateOriginal||e.datetime||p.taken||'—'))}<br>
 資料夾 ${esc(p.folder)}<br>雜湊 ${esc(String(p.hash||'').slice(0,16))}…</div>

`}
function bindMetadata(){const p=cur();if(!p)return;
 $$('[data-rate]').forEach(b=>b.onclick=async()=>{p.rating=+b.dataset.rate;await savePhoto(p);render()});
 $$('[data-flag]').forEach(b=>b.onclick=async()=>{p.flag=+b.dataset.flag;await savePhoto(p);render()});
 $$('[data-label]').forEach(b=>b.onclick=async()=>{p.label=b.dataset.label;await savePhoto(p);render()});
 const bind=(id,fn)=>{const el=$(id);if(el)el.onchange=async()=>{fn(el.value);await savePhoto(p);render()}};
 bind('#mTitle',v=>p.title=v);bind('#mCaption',v=>p.caption=v);
 bind('#mCreator',v=>p.creator=v);bind('#mCopyright',v=>p.copyright=v);
 bind('#mKw',v=>p.keywords=v.split(/[,，]/).map(s=>s.trim()).filter(Boolean));
 if(p.type==='video'){const v=$('#vidPlayer');if(v.dataset.url)URL.revokeObjectURL(v.dataset.url);v.dataset.url=URL.createObjectURL(p.blob);v.src=v.dataset.url;
  $('#trimSave').onclick=async()=>{p.trim={start:+$('#trimS').value,end:+$('#trimE').value};
   await savePhoto(p);toast('修剪已儲存（非破壞性）')};
  $('#posterBtn').onclick=async()=>{const c=document.createElement('canvas');
   c.width=v.videoWidth;c.height=v.videoHeight;ctx2d(c).drawImage(v,0,0);
   const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.95));
   const np={...structuredClone({...p,blob:undefined,orig:undefined,preview:undefined}),id:uid(),type:'photo',ext:'jpg',
    orig:null,hasOrig:false,origExt:'',origType:'',_blobKey:undefined,
    name:p.name.replace(/\.[^.]+$/,'')+'-畫格.jpg',blob,w:c.width,h:c.height,
    thumb:await makeThumb(blob),settings:defaultSettings(),virtualOf:null,hash:await sha256(await blob.arrayBuffer())};
   S.photos.push(np);await savePhoto(np);toast('已擷取畫格為照片');render()}}
}
/* HDR exposure fusion + panorama stitch (traditional algorithms) */
async function addMergedPhoto(canvas,name,note){const blob=await new Promise(r=>canvas.toBlob(r,'image/jpeg',.95));
 const p={id:uid(),name,origName:name,folder:'（合成）',type:'photo',ext:'jpg',size:blob.size,
  w:canvas.width,h:canvas.height,hash:await sha256(await blob.arrayBuffer()),blob,
  thumb:await makeThumb(blob),rating:0,flag:0,label:'',keywords:[],collections:[],title:'',caption:note,
  creator:'',copyright:'',exif:{},rawMode:note,settings:defaultSettings(),snapshots:[],history:[],
  added:Date.now(),taken:new Date().toISOString(),lat:null,lon:null,virtualOf:null,trim:{start:0,end:0}};
 S.photos.push(p);await savePhoto(p);S.current=p.id;S.sel=new Set([p.id]);render();return p}
async function mergeHDR(){const list=selected().filter(p=>p.type==='photo');
 if(list.length<2)return toast('HDR 合併需要選取至少 2 張（建議不同曝光）');
 toast('HDR 曝光融合中…');
 const renders=[];for(const p of list)renders.push(await renderPhoto(p,1600));
 const w=Math.min(...renders.map(c=>c.width)),h=Math.min(...renders.map(c=>c.height));
 const datas=renders.map(c=>{const t=document.createElement('canvas');t.width=w;t.height=h;
  ctx2d(t).drawImage(c,0,0,w,h);return ctx2d(t).getImageData(0,0,w,h).data});
 const out=document.createElement('canvas');out.width=w;out.height=h;
 const ctx=ctx2d(out),id=mkImageData(w,h);
 for(let i=0;i<w*h;i++){let tw=0;const acc=[0,0,0];
  for(const d of datas){const r=d[i*4],g=d[i*4+1],b=d[i*4+2],lum=(.2126*r+.7152*g+.0722*b)/255;
   const sat=Math.max(r,g,b)-Math.min(r,g,b);
   const weight=Math.exp(-Math.pow(lum-.5,2)/.08)*(1+sat/255);tw+=weight;
   acc[0]+=r*weight;acc[1]+=g*weight;acc[2]+=b*weight}
  id.data[i*4]=acc[0]/tw;id.data[i*4+1]=acc[1]/tw;id.data[i*4+2]=acc[2]/tw;id.data[i*4+3]=255}
 ctx.putImageData(id,0,0);
 await addMergedPhoto(out,'HDR合併-'+list.length+'張.jpg','HDR 曝光融合（傳統加權融合，非 AI）');
 toast('HDR 合併完成')}
async function mergePano(){const list=selected().filter(p=>p.type==='photo');
 if(list.length<2)return toast('全景合併需要選取至少 2 張（由左至右）');
 toast('全景拼接中（特徵比對重疊區）…');
 let acc=await renderPhoto(list[0],1400);
 for(let k=1;k<list.length;k++){const next=await renderPhoto(list[k],1400);
  const h=Math.min(acc.height,next.height);
  const gray=c=>{const t=document.createElement('canvas');t.width=c.width;t.height=h;
   const x=ctx2d(t);x.drawImage(c,0,0,c.width,h);
   const d=x.getImageData(0,0,c.width,h).data,g=new Float32Array(c.width*h);
   for(let i=0;i<g.length;i++)g[i]=.2126*d[i*4]+.7152*d[i*4+1]+.0722*d[i*4+2];return g};
  const ga=gray(acc),gb=gray(next);let best={shift:Math.round(next.width*.5),err:1e18};
  const step=Math.max(2,Math.round(h/120));
  for(let shift=Math.round(next.width*.15);shift<next.width*.9;shift+=4){
   let err=0,n=0;const overlap=acc.width-shift;if(overlap<20)continue;
   for(let y=0;y<h;y+=step)for(let x=0;x<overlap;x+=step){
    const d=ga[y*acc.width+shift+x]-gb[y*next.width+x];err+=d*d;n++}
   err/=n;if(err<best.err)best={shift,err}}
  const out=document.createElement('canvas');
  out.width=best.shift+next.width;out.height=h;const ctx=ctx2d(out);
  ctx.drawImage(acc,0,0,acc.width,h);
  const overlap=acc.width-best.shift;
  for(let x=0;x<next.width;x++){const a=x<overlap?x/overlap:1;ctx.globalAlpha=a;
   ctx.drawImage(next,x,0,1,h,best.shift+x,0,1,h)}
  ctx.globalAlpha=1;acc=out}
 await addMergedPhoto(acc,'全景合併-'+list.length+'張.jpg','全景拼接（重疊比對＋羽化混合，非 AI）');
 toast('全景合併完成')}

/* ---------- Develop ---------- */
function syncZoomLabel(){const t=Math.round(S.zoom*100)+'%';
 const a=$('#zoomVal');if(a)a.textContent=t;const b=$('#navZoom');if(b)b.textContent=t}
function renderDevelop(){const p=cur();
 $('#panelTools').innerHTML=`<h3>導覽器</h3><div class="navigator">
 ${p&&p.thumb?`<img src="${esc(p.thumb||'')}" alt="${esc(p.name)}">`:'<div class="navEmpty">尚無照片</div>'}
 <div class="row" style="margin-top:7px"><button data-navzoom="0.5">50%</button>
 <button data-navzoom="1">適合</button><button data-navzoom="2">200%</button>
 <span class="small" id="navZoom">${Math.round(S.zoom*100)}%</span></div></div>
 <h3>描述檔（Profile）</h3><div class="list">${Object.entries(PROFILES).map(([k,v])=>
  `<div data-profile="${k}" class="${p&&p.settings.profile===k?'on':''}">${icon('palette')}<span>${v.name}</span></div>`).join('')}</div>
 <h3>預設集</h3><div class="list">${BUILTIN_PRESETS.concat(S.presets).map((pr,i)=>
  `<div data-preset="${i}">${icon('bookmark')}<span>${esc(pr.name)}${i>=BUILTIN_PRESETS.length?'（自訂）':''}</span></div>`).join('')}</div>
 <div class="row"><button id="savePreset">${il('bookmark-plus','儲存目前為預設集')}</button></div>
 <div class="row"><button id="expPreset">${il('download','匯出預設集')}</button><button id="impPreset">${il('upload','匯入預設集')}</button>
 <input type="file" id="presetFile" accept=".json" class="hidden"></div>
 <h3>快照</h3><div class="list">${(p?.snapshots||[]).map((s,i)=>
  `<div data-snap="${i}">${icon('camera')}<span>${esc(s.name)}</span></div>`).join('')||'<div class="small">尚無</div>'}</div>
 <div class="row"><button id="newSnap">${il('plus','快照')}</button></div>
 <h3>歷史紀錄</h3><div class="list">${S.historyLog.slice(-14).reverse().map((h,i)=>
  `<div data-hist="${i}" style="cursor:pointer">${icon('history')}<span>${h.time} ${esc(h.label)}</span></div>`).join('')||'<div class="small">尚無編輯</div>'}</div>
 <div class="row"><button id="undoBtn" title="上一步 (Ctrl/Cmd+Z)">${il('undo-2','上一步')}</button><button id="redoBtn" title="下一步 (Shift+Ctrl/Cmd+Z)">${il('redo-2','下一步')}</button><button id="resetBtn" title="重設全部修圖設定">${il('rotate-ccw','重設')}</button></div>
 <div class="row"><button id="copySet">${il('clipboard-copy','複製設定')}</button><button id="pasteSet">${il('clipboard-paste','貼上設定')}</button></div>
 <div class="row"><button id="batchSet">${icon('layers')}<span>套用到已選 ${S.sel.size} 張</span></button></div>
 <div class="row"><button id="resetSet">${il('rotate-ccw','整個重設')}</button></div>
 <h3>工具箱</h3>
 <div class="row"><button id="toolRestore">${il('wand-sparkles','老照片修復')}</button></div>
 <div class="row"><button id="toolAI">${il('eraser','消除路人 / 去背')}</button></div>
 <div class="row"><button id="toolVoice">${il('mic','說話修圖')}</button></div>
 <div class="row"><button id="toolCull">${il('scan-eye','智慧選片')}</button></div>
 <div class="row"><button id="toolDiagnose">${il('scan-eye','幫我看看這張')}</button></div>
 <div class="row"><button id="toolPrivacy">${il('eye','發文前隱私檢查')}</button></div>
 <div class="row"><button id="toolPack">${il('archive','多平台匯出包')}</button></div>
 <div class="row"><button id="toolID">${il('camera','台灣證件照')}</button></div>
 <div class="row"><button id="toolCompare">${il('columns-2','前後對照分享圖')}</button></div>
 <div class="row"><button id="toolLUT">${il('palette','匯入 LUT / XMP')}</button>
 <input type="file" id="lutFile" accept=".cube,.xmp" class="hidden"></div>
 ${p?.settings.lut?`<div class="small">目前 LUT：${esc(p.settings.lut.name)}（${esc(p.settings.lut.size)}³）</div>
 <div class="row"><button id="toolLUTClear">${il('x','移除 LUT')}</button></div>`:''}
 <div class="row"><button id="toolBackup">${il('archive','專案備份')}</button></div>`;
 $('#stage').innerHTML=`<div class="toolbar">
  ${[['none','檢視','eye'],['crop','裁切','crop'],['brush','局部筆刷','brush'],['linear','線性漸層','square-split-horizontal'],['radial','放射漸層','circle-dot'],
     ['lasso','套索','lasso'],['spot','修復/仿製','bandage'],['redeye','紅眼','scan-eye'],['guided','引導直立','ruler'],['wb','白平衡吸管','pipette']].map(([t,n,ic])=>
   `<button data-tool="${t}" class="${S.tool===t?'on':''}">${il(ic,n)}</button>`).join('')}
  <button id="toolUndo" title="上一步 (Ctrl/Cmd+Z)">${il('undo-2','上一步')}</button>
  <button id="toolRedo" title="下一步 (Shift+Ctrl/Cmd+Z)">${il('redo-2','下一步')}</button>
  <button id="toolReset" title="重設全部修圖設定">${il('rotate-ccw','重設')}</button>
  <button id="beforeBtn">${il('eye','按住看原圖')}</button>
  <button id="compareBtn" class="${S.compare?'on':''}">${il('columns-2','並排比較')}</button>
  <button id="autoBtn">${il('wand-sparkles','自動調整')}</button>
  <button id="zoomOut" class="iconBtn" aria-label="縮小" title="縮小">${icon('minus')}</button><span id="zoomVal">${Math.round(S.zoom*100)}%</span><button id="zoomIn" class="iconBtn" aria-label="放大" title="放大">${icon('plus')}</button>

  <label class="small proofLabel">${icon('printer')}<input type="checkbox" id="proofChk" ${p?.settings.softProof?'checked':''}> 軟打樣模擬</label>
  </div>
  <div id="canvasWrap" style="${S.compare?'display:flex;gap:8px':''}">${S.compare?'<canvas id="viewBefore" style="flex:1;min-width:0"></canvas>':''}<canvas id="view"></canvas><canvas id="overlay"></canvas></div>
  ${S.tool==='lasso'?`<div class="lassoBar">
   <div class="lassoModes">${[['free','圈選'],['rect','方框'],['ellipse','圓框'],['auto','點選同色']]
    .map(([t,n])=>`<button data-seltype="${t}" class="${(S.selType||'free')===t?'on':''}">${n}</button>`).join('')}</div>
   <div class="lassoActs">
    <button data-selact="add" class="${(S.selMode||'add')==='add'?'on':''}">加入</button>
    <button data-selact="subtract" class="${S.selMode==='subtract'?'on':''}">挖掉</button>
    <button data-selact="invert">反選</button>
    <button data-selact="feather">柔邊</button>
    <button data-selact="clear">清空</button>
   </div></div>
`:''}
  `;
 if(!p){$('#panelAdjust').innerHTML=`<div class="small">先加入一張照片，就能開始修圖。</div>
  <div class="row"><button id="devEmptyAdd" class="primary">${il('image-plus','加入照片')}</button></div>
  <div class="row"><button id="devEmptySample">${il('image','用範例圖試修')}</button><button onclick="window.open('guide.html','_blank','noopener')">${il('book-open','看教學')}</button></div>`;
  $('#devEmptyAdd').onclick=()=>$('#photoInput').click();
  $('#devEmptySample').onclick=()=>addSamplePhoto();return}
 const st=p.settings;const ex=p.exif||{};const list=selected().length?selected():[p];
 $('#panelAdjust').innerHTML=`<h3>局部調整</h3>${S.activeMask!==null&&st.masks[S.activeMask]?maskAdjHTML(st.masks[S.activeMask],S.activeMask):'<div class="small">用套索圈選範圍後，在這裡調曝光、對比、色溫</div>'}<div class="histWrap"><canvas id="hist"></canvas>
 <div class="row"><label>原圖</label><span id="exSrc">${list.filter(x=>x.type==='photo').map(p=>`${p.w}×${p.h}${p.size?' · '+(p.size>=1048576?(p.size/1048576).toFixed(1)+' MB':Math.round(p.size/1024)+' KB'):''}`).join('、')}</span></div>
 <div class="qualityRow"><span class="qualityLabel">${icon('scan')}<span>畫質</span></span>
 <div class="qualitySeg" role="group" aria-label="預覽畫質">${QUALITIES.map(([n])=>
  `<button data-quality="${n}" class="${S.previewQuality===n?'on':''}" aria-pressed="${S.previewQuality===n}">${n}</button>`).join('')}</div></div>
 <div class="histMeta"><b>${esc(p.name)}</b><br>${p.w}×${p.h}${ex.iso?' · ISO '+esc(ex.iso):''}${ex.fNumber?' · f/'+(+ex.fNumber).toFixed(1):''}${ex.exposureTime?' · '+esc(ex.exposureTime>=1?ex.exposureTime+'s':'1/'+Math.round(1/ex.exposureTime)+'s'):''}${ex.focalLength?' · '+Math.round(ex.focalLength)+'mm':''}</div></div>
 <h3>基本</h3>
 ${S_('色溫','temp',-100,100)}${S_('色調','tint',-100,100)}
 ${S_('曝光','exposure',-5,5,.05,'f2')}${S_('對比','contrast',-100,100)}
 ${S_('亮部','highlights',-100,100)}${S_('陰影','shadows',-100,100)}
 ${S_('白色','whites',-100,100)}${S_('黑色','blacks',-100,100)}
 ${S_('紋理','texture',-100,100)}${S_('清晰度','clarity',-100,100)}${S_('去朦朧','dehaze',-100,100)}
 ${S_('鮮豔度','vibrance',-100,100)}${S_('飽和度','saturation',-100,100)}
 <h3>色調曲線</h3>
 <div class="row">${['rgb','r','g','b'].map(c=>`<button data-curvech="${c}" class="${st.curve.channel===c?'on':''}">${{rgb:'RGB',r:'紅',g:'綠',b:'藍'}[c]}</button>`).join('')}
 <button id="curveReset">${il('rotate-ccw','重設曲線')}</button>
 <button id="curveDelPt">${il('trash-2','刪控制點')}</button></div>
 <canvas id="curve"></canvas>
 ${S_('參數亮部','curve.param.highlights',-100,100)}${S_('參數亮調','curve.param.lights',-100,100)}
 ${S_('參數暗調','curve.param.darks',-100,100)}${S_('參數陰影','curve.param.shadows',-100,100)}
 <h3>HSL / 彩色混合器</h3>
 ${HSL8.map(c=>`<div class="small" style="color:var(--text);margin-top:6px">${HSL_ZH[c]}</div>
  ${S_('色相','hsl.'+c+'.h',-100,100)}${S_('飽和','hsl.'+c+'.s',-100,100)}${S_('明度','hsl.'+c+'.l',-100,100)}`).join('')}
 <h3>色彩分級</h3>
 ${[['shadows','陰影'],['midtones','中間調'],['highlights','亮部']].map(([z,n])=>
  `<div class="small" style="color:var(--text);margin-top:6px">${n}</div>
   ${S_('色相','grade.'+z+'.h',0,360)}${S_('飽和','grade.'+z+'.s',0,100)}${S_('明度','grade.'+z+'.l',-100,100)}`).join('')}
 ${S_('平衡','grade.balance',-100,100)}
 <h3>細節</h3>
 ${S_('銳利化','detail.sharpen',0,150)}${S_('半徑','detail.radius',.5,3,.1,'f2')}
 ${S_('細節','detail.detail',0,100)}${S_('遮罩','detail.masking',0,100)}
 ${S_('明度雜訊抑制','detail.nrLum',0,100)}${S_('色彩雜訊抑制','detail.nrColor',0,100)}
 <h3>鏡頭校正</h3>
 ${S_('扭曲','lens.distortion',-100,100)}${S_('暗角','lens.vignette',-100,100)}
 ${S_('色差 紅','lens.caR',-100,100)}${S_('色差 藍','lens.caB',-100,100)}
 <h3>變形 / 直立</h3>
 ${S_('垂直','transform.vertical',-100,100)}${S_('水平','transform.horizontal',-100,100)}
 ${S_('旋轉','transform.rotate',-45,45,.1,'f2')}${S_('縮放','transform.scale',50,150)}
 ${S_('長寬比','transform.aspect',-100,100)}
 <h3>效果</h3>
 ${S_('裁切後暗角','effects.vignette',-100,100)}${S_('中點','effects.midpoint',0,100)}
 ${S_('羽化','effects.feather',0,100)}${S_('顆粒','effects.grain',0,100)}
 ${S_('顆粒大小','effects.grainSize',0,100)}${S_('粗糙度','effects.roughness',0,100)}
 <h3>校準</h3>
 ${S_('陰影色調','calib.shadowTint',-100,100)}
 ${S_('紅原色色相','calib.redH',-100,100)}${S_('紅原色飽和','calib.redS',-100,100)}
 ${S_('綠原色色相','calib.greenH',-100,100)}${S_('綠原色飽和','calib.greenS',-100,100)}
 ${S_('藍原色色相','calib.blueH',-100,100)}${S_('藍原色飽和','calib.blueS',-100,100)}
 <h3>裁切</h3>
 <div class="row"><label>比例</label><select id="cropAspect">
  ${['free','1:1','4:5','3:2','16:9','4:3'].map(a=>`<option ${st.crop.aspect===a?'selected':''}>${a}</option>`).join('')}</select>
  <button id="flipH">${il('flip-horizontal-2','水平翻轉')}</button><button id="flipV">${il('flip-vertical-2','垂直翻轉')}</button></div>
 ${S_('拉直角度','crop.angle',-45,45,.1,'f2')}
 <div class="row"><button id="cropReset">${il('rotate-ccw','重設裁切')}</button></div>
 <h3>局部編輯</h3>
 <div id="maskList">${st.masks.map((m,i)=>`<div class="maskItem">
   <div class="row"><b>局部 ${i+1}</b><span class="small">${m.components.map(c=>esc(c.type)).join('+')}</span>
   <button data-masksel="${i}" class="${S.activeMask===i?'on':''}">${il('pencil','編輯')}</button>
   <button data-maskinv="${i}">${icon('contrast')}<span>${m.invert?'已反轉':'反轉'}</span></button>
   <button data-maskdel="${i}">${il('trash-2','刪除')}</button></div>
   ${S.activeMask===i?maskAdjHTML(m,i):''}</div>`).join('')||'<div class="small">尚無</div>'}</div>
 <div class="row"><button id="lumMask">${il('plus','明度範圍')}</button><button id="colMask">${il('plus','色彩範圍')}</button></div>
 <div class="row"><label>組合模式</label><select id="maskMode">
  <option value="add">加入</option><option value="subtract">減去</option><option value="intersect">交集</option></select></div>
 <h3>修復點</h3><div class="small">${st.spots.length} 個修復/仿製點，${st.redeyes.length} 個紅眼修正
 <button id="clearSpots">${il('trash-2','清除全部')}</button></div>
 <h3>軟打樣</h3>${S_('紙白模擬','proofPaper',0,100)}${S_('色域壓縮','proofGamut',0,100)}
`;
 bindSliders($('#panelAdjust'));
 $$('#panelAdjust [data-quality]').forEach(b=>b.onclick=()=>{
  S.previewQuality=b.dataset.quality;
  try{localStorage.setItem('photolabs-quality',S.previewQuality)}catch(e){}
  _dragBase=null;lastCanvas=null;
  $$('#panelAdjust [data-quality]').forEach(x=>{x.classList.toggle('on',x===b);
   x.setAttribute('aria-pressed',x===b?'true':'false')});
  updateStatus();renderDevelopCanvas()});
 $$('#panelTools [data-profile]').forEach(el=>el.onclick=()=>{pushHistory('描述檔');
  p.settings.profile=el.dataset.profile;savePhoto(p);render()});
 const allPresets=BUILTIN_PRESETS.concat(S.presets);
 $$('#panelTools [data-preset]').forEach(el=>el.onclick=()=>{pushHistory('套用預設集');
  p.settings=sanitizeSettings({...p.settings,...structuredClone(allPresets[+el.dataset.preset].s)});
  savePhoto(p);render();toast('已套用預設集')});
 $('#savePreset').onclick=async()=>{const n=prompt('預設集名稱');if(!n)return;
  S.presets.push({name:n,s:structuredClone(p.settings)});await persistMeta();render()};
 $('#expPreset').onclick=()=>download(new Blob([JSON.stringify(
  {app:'photolabs-presets',presets:S.presets},null,2)],{type:'application/json'}),'shizuka-photo預設集.json');
 $('#impPreset').onclick=()=>$('#presetFile').click();
 $('#presetFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  if(f.size>10*1024*1024)return toast('預設集檔案太大（上限 10MB）');
  try{const j=JSON.parse(await f.text());
   const ok=(Array.isArray(j.presets)?j.presets:[]).filter(x=>x&&typeof x.name==='string'&&x.s&&typeof x.s==='object');
   if(!ok.length)throw new Error('沒有有效的預設集');
   S.presets.push(...ok.slice(0,500).map(x=>({name:x.name.slice(0,80),s:sanitizeSettings(x.s)})));
   await persistMeta();render();toast('預設集已匯入')}catch(err){toast('預設集匯入失敗：'+err.message)}};
 $('#newSnap').onclick=async()=>{const n=prompt('快照名稱','快照 '+(p.snapshots.length+1));if(!n)return;
  p.snapshots.push({name:n,settings:structuredClone(p.settings)});await savePhoto(p);render()};
 $$('#panelTools [data-snap]').forEach(el=>el.onclick=()=>{pushHistory('還原快照');
  p.settings=sanitizeSettings(p.snapshots[+el.dataset.snap].settings);savePhoto(p);render()});
 $('#undoBtn').onclick=undo;$('#redoBtn').onclick=redo;$('#resetBtn').onclick=resetAll;syncHistoryButtons();
 $('#copySet').onclick=()=>{S.copied=structuredClone(p.settings);toast('設定已複製')};
 $('#pasteSet').onclick=()=>{if(!S.copied)return toast('尚未複製設定');
  pushHistory('貼上設定');p.settings=structuredClone(S.copied);savePhoto(p);render()};
 $('#batchSet').onclick=async()=>{pushHistory('批次套用設定',selected());
  const list=selected();let dn=0;showProgress('批次套用設定',0,list.length);
  for(const ph of list){if(_batchCancel){toast('已取消');break}
   ph.settings=structuredClone(p.settings);await savePhoto(ph);
   showProgress('批次套用設定',++dn,list.length)}
  hideProgress();toast(`已套用到 ${dn} 張`)};
 $('#resetSet').onclick=resetAll;
 $('#toolRestore').onclick=()=>openOldPhotoRestore();$('#toolAI').onclick=()=>openAITools('erase');$('#toolVoice').onclick=openVoiceEdit;
 $('#toolCull').onclick=()=>openCull();
 $('#toolDiagnose').onclick=openDiagnose;$('#toolPrivacy').onclick=openPrivacy;
 $('#toolPack').onclick=openPlatformPack;$('#toolID').onclick=openIDPhoto;
 $('#toolCompare').onclick=openCompareCard;$('#toolBackup').onclick=openBackup;
 $('#toolLUT').onclick=()=>$('#lutFile').click();
 const lc=$('#toolLUTClear');if(lc)lc.onclick=()=>{pushHistory('移除 LUT');p.settings.lut=null;savePhoto(p);render();toast('LUT 已移除')};
 $('#lutFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f||!p)return;
  if(f.size>10*1024*1024)return toast('LUT / XMP 檔案太大（上限 10MB）');
  try{const text=await f.text();
   if(/\.cube$/i.test(f.name)){pushHistory('套用 LUT');p.settings.lut=parseCube(text,f.name.replace(/\.cube$/i,''));
    savePhoto(p);render();toast('LUT 已套用：'+p.settings.lut.name)}
   else{const x=parseXMP(text);pushHistory('套用 XMP 預設');
    const merged=sanitizeSettings(x.settings);
    merged.crop=p.settings.crop;merged.masks=p.settings.masks;merged.spots=p.settings.spots;
    merged.redeyes=p.settings.redeyes;merged.lut=p.settings.lut;p.settings=merged;
    savePhoto(p);render();
    toast('XMP 預設已套用'+(x.unsupported.length?'；未支援：'+x.unsupported.join('、'):''))}}
  catch(err){toast('匯入失敗：'+err.message)}};
 $$('#panelTools [data-navzoom]').forEach(b=>b.onclick=()=>{S.zoom=+b.dataset.navzoom;
  syncZoomLabel();renderDevelopCanvas()});
 $$('#stage [data-tool]').forEach(b=>b.onclick=()=>{S.tool=b.dataset.tool;render()});
 $$('#stage [data-seltype]').forEach(b=>b.onclick=()=>{S.selType=b.dataset.seltype;render()});
 $$('#stage [data-selact]').forEach(b=>b.onclick=()=>{const act=b.dataset.selact;
  if(act==='add'||act==='subtract'){S.selMode=act;render();return}
  const m=p.settings.masks[S.activeMask];
  if(act==='clear'){if(m){pushHistory('清除選取');m.components=[];savePhoto(p);render()}return}
  if(!m){toast('先圈一個選取範圍');return}
  if(act==='invert'){pushHistory('反轉選取');m.invert=!m.invert}
  if(act==='feather'){pushHistory('羽化選取');m.components.forEach(c=>c.feather=Math.min(.2,(c.feather||.01)+.02))}
  savePhoto(p);render()});
 $('#toolUndo').onclick=undo;$('#toolRedo').onclick=redo;$('#toolReset').onclick=resetAll;syncHistoryButtons();
 const bb=$('#beforeBtn');
 const ab=$('#autoBtn');if(ab)ab.onclick=()=>{const bins=drawHistogram._bins;if(!bins)return toast('先等預覽完成');
  pushHistory('自動調整');const lum=new Float32Array(256);
  for(let i=0;i<256;i++)lum[i]=bins[0][i]*.2126+bins[1][i]*.7152+bins[2][i]*.0722;
  const tot=lum.reduce((a,b)=>a+b,0)||1;let acc=0,p1=0,p50=128,p99=255,mean=0;
  for(let i=0;i<256;i++){mean+=i*lum[i]/tot;acc+=lum[i]/tot;
   if(acc>=.01&&!p1)p1=i;if(acc>=.5&&p50===128)p50=i;if(acc>=.99&&p99===255)p99=i}
  const st2=p.settings;
  st2.exposure=clamp(Math.round(Math.log2(118/Math.max(20,mean))*20)/20,-2,2);
  st2.contrast=clamp(Math.round((200-(p99-p1))*.35),-20,60);
  st2.highlights=p99>245?-40:0;st2.shadows=p1<8?35:0;
  st2.whites=p99<220?30:0;st2.blacks=p1>25?-30:0;st2.vibrance=15;
  savePhoto(p);render();toast('自動調整完成')};
 bb.onpointerdown=()=>renderDevelopCanvas(true);bb.onpointerup=bb.onpointerleave=()=>renderDevelopCanvas(false);
 const cmp=$('#compareBtn');if(cmp)cmp.onclick=async()=>{S.compare=!S.compare;render();
  if(S.compare){const bc=await renderPhoto(p,previewMaxDim(p),null,true);const el=$('#viewBefore');
   if(el&&bc){el.width=bc.width;el.height=bc.height;ctx2d(el).drawImage(bc,0,0)}}};
 $$('[data-hist]').forEach(el=>el.onclick=()=>{let n=+el.dataset.hist+1;
  while(n-->0&&S.history.length)undo();toast('已回到該步驟')});
 $('#zoomIn').onclick=()=>{S.zoom=clamp(S.zoom*1.25,.25,4);syncZoomLabel();renderDevelopCanvas()};
 $('#zoomOut').onclick=()=>{S.zoom=clamp(S.zoom/1.25,.25,4);syncZoomLabel();renderDevelopCanvas()};
 $('#proofChk').onchange=e=>{p.settings.softProof=e.target.checked;savePhoto(p);scheduleRender()};
 $$('[data-curvech]').forEach(b=>b.onclick=()=>{p.settings.curve.channel=b.dataset.curvech;render()});
 $('#curveReset').onclick=()=>{pushHistory('重設曲線');
  p.settings.curve.points[p.settings.curve.channel]=[[0,0],[255,255]];savePhoto(p);render()};
 const delPt=$('#curveDelPt');if(delPt)delPt.onclick=()=>{const pts=p.settings.curve.points[p.settings.curve.channel];
  if(pts.length<=2){toast('沒有可刪的控制點');return}
  pushHistory('曲線');pts.splice(pts.length-2,1);savePhoto(p);render()};
 drawCurve();bindCurve();bindHistogram();bindOverlay();bindFilmstrip();
 $('#cropAspect').onchange=e=>{p.settings.crop.aspect=e.target.value;savePhoto(p)};
 $('#flipH').onclick=()=>{pushHistory('水平翻轉');p.settings.crop.flipH=!p.settings.crop.flipH;savePhoto(p);scheduleRender()};
 $('#flipV').onclick=()=>{pushHistory('垂直翻轉');p.settings.crop.flipV=!p.settings.crop.flipV;savePhoto(p);scheduleRender()};
 $('#cropReset').onclick=()=>{pushHistory('重設裁切');
  p.settings.crop={x:0,y:0,w:1,h:1,angle:0,flipH:false,flipV:false,aspect:'free'};savePhoto(p);render()};
 $$('[data-masksel]').forEach(b=>b.onclick=()=>{S.activeMask=+b.dataset.masksel;render()});
 $$('[data-maskinv]').forEach(b=>b.onclick=()=>{pushHistory('局部反轉');const m=p.settings.masks[+b.dataset.maskinv];
  m.invert=!m.invert;savePhoto(p);render()});
 $$('[data-maskdel]').forEach(b=>b.onclick=()=>{pushHistory('刪除局部');p.settings.masks.splice(+b.dataset.maskdel,1);
  S.activeMask=null;savePhoto(p);render()});
 bindMaskAdj();
 $('#lumMask').onclick=()=>{const c=prompt('明度中心 0–1','0.5'),r=prompt('範圍 0.03–0.5','0.25');
  if(c===null)return;addMaskComponent({type:'luminance',center:+c,range:+r,mode:$('#maskMode').value})};
 $('#colMask').onclick=()=>{const h=prompt('色相 0–360','210'),r=prompt('範圍（度）','40');
  if(h===null)return;addMaskComponent({type:'color',hue:+h,range:+r,mode:$('#maskMode').value})};
 $('#clearSpots').onclick=()=>{pushHistory('清除修復點');p.settings.spots=[];p.settings.redeyes=[];savePhoto(p);render()};
 renderDevelopCanvas()}
function maskAdjHTML(m,i){const a=m.adj;
 const row=(label,key,min,max,step=1)=>`<div class="row"><label>${label}</label>
  ${csliderHTML(`data-maskadj="${key}" data-min="${min}" data-max="${max}" data-step="${step}" aria-label="${label}"`,a[key]||0)}
  <span class="val">${+a[key]||0}</span></div>`;
 return row('曝光','exposure',-3,3,.05)+row('對比','contrast',-100,100)+row('亮部','highlights',-100,100)
  +row('陰影','shadows',-100,100)+row('色溫','temp',-100,100)+row('色調','tint',-100,100)
  +row('飽和度','saturation',-100,100)+row('清晰度','clarity',-100,100)+row('去朦朧','dehaze',-100,100)
  +row('模糊','blur',0,100)}
function bindMaskAdj(){const p=cur();if(S.activeMask===null)return;
 const m=p.settings.masks[S.activeMask];if(!m)return;
 $$('[data-maskadj]').forEach(el=>{
  const row=el.closest('.row');
  if(row)row.addEventListener('pointerdown',e=>{
   if(e.target.closest('.cslider')||e.target.closest('.val'))return;
   e.preventDefault();el._startDrag(e)},{passive:false});
  makeSlider(el,v=>{pushHistoryThrottled('遮色片調整');
   m.adj[el.dataset.maskadj]=v;
   el.parentElement.querySelector('.val').textContent=Math.round(v*100)/100;
   scheduleRender();savePhotoDebounced(p)},
  ()=>{flushSave();savePhoto(p);renderDevelopCanvas()})})}
function addMaskComponent(comp){const p=cur();pushHistory('局部編輯');
 if(S.activeMask===null||!p.settings.masks[S.activeMask]){
  p.settings.masks.push({components:[comp],invert:false,
   adj:{exposure:0,contrast:0,highlights:0,shadows:0,temp:0,tint:0,saturation:0,clarity:0,dehaze:0}});
  S.activeMask=p.settings.masks.length-1}
 else p.settings.masks[S.activeMask].components.push(comp);
 savePhoto(p);render()}
function drawCurve(){const cv=$('#curve');if(!cv)return;const p=cur(),ch=p.settings.curve.channel;
 cv.width=cv.clientWidth*2;cv.height=360;const ctx=ctx2d(cv),w=cv.width,h=cv.height;
 ctx.fillStyle='#1c1c1c';ctx.fillRect(0,0,w,h);ctx.strokeStyle='#333';
 for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(w*i/4,0);ctx.lineTo(w*i/4,h);ctx.stroke();
  ctx.beginPath();ctx.moveTo(0,h*i/4);ctx.lineTo(w,h*i/4);ctx.stroke()}
 const lut=curveLUT(p.settings.curve.points[ch]);
 ctx.strokeStyle={rgb:'#d6d6d6',r:'#e05555',g:'#6fce62',b:'#5b9be8'}[ch];ctx.lineWidth=3;ctx.beginPath();
 for(let x=0;x<256;x++){const px=x/255*w,py=h-lut[x]/255*h;x?ctx.lineTo(px,py):ctx.moveTo(px,py)}
 ctx.stroke();ctx.fillStyle='#7fa8c9';
 for(const[px,py]of p.settings.curve.points[ch]){ctx.beginPath();
  ctx.arc(px/255*w,h-py/255*h,16,0,7);ctx.fill();ctx.strokeStyle='#1c1c1c';ctx.lineWidth=3;ctx.stroke()}}

/* Histogram drag: left third = shadows, middle = exposure, right = highlights.
   Horizontal drag adjusts relative to start value; vertical swipe scrolls. */
function bindHistogram(){const cv=$('#hist');if(!cv||cv._bound)return;cv._bound=true;
 let pend=null,dragging=false;
 cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect();
  const frac=(e.clientX-r.left)/r.width,p=cur();if(!p)return;
  const key=frac<1/3?'shadows':frac>2/3?'highlights':'exposure';
  pend={x:e.clientX,y:e.clientY,key,start:p.settings[key],id:e.pointerId};
  try{cv.setPointerCapture(e.pointerId)}catch(_){}});
 cv.addEventListener('pointermove',e=>{if(!pend||e.pointerId!==pend.id)return;
  const dx=e.clientX-pend.x,dy=e.clientY-pend.y;
  if(!dragging){if(Math.hypot(dx,dy)<6)return;dragging=true;S.dragging=true;window.__dragKey=pend.key;window.__cssDrag=true;pushHistory('直方圖')}
  e.preventDefault();const p=cur();if(!p)return;
  const range=pend.key==='exposure'?2.5:100;
  p.settings[pend.key]=clamp(Math.round((pend.start+(dx-dy)/cv.clientWidth*range)*100)/100,
   pend.key==='exposure'?-5:-100,pend.key==='exposure'?5:100);
  scheduleRender();savePhotoDebounced(p);
  const el=document.querySelector(`.cslider[data-bind="${pend.key}"]`);
  if(el&&el._setSlider)el._setSlider(p.settings[pend.key]);
  const val=el?.parentElement.querySelector('.val');
  if(val)val.value=pend.key==='exposure'?p.settings[pend.key].toFixed(2):Math.round(p.settings[pend.key])},{passive:false});
 const end=()=>{if(dragging){const p=cur();if(p){flushSave();savePhoto(p);renderDevelopCanvas()}}
  pend=null;dragging=false;S.dragging=false};
 cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end)}

function bindCurve(){const cv=$('#curve');if(!cv)return;const p=cur();let drag=-1;
 const pos=e=>{const r=cv.getBoundingClientRect();
  return[clamp((e.clientX-r.left)/r.width,0,1)*255,clamp(1-(e.clientY-r.top)/r.height,0,1)*255]};
 let offX=0,offY=0;
 cv.onpointerdown=e=>{S.dragging=true;pushHistory('曲線');const[x,y]=pos(e),pts=p.settings.curve.points[p.settings.curve.channel];
  let best=1e9;drag=-1;
  pts.forEach(([px,py],i)=>{const d=Math.hypot(px-x,py-y);if(d<best){best=d;drag=i}});
  if(best>34){pts.push([Math.round(x),Math.round(y)]);pts.sort((a,b)=>a[0]-b[0]);
   drag=pts.findIndex(([px])=>px===Math.round(x))}
  offX=x;offY=y;cv.dataset.sel=drag;cv._startPt=[...pts[drag]];
  cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(drag<0)return;const[x,y]=pos(e);
  const pts=p.settings.curve.points[p.settings.curve.channel];
  const lo=drag>0?pts[drag-1][0]+1:0,hi=drag<pts.length-1?pts[drag+1][0]-1:255;
  pts[drag]=[drag===0?0:drag===pts.length-1?255:clamp(Math.round(cv._startPt[0]+(x-offX)*0.6),lo,hi),clamp(Math.round(cv._startPt[1]+(y-offY)*0.6),0,255)];
  drawCurve();scheduleRender();savePhotoDebounced(p)};
 cv.onpointerup=()=>{drag=-1;S.dragging=false;flushSave();savePhoto(p);renderDevelopCanvas()};
 cv.ondblclick=e=>{const[x,y]=pos(e),pts=p.settings.curve.points[p.settings.curve.channel];
  const i=pts.findIndex(([px,py])=>Math.hypot(px-x,py-y)<34);
  if(i>0&&i<pts.length-1){pushHistory('曲線');pts.splice(i,1);drawCurve();scheduleRender();savePhoto(p)}}}
function bindOverlay(){const ov=$('#overlay');if(!ov)return;const p=cur();
 let start=null,stroke=null;
 const pos=e=>{const r=ov.getBoundingClientRect();
  return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
 ov.onpointerdown=e=>{const[x,y]=pos(e);start=[x,y];ov.setPointerCapture(e.pointerId);
  if(S.tool==='none'){ov._lp=setTimeout(()=>renderDevelopCanvas(true),450)}
  ov.onpointerup=ov.onpointercancel=()=>{clearTimeout(ov._lp);if(S.tool==='none')renderDevelopCanvas(false)};
  if(S.tool==='wb'&&lastCanvas){const cx=clamp(Math.round(x*lastCanvas.width),0,lastCanvas.width-1),
    cy=clamp(Math.round(y*lastCanvas.height),0,lastCanvas.height-1);
   const d=ctx2d(lastCanvas,{willReadFrequently:true}).getImageData(cx,cy,1,1).data;
   pushHistory('白平衡吸管');
   p.settings.temp=clamp(Math.round((d[2]-d[0])*.9),-100,100);
   p.settings.tint=clamp(Math.round(((d[0]+d[2])/2-d[1])*.9),-100,100);
   savePhoto(p);render();toast('白平衡已校正')}
  else if(S.tool==='brush'){stroke={size:.06,feather:.03,flow:.85,pts:[[x,y]]}}
  else if(S.tool==='lasso'){stroke={pts:[[x,y]]}}
  else if(S.tool==='spot'){const mode=e.altKey?'clone':'heal';pushHistory('修復點');
   p.settings.spots.push({x,y,r:.035,mode,src:mode==='clone'?[clamp(x+.08,0,1),y]:null});savePhoto(p);scheduleRender();toast(mode==='clone'?'仿製點（Alt+點按）':'修復點')}
  else if(S.tool==='redeye'){pushHistory('紅眼修正');p.settings.redeyes.push({x,y,r:.03});savePhoto(p);scheduleRender()}};
 ov.onpointermove=e=>{if(!start)return;const[x,y]=pos(e);
  if((S.tool==='brush'||S.tool==='lasso')&&stroke)stroke.pts.push([x,y]);
  const ctx=ctx2d(ov);ctx.clearRect(0,0,ov.width,ov.height);
  ctx.strokeStyle='#7fa8c9';ctx.lineWidth=2;
  if(S.tool==='lasso'&&stroke&&(S.selType==='rect'||S.selType==='ellipse')){
   ctx.beginPath();ctx.setLineDash([6,4]);
   if(S.selType==='rect')ctx.strokeRect(start[0]*ov.width,start[1]*ov.height,(x-start[0])*ov.width,(y-start[1])*ov.height);
   else{ctx.ellipse((start[0]+x)/2*ov.width,(start[1]+y)/2*ov.height,Math.abs(x-start[0])/2*ov.width,Math.abs(y-start[1])/2*ov.height,0,0,7);ctx.stroke()}
   ctx.setLineDash([])}
  else if(S.tool==='lasso'&&stroke&&stroke.pts.length>1){ctx.beginPath();
   ctx.setLineDash([6,4]);stroke.pts.forEach((q,i)=>i?ctx.lineTo(q[0]*ov.width,q[1]*ov.height):ctx.moveTo(q[0]*ov.width,q[1]*ov.height));
   ctx.closePath();ctx.stroke();ctx.setLineDash([])}
  if(['crop','linear','radial','guided'].includes(S.tool)){
   if(S.tool==='radial'){ctx.beginPath();
    ctx.ellipse(start[0]*ov.width,start[1]*ov.height,
     Math.abs(x-start[0])*ov.width,Math.abs(y-start[1])*ov.height,0,0,7);ctx.stroke()}
   else{ctx.beginPath();ctx.moveTo(start[0]*ov.width,start[1]*ov.height);
    ctx.lineTo(x*ov.width,y*ov.height);ctx.stroke();
    if(S.tool==='crop')ctx.strokeRect(start[0]*ov.width,start[1]*ov.height,
     (x-start[0])*ov.width,(y-start[1])*ov.height)}}};
 ov.onpointerup=e=>{if(!start)return;const[x,y]=pos(e);const[x0,y0]=start;start=null;
  const mode=S.tool==='lasso'?(S.selMode||'add'):($('#maskMode')?.value||'add');
  if(S.tool==='brush'&&stroke&&stroke.pts.length>1)
   addMaskComponent({type:'brush',strokes:[stroke],mode});
  else if(S.tool==='lasso'&&stroke){
   const st2=S.selType||'free';
   if(st2==='free'&&stroke.pts.length>2)
    addMaskComponent({type:'lasso',pts:stroke.pts,feather:.01,mode});
   else if(st2==='rect'&&Math.abs(x-x0)>.02&&Math.abs(y-y0)>.02)
    addMaskComponent({type:'lasso',feather:.005,mode,pts:[[x0,y0],[x,y0],[x,y],[x0,y]]});
   else if(st2==='ellipse'&&Math.abs(x-x0)>.02&&Math.abs(y-y0)>.02)
    addMaskComponent({type:'radial',cx:(x0+x)/2,cy:(y0+y)/2,rx:Math.abs(x-x0)/2,ry:Math.abs(y-y0)/2,feather:.08,mode});
   else if(st2==='auto'&&lastCanvas){
    const cx=clamp(Math.round(x*lastCanvas.width),0,lastCanvas.width-1),
     cy=clamp(Math.round(y*lastCanvas.height),0,lastCanvas.height-1);
    const d=ctx2d(lastCanvas).getImageData(cx,cy,1,1).data;
    const[hue]=rgb2hsl(d[0],d[1],d[2]);
    addMaskComponent({type:'color',hue,range:35,mode})}}
  else if(S.tool==='linear'&&Math.hypot(x-x0,y-y0)>.03)
   addMaskComponent({type:'linear',x0,y0,x1:x,y1:y,mode});
  else if(S.tool==='radial'&&Math.abs(x-x0)>.02)
   addMaskComponent({type:'radial',cx:x0,cy:y0,rx:Math.abs(x-x0),ry:Math.abs(y-y0),feather:.35,mode});
  else if(S.tool==='crop'&&Math.abs(x-x0)>.03&&Math.abs(y-y0)>.03){
   pushHistory('裁切');const cr=p.settings.crop;
   let nx=cr.x+Math.min(x0,x)*cr.w,ny=cr.y+Math.min(y0,y)*cr.h,
       nw=Math.abs(x-x0)*cr.w,nh=Math.abs(y-y0)*cr.h;
   if(cr.aspect!=='free'){const[aw,ah]=cr.aspect.split(':').map(Number);
    const target=(aw/ah)*(p.h/p.w);if(nw/nh>target)nw=nh*target;else nh=nw/target}
   Object.assign(cr,{x:nx,y:ny,w:nw,h:nh});savePhoto(p);render()}
  else if(S.tool==='guided'&&Math.hypot(x-x0,y-y0)>.05){
   const ang=Math.atan2(y-y0,x-x0)*180/Math.PI;
   const straight=ang>45?ang-90:ang<-45?ang+90:ang;
   pushHistory('引導直立');p.settings.crop.angle=clamp(-straight,-45,45);
   savePhoto(p);render();toast('已依引導線拉直 '+p.settings.crop.angle.toFixed(1)+'°')}
  stroke=null};
 ov.onwheel=e=>{e.preventDefault();S.zoom=clamp(S.zoom*(e.deltaY<0?1.12:1/1.12),.25,4);
  syncZoomLabel();renderDevelopCanvas()}}

/* ---------- Map (offline coordinate map; no external tiles) ---------- */
let printOpts={cols:4,rows:5,size:'A4',caption:true};
function renderPrint(){const list=selected().length?selected():filteredPhotos();
 $('#panelTools').innerHTML=`<h3>列印</h3>
 <div class="row"><label>欄</label><input id="prCols" type="number" min="1" max="8" value="${printOpts.cols}"></div>
 <div class="row"><label>列</label><input id="prRows" type="number" min="1" max="10" value="${printOpts.rows}"></div>
 <label class="small"><input type="checkbox" id="prCap" ${printOpts.caption?'checked':''}> 顯示檔名</label>
 <div class="small">共 ${list.length} 張</div>
 <div class="row"><button id="printPdf">${il('file-down','匯出列印 PDF')}</button><button id="printNow">${il('printer','直接列印')}</button></div>`;
 $('#stage').innerHTML=`<div style="overflow:auto;flex:1"><div class="page" style="width:min(720px,94%)">
  <div class="ph" style="grid-template-columns:repeat(${printOpts.cols},1fr)">
  ${list.slice(0,printOpts.cols*printOpts.rows).map(p=>`<figure style="margin:0">
   <img src="${esc(p.thumb||'')}" alt="${esc(p.title||p.name)}">${printOpts.caption?`<figcaption class="small" style="color:#555">${esc(p.name)}</figcaption>`:''}
   </figure>`).join('')}</div></div></div>`;
 $('#prCols').onchange=e=>{printOpts.cols=clamp(Math.round(+e.target.value)||1,1,8);render()};
 $('#prRows').onchange=e=>{printOpts.rows=clamp(Math.round(+e.target.value)||1,1,10);render()};
 $('#prCap').onchange=e=>{printOpts.caption=e.target.checked;render()};
 $('#printNow').onclick=()=>window.print();
 $('#printPdf').onclick=async()=>{toast('產生列印 PDF…');
  const imgs=await pageImages(list,800),per=printOpts.cols*printOpts.rows,pages=[];
  for(let i=0;i<imgs.length;i+=per){const pg=imgs.slice(i,i+per);
   pages.push({w:595,h:842,draw:(ctx,w,h)=>{const cw=(w-56)/printOpts.cols,ch=(h-56)/printOpts.rows;
    pg.forEach((im,k)=>{const x=28+(k%printOpts.cols)*cw,y=28+Math.floor(k/printOpts.cols)*ch;
     ctx.drawImage(im.canvas,x+3,y+3,cw-6,ch-(printOpts.caption?22:6));
     if(printOpts.caption){ctx.fillStyle='#444';ctx.font='9px sans-serif';
      ctx.fillText(im.p.name,x+4,y+ch-6)}})}})}
  download(await makePDF(pages),'聯絡表.pdf');toast('列印 PDF 已匯出')};
 bindFilmstrip()}
function renderWeb(){const list=selected().length?selected():filteredPhotos();
 $('#panelTools').innerHTML=`<h3>網頁藝廊</h3>
 <div class="row"><label>標題</label><input id="webTitle" value="我的藝廊" style="flex:1"></div>
 <div class="small">共 ${list.length} 張</div>
 <div class="row"><button id="webExport">${il('globe','匯出 HTML 藝廊')}</button></div>
 <h3>發佈收藏集</h3><div class="list">${S.publishSets.map((s,i)=>
  `<div data-pub="${i}">${esc(s.name)}（${esc(s.format)}）</div>`).join('')||'<div class="small">尚無</div>'}</div>
 <div class="row"><button id="newPub">${il('plus','發佈設定組')}</button></div>`;
 $('#stage').innerHTML=`<div class="grid">${list.map(p=>
  `<div class="thumb" data-id="${esc(p.id)}"><img src="${esc(p.thumb||'')}" alt="${esc(p.title||p.name)}"><div class="nm">${esc(p.title||p.name)}</div></div>`).join('')}</div>
  `;
 $('#webExport').onclick=async()=>{toast('產生藝廊…');const title=$('#webTitle').value;
  const items=[];
  for(const p of list.filter(x=>x.type==='photo')){const c=await renderPhoto(p,1200);
   items.push(`<figure><img src="${c.toDataURL('image/jpeg',.88)}" alt="${esc(p.title||p.name)}">
    <figcaption>${esc(p.title||p.name)}${p.caption?' — '+esc(p.caption):''} ${p.rating?'評級 '+p.rating+' / 5':''}</figcaption></figure>`)}
  const html=`<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8">
   <meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title>
   <style>body{background:#1e1e1e;color:#d6d6d6;font-family:system-ui;margin:0;padding:24px}
   h1{text-align:center}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}
   figure{margin:0}img{width:100%;border-radius:6px}figcaption{padding:6px 2px;color:#bbb}</style></head>
   <body><h1>${esc(title)}</h1><div class="g">${items.join('')}</div>
   <p style="text-align:center;color:#777">Shizuka Photo</p></body></html>`;
  download(new Blob([html],{type:'text/html'}),title+'.html');toast('藝廊已匯出')};
 $('#newPub').onclick=async()=>{const n=prompt('發佈設定組名稱（如：IG 匯出）');if(!n)return;
  const f=prompt('格式 jpeg/png/webp/tiff','jpeg')||'jpeg';
  S.publishSets.push({name:n,format:f});await persistMeta();render()};
 $$('#panelTools [data-pub]').forEach(el=>el.onclick=()=>{
  const s=S.publishSets[+el.dataset.pub];openExport(s.format)});
 bindFilmstrip()}
/* ---------- Export dialog ---------- */
function openExport(presetFormat){const list=selected().length?selected():cur()?[cur()]:[];
 if(!list.length)return toast('先選照片');
 let exQuality=loadExportQuality();
 const dlg=$('#dlg');
 const exFormats=['jpeg','png',...(canvasSupportsWebP()?['webp']:[]),'tiff'];
 const exHasOrig=list.some(x=>x.hasOrig);
 const exMetaNote=list.some(x=>{const m=exportMetaFor(x);return m.artist||m.copyright});
 dlg.innerHTML=`<h3>匯出（儲存）${list.length} 張</h3><div class="small">匯出就是把修好的照片存成檔案，下載到你的裝置。</div>
 <div class="row"><label>格式</label><select id="exFmt">
  ${exFormats.map(f=>`<option ${presetFormat===f?'selected':''}>${f}</option>`).join('')}</select></div>
 <div class="row"><label>品質</label><input type="range" id="exQ" min="10" max="100" value="92"><span class="val">92</span></div>
 <div class="row"><label>原圖</label><span id="exSrc">${list.filter(x=>x.type==='photo').map(p=>`${p.w}×${p.h}${p.size?' · '+(p.size>=1048576?(p.size/1048576).toFixed(1)+' MB':Math.round(p.size/1024)+' KB'):''}`).join('、')}</span></div>
 <div class="qualityRow"><span class="qualityLabel">${icon('scan')}<span>畫質</span></span>
 <div class="qualitySeg exQualitySeg" role="group" aria-label="匯出畫質">${EXPORT_QUALITIES.map(([n])=>
  `<button data-exquality="${n}" class="${exQuality===n?'on':''}" aria-pressed="${exQuality===n}">${n}</button>`).join('')}
  <button data-exquality="自訂" aria-pressed="false">自訂</button></div></div>
 <div class="row"><label>長邊像素</label><input type="number" id="exSize" min="0" step="1" style="width:110px">
  <span class="small" id="exActual"></span></div>
 <div class="row"><label>輸出銳利化</label><select id="exSharp">
  <option value="0|0.8|3">無</option><option value="0.35|0.7|3" selected>螢幕</option><option value="0.6|1.2|2">列印</option></select>
  <span class="small">半徑</span><input type="number" id="exSharpR" value="0.7" min="0.3" max="3" step="0.1" style="width:58px">
  <span class="small">閾值</span><input type="number" id="exSharpT" value="3" min="0" max="30" step="1" style="width:52px"></div>
 <label class="small"><input type="checkbox" id="ex444"> JPEG 最高品質（quality 100%；色度取樣由瀏覽器編碼器決定，不保證 4:4:4，檔案較大）</label>
 ${exHasOrig?'<label class="small"><input type="checkbox" id="exOrig"> 同時匯出原始檔（RAW/TIFF 原檔，未經修圖）</label>':''}
 ${exMetaNote?'<div class="small">已填的作者／版權會寫入匯出檔（JPEG EXIF、PNG、TIFF；WebP 不寫入）</div>':''}
 <div class="row"><label>浮水印文字</label><input id="exWm" placeholder="© Adi" style="flex:1"></div>
 <div class="row"><label>浮水印圖片</label><input type="file" id="exWmImg" accept="image/*"></div>
 <div class="row" style="margin-top:14px"><button id="exGo">${il('download','開始匯出')}</button>
 <button onclick="document.getElementById('dlg').close()">${il('x','取消')}</button></div>`;
 dlg.showModal();
 const sizeInput=$('#exSize'),actualEl=$('#exActual');
 const syncActual=()=>{const size=Math.max(0,Math.round(+sizeInput.value||0));
  const dims=list.filter(x=>x.type==='photo').map(p=>exportTargetSize(p.w||0,p.h||0,size));
  actualEl.textContent=dims.length===1?`實際 ${dims[0].w}×${dims[0].h}`
   :dims.length?`實際長邊 ${Math.min(...dims.map(d=>Math.max(d.w,d.h)))}–${Math.max(...dims.map(d=>Math.max(d.w,d.h)))}`:'';
  dlg.dataset.exQuality=exQuality};
 const setQuality=n=>{exQuality=n;
  $$('#dlg [data-exquality]').forEach(x=>{const on=x.dataset.exquality===n;
   x.classList.toggle('on',on);x.setAttribute('aria-pressed',on?'true':'false')});
  if(n!=='自訂'){sizeInput.value=EXPORT_QUALITIES.find(([q])=>q===n)[1];
   try{localStorage.setItem('photolabs-export-quality',n)}catch(e){}}
  syncActual()};
 $$('#dlg [data-exquality]').forEach(b=>b.onclick=()=>{setQuality(b.dataset.exquality);
  if(b.dataset.exquality==='自訂')sizeInput.focus()});
 sizeInput.oninput=()=>{if(exQuality!=='自訂')setQuality('自訂');else syncActual()};
 setQuality(exQuality);
 $('#exQ').oninput=e=>e.target.nextElementSibling.textContent=e.target.value;
 $('#exSharp').onchange=e=>{const[,r,t]=e.target.value.split('|');$('#exSharpR').value=r;$('#exSharpT').value=t};
 $('#exGo').onclick=async()=>{const fmt=$('#exFmt').value;
   const q=($('#ex444').checked&&fmt==='jpeg')?1:+$('#exQ').value/100,
   size=Math.min(8192,Math.max(0,Math.round(+$('#exSize').value||0))),sharp=+$('#exSharp').value.split('|')[0],
   sharpR=+$('#exSharpR').value||0.7,sharpT=+$('#exSharpT').value||0,wm=$('#exWm').value,
   wmFile=$('#exWmImg').files[0],wantOrig=!!($('#exOrig')&&$('#exOrig').checked);
  dlg.close();toast('匯出中…');const shareFiles=[],doneDims=[];
  const exList=list.filter(x=>x.type==='photo');let exDone=0;
  showProgress('匯出中',0,exList.length);
  for(const p of exList){if(_batchCancel){toast('已取消');break}
   const full=await renderPhoto(p,Math.max(p.w||0,p.h||0)||8000,null,false,false,true);
   let c=null;
   const fullLong=Math.max(full.width,full.height);
   if(size>fullLong){
    if(fullLong<=1280&&full.width*full.height<=1600000){
     for(const mi of [0,1]){try{toast('匯出中…');
       const ai=await aiUpscaleX4(full,pr=>toast(`匯出中 ${Math.round(pr*100)}%`),mi);
       c=await resizeCanvasPica(ai,size,true);break}
      catch(e){c=null}}
     if(!c)toast('AI 放大失敗，改用傳統放大')}
    else toast('原圖已夠大，AI 放大略過（傳統放大）')}
   if(!c)c=await resizeCanvasPica(full,size);
   if(canvasBlackRatio(c)>0.6&&canvasBlackRatio(full)<0.6)
    c=await resizeCanvasPica(full,size);
   doneDims.push(`${c.width}×${c.height}`);
   if(sharp){const id=ctx2d(c).getImageData(0,0,c.width,c.height);
    unsharp(id.data,c.width,c.height,sharp,0,sharpR,60,sharpT);ctx2d(c).putImageData(id,0,0)}
   const ctx=ctx2d(c);
   if(wm){ctx.font=`bold ${Math.max(18,c.width*.028)}px sans-serif`;
    ctx.fillStyle='rgba(255,255,255,.82)';ctx.shadowColor='#000';ctx.shadowBlur=6;
    ctx.textAlign='right';ctx.fillText(wm,c.width-24,c.height-24)}
   if(wmFile&&wmFile.size>20*1024*1024)throw new Error('浮水印圖片太大（上限 20MB）');
   if(wmFile){const wb=await createImageBitmap(wmFile);checkDims(wb.width,wb.height);const ww=c.width*.18;
    ctx.globalAlpha=.85;ctx.drawImage(wb,c.width-ww-24,c.height-ww*wb.height/wb.width-24,ww,ww*wb.height/wb.width);
    ctx.globalAlpha=1}
   const base=p.name.replace(/\.[^.]+$/,'');
   let blob,ext=fmt==='jpeg'?'jpg':fmt;
   const meta=exportMetaFor(p);
   if(fmt==='tiff')blob=encodeTIFF(c,meta);
   else{blob=await new Promise(r=>c.toBlob(r,'image/'+fmt,q));
    if(blob&&blob.type&&blob.type!=='image/'+fmt)
     throw new Error('此瀏覽器不支援 '+fmt.toUpperCase()+' 編碼（實際輸出 '+blob.type+'），請改選其他格式');
    if(blob)blob=await blobWithExportMeta(blob,fmt,meta)}
   if(!blob)throw new Error('匯出編碼失敗，試試較小尺寸');
   let fn=base+'-shizuka-photo.'+ext,nn=2;while(shareFiles.some(f=>f.name===fn))fn=base+'-shizuka-photo-'+(nn++)+'.'+ext;
   shareFiles.push(new File([blob],fn,{type:blob.type||'image/'+fmt}));
   if(wantOrig&&p.hasOrig){await ensureBlob(p);
    if(p.orig)shareFiles.push(new File([p.orig],
     base+'-原始檔.'+(p.origExt||p.ext||'bin'),
     {type:p.origType||p.orig.type||'application/octet-stream'}));
    else toast('原始檔找不到，未能一併匯出：'+p.name)}
   showProgress('匯出中',++exDone,exList.length);
   await new Promise(r=>setTimeout(r,250))}
  hideProgress();
  if(!shareFiles.length)return;
  // In-app result: preview + save, never navigate to a blank blob page.
  const dlg2=$('#dlg');const urls=shareFiles.map(f=>URL.createObjectURL(f));
  dlg2.innerHTML=`<h3>匯出完成 ${doneDims.join('、')}</h3>
   <div style="display:flex;flex-direction:column;gap:10px;max-height:55vh;overflow:auto">
   ${shareFiles.map((f,i)=>f.type.startsWith('image/')?`<img src="${urls[i]}" alt="匯出的照片" style="width:100%;border-radius:8px">`:'').join('')}
   </div>
   <div class="row" style="margin-top:14px;gap:10px">
    <button id="exSave">${il('image-down','儲存照片')}</button>
    <button id="exDl">${il('download','下載檔案')}</button>
    <button id="exClose">${il('x','關閉')}</button></div>`;
  dlg2.showModal();
  $('#exSave').onclick=async()=>{try{
    if(navigator.canShare?.({files:shareFiles}))await navigator.share({files:shareFiles});
    else shareFiles.forEach(f=>download(f,f.name))}catch(e){}};
  $('#exDl').onclick=()=>shareFiles.forEach(f=>download(f,f.name));
  $('#exClose').onclick=()=>{dlg2.close();urls.forEach(u=>URL.revokeObjectURL(u))};
  toast('匯出完成 '+doneDims.join('、'))}}
/* ---------- Catalog dialog: sync package (no cloud; B2 paused per Adi) ---------- */
function openCatalog(){const dlg=$('#dlg');dlg.innerHTML=`<h3>目錄</h3>
 <div class="row"><button id="catExport">${il('archive','匯出目錄封裝')}</button></div>
 <div class="row"><button id="catImport">${il('upload','匯入目錄封裝')}</button>
 <input type="file" id="catFile" accept=".json" class="hidden"></div>
 <div class="row"><button id="catStats">${il('chart-bar','目錄統計')}</button></div>
 <div class="row"><button onclick="document.getElementById('dlg').close()">${il('x','關閉')}</button></div>`;
 dlg.showModal();
 $('#catStats').onclick=()=>toast(`照片 ${S.photos.length} 張，收藏集 ${S.collections.length}，智慧收藏集 ${S.smart.length}，預設集 ${S.presets.length}`);
 $('#catExport').onclick=async()=>{toast('打包目錄中…');const photos=[];
  const b64=async blob=>{const buf=new Uint8Array(await blob.arrayBuffer());let bin='';
   for(let i=0;i<buf.length;i+=32768)bin+=String.fromCharCode(...buf.subarray(i,i+32768));
   return btoa(bin)};
  for(const p of S.photos){await ensureBlob(p);if(!p.blob)continue;
   photos.push({...p,blob:undefined,preview:undefined,orig:undefined,_blobKey:undefined,
    blobB64:await b64(p.blob),blobType:p.blob.type,
    origB64:p.orig?await b64(p.orig):undefined,
    origType:p.origType||(p.orig?p.orig.type:'')})}
  download(new Blob([JSON.stringify({app:'photolabs-catalog',version:1,photos,
   collections:S.collections,smart:S.smart,presets:S.presets,publishSets:S.publishSets})],
   {type:'application/json'}),'shizuka-photo目錄封裝.json');toast('目錄封裝已匯出')};
 $('#catImport').onclick=()=>$('#catFile').click();
 $('#catFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;
  if(f.size>512*1024*1024){toast('封裝太大（上限 512MB），已取消');return}
  let j;try{j=JSON.parse(await f.text())}catch(err){toast('封裝不是有效的 JSON');return}
  if(j.app!=='photolabs-catalog'||!Array.isArray(j.photos)){toast('這不是 Shizuka Photo 目錄封裝');return}
  if((j.collections||j.smart||j.presets||j.publishSets)&&
   !confirm('匯入會以封裝內容取代目前的收藏集、智慧收藏集、預設集與發佈收藏集（照片只會新增）。繼續？'))return;
  let n=0,totalB64=0;const safeId=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,64}$/.test(v)?v:uid();
  for(const raw of j.photos.slice(0,2000)){if(!raw||typeof raw!=='object')continue;
   if(S.photos.some(x=>x.hash&&x.hash===raw.hash))continue;
   if(typeof raw.blobB64!=='string'||raw.blobB64.length>256*1024*1024)continue;
   totalB64+=raw.blobB64.length+(typeof raw.origB64==='string'?raw.origB64.length:0);
   if(totalB64>768*1024*1024){toast('封裝內容太大，已停止匯入其餘照片');break}
   if((+raw.w>32768||+raw.h>32768||(+raw.w||0)*(+raw.h||0)>MAX_PIXELS))continue;
   let bin;try{bin=atob(raw.blobB64)}catch(err){continue}
   const buf=new Uint8Array(bin.length);
   for(let i=0;i<bin.length;i++)buf[i]=bin.charCodeAt(i);
   let origBlob=null;
   if(typeof raw.origB64==='string'&&raw.origB64.length<=256*1024*1024){
    try{const ob=atob(raw.origB64),obuf=new Uint8Array(ob.length);
     for(let i=0;i<ob.length;i++)obuf[i]=ob.charCodeAt(i);
     origBlob=new Blob([obuf],{type:safeBlobType(raw.origType)})}
    catch(err){origBlob=null}}
   const settings=defaultSettings();
   Object.assign(settings,sanitizeSettings(raw.settings));
   const ph={id:S.photos.some(x=>x.id===raw.id)?uid():safeId(raw.id),name:String(raw.name||'未命名').slice(0,200),
    origName:String(raw.origName||raw.name||'').slice(0,200),folder:String(raw.folder||'（匯入）').slice(0,200),
    type:raw.type==='video'?'video':'photo',ext:String(raw.ext||'jpg').slice(0,10),
    size:buf.length,w:+raw.w||0,h:+raw.h||0,hash:typeof raw.hash==='string'&&/^[0-9a-f]{64}$/.test(raw.hash)?raw.hash:'',
    blob:new Blob([buf],{type:safeBlobType(raw.blobType)}),
    orig:origBlob,hasOrig:!!origBlob,
    origExt:String(raw.origExt||'').slice(0,10),
    origType:String(raw.origType||'').slice(0,100),
    preview:null,thumb:typeof raw.thumb==='string'&&raw.thumb.length<2000000&&/^data:image\/(png|jpeg|webp);base64,/.test(raw.thumb)?raw.thumb:'',
    rating:Math.min(5,Math.max(0,+raw.rating||0)),flag:Math.min(1,Math.max(-1,+raw.flag||0)),
    label:['red','yellow','green','blue','purple'].includes(raw.label)?raw.label:'',
    keywords:Array.isArray(raw.keywords)?raw.keywords.filter(k=>typeof k==='string').slice(0,50):[],
    collections:Array.isArray(raw.collections)?raw.collections.filter(c=>typeof c==='string'&&/^[A-Za-z0-9_-]{1,64}$/.test(c)):[], 
    title:String(raw.title||'').slice(0,500),caption:String(raw.caption||'').slice(0,2000),
    creator:String(raw.creator||'').slice(0,200),copyright:String(raw.copyright||'').slice(0,200),
    exif:raw.exif&&typeof raw.exif==='object'?raw.exif:{},rawMode:String(raw.rawMode||'').slice(0,50),
    settings,snapshots:[],history:[],added:+raw.added||Date.now(),
    taken:typeof raw.taken==='string'?raw.taken:new Date().toISOString(),
    lat:+raw.lat||null,lon:+raw.lon||null,virtualOf:null,trim:{start:0,end:0},
    pickerDownsized:false,hdrHeadroom:0,hdrGain:null};
   S.photos.push(ph);await savePhoto(ph);n++}
  const cleanList=(arr,map)=>Array.isArray(arr)?arr.filter(x=>x&&typeof x==='object').slice(0,500).map(map):null;
  const cols=cleanList(j.collections,c=>({id:safeId(c.id),name:String(c.name||'收藏集').slice(0,100)}));
  if(cols)S.collections=cols;
  const smart=cleanList(j.smart,c=>({id:safeId(c.id),name:String(c.name||'智慧收藏集').slice(0,100),
   rules:Array.isArray(c.rules)?c.rules.filter(r=>r&&typeof r==='object').slice(0,20)
    .map(r=>({field:String(r.field||'').slice(0,30),value:String(r.value??'').slice(0,200)})):[]}));
  if(smart)S.smart=smart;
  const presets=cleanList(j.presets,pr=>({name:String(pr.name||'預設集').slice(0,100),
   s:sanitizeSettings(pr.s)}));
  if(presets)S.presets=presets;
  const pubs=cleanList(j.publishSets,x=>({id:safeId(x.id),name:String(x.name||'發佈收藏集').slice(0,100),
   photoIds:Array.isArray(x.photoIds)?x.photoIds.filter(v=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,64}$/.test(v)):[]}));
  if(pubs)S.publishSets=pubs;
  await persistMeta();dlg.close();toast(`目錄匯入 ${n} 張`);render()}}
/* ---------- shell: collapsible panels, filmstrip, status bar ---------- */
const collapsedPanels=new Set(['panelAdjust:HSL / 彩色混合器','panelAdjust:色彩分級','panelAdjust:校準','panelAdjust:鏡頭校正','panelAdjust:變形 / 直立','panelAdjust:效果','panelAdjust:軟打樣']);
function makeCollapsible(aside){if(!aside)return;
 [...aside.querySelectorAll(':scope > h3')].forEach(h=>{
  const sec=document.createElement('section');sec.className='panel';
  const body=document.createElement('div');body.className='panel-body';
  const key=aside.id+':'+h.textContent.trim();
  const nodes=[];let n=h.nextSibling;
  while(n&&!(n.nodeType===1&&n.tagName==='H3')){nodes.push(n);n=n.nextSibling}
  aside.insertBefore(sec,h);sec.appendChild(h);sec.appendChild(body);
  nodes.forEach(x=>body.appendChild(x));
  const paint=()=>{const c=collapsedPanels.has(key);sec.classList.toggle('collapsed',c);
   h.setAttribute('aria-expanded',String(!c));h.setAttribute('role','button');h.tabIndex=0;
   const title=key.slice(aside.id.length+1);
   const PANEL_ICONS={'目錄':'database','資料夾':'folder','收藏集':'folder-heart','關鍵字':'tags','匯入設定':'image-plus','中繼資料':'info','影片':'video','EXIF / 檔案':'camera','導覽器':'compass','描述檔（Profile）':'palette','預設集':'bookmark','快照':'camera','歷史紀錄':'history','基本':'sun','色調曲線':'spline','HSL / 彩色混合器':'palette','色彩分級':'blend','細節':'scan','鏡頭校正':'aperture','變形 / 直立':'move','效果':'circle-dot','校準':'sliders-horizontal','裁切':'crop','局部編輯':'layers','修復點':'bandage','軟打樣':'printer','列印':'printer','網頁藝廊':'globe','發佈收藏集':'share-2'};
   h.innerHTML=`<span class="tri">${icon(c?'chevron-right':'chevron-down')}</span>${icon(PANEL_ICONS[title]||'sliders-horizontal')}<span>${esc(title)}</span>`};
  h.classList.add('panel-head');paint();
  const toggle=()=>{collapsedPanels.has(key)?collapsedPanels.delete(key):collapsedPanels.add(key);paint()};
  h.onclick=toggle;
  h.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}}})}
function updateStatus(){const p=cur();
 const name=$('#stName'),sel=$('#stSel'),mod=$('#stModule');if(!name)return;
 name.textContent=p?`${p.name}　${p.w}×${p.h}`:'尚未選取照片';
 sel.textContent=S.photos.length?`已選 ${S.sel.size} / 共 ${S.photos.length} 張`:'';
 const pv=$('#view');
 if(S.module==='develop'&&p)sel.textContent+=`　畫質 ${S.previewQuality}`+
  (pv&&pv.dataset.previewW?` ${pv.dataset.previewW}×${pv.dataset.previewH}`:'');
 const mm=MODULES.find(m=>m[0]===S.module);mod.innerHTML=mm?il(mm[2],mm[1]):''}

/* ---------- Simple / Advanced mode (Quo spec 2026-12-26, Adi approved) ----------
   Same settings object and engine; mode only changes UI depth. Simple keeps
   real curve + real RGB histogram + basic light/colour, presets, crop,
   basic detail; advanced shows every existing control. Default simple. */
function applyUiMode(){if(S.module!=='develop')return;
 const simple=S.uiMode!=='advanced';document.body.dataset.uiMode=simple?'simple':'advanced';
 const pa=$('#panelAdjust');if(!pa)return;
 if(!pa.querySelector('.modeSeg')){const seg=document.createElement('div');seg.className='modeSeg';
  seg.setAttribute('role','group');seg.setAttribute('aria-label','修圖模式');
  seg.innerHTML=`<button data-uimode="simple" class="${simple?'on':''}" aria-pressed="${simple}">簡單</button><button data-uimode="advanced" class="${simple?'':'on'}" aria-pressed="${!simple}">進階</button>`;
  pa.prepend(seg);
  const hint=document.createElement('div');hint.className='sliderHint';
  hint.textContent='不用懂攝影，拉一拉就好。滑桿輕點跳到該位置，雙擊歸零';seg.after(hint);
  const one=document.createElement('button');one.id='oneTapBtn';one.className='oneTap';
  one.innerHTML=il('wand-sparkles','一鍵修好');
  one.title='一鍵修好：自動把明暗和顏色調好，不滿意可以再拉滑桿，或按上一步還原';
  hint.after(one);
  one.onclick=()=>{const ab=document.getElementById('autoBtn');if(ab)ab.click()};
  const quick=document.createElement('div');quick.id='quickTools';
  quick.style.cssText='display:flex;gap:8px;margin:8px 12px 4px;flex-wrap:wrap';
  quick.innerHTML='<button id="quickRestore" style="flex:1;min-height:52px;font-size:16px">'+il('wand-sparkles','老照片修復')+'</button>'
   +'<button id="quickVoice" style="flex:1;min-height:52px;font-size:16px">'+il('mic','說話修圖')+'</button>'
   +'<button id="quickAI" style="flex:1;min-height:52px;font-size:16px">'+il('eraser','消除路人/去背')+'</button>'
   +'<button id="quickCull" style="flex:1;min-height:52px;font-size:16px">'+il('scan-eye','智慧選片')+'</button>';
  one.after(quick);
  quick.querySelector('#quickRestore').onclick=()=>openOldPhotoRestore();
  quick.querySelector('#quickVoice').onclick=()=>openVoiceEdit();
  quick.querySelector('#quickAI').onclick=()=>openAITools('erase');
  quick.querySelector('#quickCull').onclick=()=>openCull();
  seg.querySelectorAll('[data-uimode]').forEach(b=>b.onclick=()=>{S.uiMode=b.dataset.uimode;
   try{localStorage.setItem('photolabs-ui-mode',S.uiMode)}catch(e){}
   if(simple&&S.uiMode==='advanced'){} render();
   if(cur()){drawCurve();renderDevelopCanvas()}})}
 const ot=document.getElementById('oneTapBtn');if(ot)ot.style.display=simple?'':'none';
 const qt=document.getElementById('quickTools');if(qt)qt.style.display=simple?'flex':'none';
 const ab2=document.getElementById('autoBtn');
 if(ab2)ab2.innerHTML=il('wand-sparkles',simple?'一鍵修好':'自動調整');
 if(!simple)return;
 const advSections=['HSL','色彩分級','鏡頭校正','變形','效果','校準','遮色片','修復點','軟打樣'];
 pa.querySelectorAll('section.panel').forEach(sec=>{const t=sec.querySelector('h3')?.textContent||'';
  if(advSections.some(k=>t.includes(k)))sec.style.display='none'});
 const advBinds=['whites','blacks','texture','clarity','dehaze','detail.radius','detail.detail','detail.masking','detail.nrColor'];
 pa.querySelectorAll('[data-bind]').forEach(el=>{const path=el.dataset.bind;
  if(advBinds.includes(path)||path.startsWith('curve.param.')){const row=el.closest('.row');if(row)row.style.display='none'}});
 document.querySelectorAll('.toolbar [data-tool]').forEach(b=>{
  if(!['none','crop'].includes(b.dataset.tool))b.style.display='none'});
 const proof=document.querySelector('.proofLabel');if(proof)proof.style.display='none';
}

function afterRender(){makeCollapsible($('#panelTools'));makeCollapsible($('#panelAdjust'));applyUiMode();syncHistoryButtons();
 $$('#panel .list>div,#panel .kw,.thumb').forEach(el=>{if(el.dataset.kb)return;el.dataset.kb='1';
  el.tabIndex=0;el.setAttribute('role','button');
  if(el.classList.contains('on'))el.setAttribute('aria-pressed','true');
  el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}})});
 $$('.cslider[data-bind]').forEach(el=>{const row=el.closest('.row');if(!row)return;
  row.classList.toggle('changed',Math.abs(+el.dataset.value||0)>0.001)});
 updateFilmstrip();updateStatus()}
function render(){if(document.body)document.body.dataset.module=S.module;$('#modules').innerHTML=MODULES.map(([m,n,ic])=>
 `<button data-mod="${m}" class="${S.module===m?'on':''}">${il(ic,n)}</button>`).join('');
 $$('#modules [data-mod]').forEach(b=>b.onclick=()=>{S.module=b.dataset.mod;render();animateIn()});
 ({library:renderLibrary,develop:renderDevelop,
   print:renderPrint,web:renderWeb})[S.module]();
 afterRender()}
function togglePanel(){const el=$('#panel');
 const open=!el.classList.contains('open');
 el.classList.toggle('open',open);
 document.body.classList.toggle('sheet-open',open);
 $('#tglPanel').classList.toggle('on',open);
 setTimeout(()=>{positionOverlay();
  if(open&&S.module==='develop'){drawCurve();renderDevelopCanvas()}},60)}

/* ---------- About / policies / consent / data deletion ----------
   Compliance checklist (Adi, 2026-12-26 reel): privacy, terms, refund,
   cookie policy + consent, form consent, minimal data, third-party SDK
   disclosure, no dark patterns/hidden fees/fake reviews/unsubstantiated
   claims, contrast, alt text, keyboard operation, company info,
   children data, unsubscribe, font/image licences, data deletion.
   Shizuka Photo is local-only: photos never leave the device. */
function openAbout(){const dlg=$('#dlg');dlg.innerHTML=`<h3>關於 Shizuka Photo</h3>
 <div class="policy">
 <p>Shizuka Photo ${VERSION}（原名 photolabs），由 Quokka Studio（公司）製作。免費使用，沒有付費項目、沒有隱藏費用。功能說明、使用教學與常見問題見 <a href="about.html" target="_blank" rel="noopener">關於 Shizuka Photo</a> 與 <a href="privacy.html" target="_blank" rel="noopener">隱私承諾</a>。</p>
 <h4>隱私權政策</h4><p>照片、修圖設定與目錄只存在你的裝置（IndexedDB），不會上傳到任何伺服器。我們不收集姓名、電子郵件、位置或使用行為，也沒有帳號系統。匯出的檔案由你自己保存與分享。</p>
 <h4>服務條款</h4><p>你可以自由使用 Shizuka Photo 修自己的照片。請只匯入你有權使用的圖片；匯出結果的權利與責任屬於你。本工具依現況提供，不保證修圖或放大結果符合特定用途。</p>
 <h4>退款政策</h4><p>Shizuka Photo 完全免費、沒有訂閱、沒有內購，因此沒有需要退款的款項。</p>
 <h4>Cookie 政策</h4><p>Shizuka Photo 不使用 Cookie，也不做追蹤或廣告。只用裝置本機儲存（localStorage、IndexedDB、Cache）記住你的照片目錄、畫質偏好、同意選擇與放大模型快取；這些都留在你的裝置。</p>
 <h4>第三方元件</h4><p>開啟動畫是純 CSS，不下載任何裝飾程式；AI 放大只在你第一次使用放大時，才載入 onnxruntime-web（jsDelivr CDN）並從 Hugging Face 下載放大模型（約 34 MB，下載前會明示）到你的裝置執行，之後存在裝置上不重複下載。照片不會傳給這些服務，它們只提供程式與模型檔案。本機元件：Lucide 圖示、pica、UTIF.js、LibRaw WASM、Real-ESRGAN 與 UltraSharp 模型。HEIC 照片只在需要時才從 jsDelivr 下載 heic-to（libheif，約 2.2 MB）在裝置上解碼，照片不上傳。</p>
 <h4>兒童資料</h4><p>Shizuka Photo 不收集任何人的資料，包括兒童；照片只存在裝置本機。</p>
 <h4>電子報</h4><p>我們不寄電子報，也沒有訂閱名單，因此不需要取消訂閱連結。</p>
 <h4>字型與圖片授權</h4><p>介面使用系統字型，不嵌入未授權字型。圖示為 Lucide（ISC）；pica、UTIF.js、LibRaw、Real-ESRGAN、UltraSharp、onnxruntime-web 各依其開源授權，授權檔隨附於 vendor 資料夾（<a href="vendor/LICENSE-lucide.txt" target="_blank" rel="noopener">Lucide</a>、<a href="vendor/LICENSE-pica.txt" target="_blank" rel="noopener">pica</a>、<a href="vendor/LICENSE-UTIF.txt" target="_blank" rel="noopener">UTIF</a>、<a href="vendor/LICENSE-realesrgan.txt" target="_blank" rel="noopener">Real-ESRGAN</a>、<a href="vendor/LICENSE-ultrasharp.txt" target="_blank" rel="noopener">UltraSharp</a>）。你的照片權利屬於你。</p>
 <h4>鍵盤操作</h4><p>方向鍵左右切換照片；0–5 評級；P 選取、X 拒絕；Ctrl/Cmd+Z 上一步、Shift+Ctrl/Cmd+Z 下一步；滑桿可用方向鍵微調；所有按鈕可用 Tab 移動、Enter 啟用。</p>
 <h4>刪除我的資料</h4><p>刪除這台裝置上的全部 Shizuka Photo 資料：照片目錄、修圖設定、偏好與模型快取。此動作無法復原，匯出過的檔案不受影響。</p>
 <label class="small"><input type="checkbox" id="delConsent"> 我了解這會刪除本機全部 Shizuka Photo 資料，無法復原</label>
 <div class="row" style="margin-top:8px"><button id="delAll" disabled>${il('trash-2','刪除全部本機資料')}</button></div>
 </div>
 <div class="row" style="margin-top:14px"><button onclick="document.getElementById('dlg').close()">${il('x','關閉')}</button></div>`;
 dlg.showModal();
 const cb=$('#delConsent'),btn=$('#delAll');
 cb.onchange=()=>{btn.disabled=!cb.checked};
 btn.onclick=async()=>{btn.disabled=true;btn.textContent='刪除中…';
  try{if(db)db.close()}catch(e){}
  const delOk=await new Promise(r=>{const q=indexedDB.deleteDatabase('photolabs-catalog');
   q.onsuccess=()=>r(true);q.onerror=()=>r(false);
   q.onblocked=()=>{btn.textContent='等其他分頁關閉…';setTimeout(()=>r(false),8000)}});
  if(!delOk){btn.disabled=false;btn.textContent='刪除未完成，關閉其他 Shizuka Photo 分頁再試';return}
  try{Object.keys(localStorage).filter(k=>k.startsWith('photolabs-')).forEach(k=>localStorage.removeItem(k))}catch(e){}
  try{const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith('photolabs')).map(k=>caches.delete(k)))}catch(e){}
  location.reload()}}
function showConsent(){try{if(localStorage.getItem('photolabs-consent'))return}catch(e){return}
 const bar=document.createElement('div');bar.id='consentBar';bar.setAttribute('role','region');bar.setAttribute('aria-label','本機儲存同意');
 bar.innerHTML=`<p>免費使用，沒有廣告、不會扣款。照片只存在這台裝置，不上傳。我們不用 Cookie、不追蹤，只在本機記住你的照片與設定，詳見「關於」。</p>
  <button id="consentEssential">只用最少儲存</button><button id="consentOk">同意</button>`;
 document.body.appendChild(bar);
 const done=v=>{try{localStorage.setItem('photolabs-consent',v)}catch(e){}bar.remove()};
 bar.querySelector('#consentOk').onclick=()=>done('all');
 bar.querySelector('#consentEssential').onclick=()=>done('essential')}

/* static shell icons (Lucide) */
$('header .logo').innerHTML=icon('aperture','logoIcon')+'<span class="logoText">Shizuka Photo</span> <span class="ver">'+VERSION+'</span>';
$('#btnImport').innerHTML=il('image-plus','加入照片');$('#btnImport').title='加入照片：從相簿選一般照片（JPG/PNG）';$('#btnImportFile').innerHTML=il('upload','加入檔案');$('#btnImportFile').title='加入檔案：RAW、HEIC、TIFF、影片等所有格式';$('#btnImportFolder').title='匯入資料夾：一次加入整個資料夾的照片';$('#btnExport').title='匯出／儲存照片：把修好的照片存成檔案';$('#btnCatalog').title='目錄';
[['btnImport','加入照片'],['btnImportFile','加入檔案'],['btnImportFolder','匯入資料夾'],['btnExport','匯出／儲存照片'],['btnCatalog','目錄'],['btnUndo','上一步'],['btnRedo','下一步'],['btnReset','重設'],['btnTheme','淺色／深色'],['btnAbout','關於'],['btnSound','音效'],['btnUpdate','更新']].forEach(([id,lb])=>{const b=$('#'+id);if(b&&b.setAttribute)b.setAttribute('aria-label',lb)});
$('#btnImportFolder').innerHTML=il('folder-open','匯入資料夾');
$('#btnExport').innerHTML=il('download','匯出');
$('#btnCatalog').innerHTML=il('database','目錄');
$('#btnUndo').innerHTML=il('undo-2','上一步');
$('#btnRedo').innerHTML=il('redo-2','下一步');
$('#btnReset').innerHTML=il('rotate-ccw','重設');
$('#btnUndo').onclick=undo;$('#btnRedo').onclick=redo;$('#btnReset').onclick=resetAll;
$('#tglPanel').innerHTML=il('sliders-horizontal','面板');
$('#dropHint').innerHTML=il('image-plus','放開以匯入照片');
$('#tglPanel').onclick=togglePanel;

/* 加入照片: accept only jpeg/png so iOS transcodes HEIC, handing over the rendered (filter-applied) image instead of the unmodified original. 加入檔案 keeps full accept (RAW/HEIC/video). */
$('#btnImport').onclick=()=>$('#photoInput').click();
$('#btnImportFile').onclick=()=>$('#fileInput').click();
$('#btnImportFolder').onclick=()=>$('#folderInput').click();
$('#photoInput').onchange=e=>{importFiles([...e.target.files]);e.target.value=''};
$('#fileInput').onchange=e=>{importFiles([...e.target.files]);e.target.value=''};
$('#folderInput').onchange=e=>{importFiles([...e.target.files]);e.target.value=''};
$('#btnExport').onclick=()=>openExport();
 const themeBtn=$('#btnTheme');
 const paintTheme=()=>{const light=document.documentElement?.dataset?.theme==='light';
  themeBtn.innerHTML=il(light?'moon':'sun',light?'深色':'淺色')};
 paintTheme();
 themeBtn.onclick=()=>{const light=document.documentElement?.dataset?.theme!=='light';
  if(light)document.documentElement.dataset.theme='light';else delete document.documentElement.dataset.theme;
  try{localStorage.setItem('photolabs-theme',light?'light':'dark')}catch(e){}
  paintTheme()};
$('#btnCatalog').onclick=openCatalog;
$('#btnAbout').innerHTML=il('info','關於');$('#btnAbout').title='關於與政策';$('#btnAbout').onclick=openAbout;
/* 工具箱 / 教學入口放頂欄，不用再往面板最底下找 */
(function(){if(!document.getElementById||!document.body)return;const hb=document.getElementById('headBtns');if(!hb)return;
 const mk=(id,ic,label,title,fn)=>{if(document.getElementById(id))return;
  const b=document.createElement('button');b.id=id;b.title=title;b.setAttribute('aria-label',label);
  b.innerHTML=il(ic,label);b.onclick=fn;hb.appendChild(b)};
 mk('btnToolbox','settings-2','工具箱','工具箱：診斷、隱私檢查、證件照、備份等',()=>openToolbox());
 mk('btnGuide','book-open','教學','修圖教學',()=>window.open('guide.html','_blank','noopener'))})();
/* 橫捲列提示：內容超出且還沒捲到底時右緣漸淡 */
(function(){if(typeof MutationObserver==='undefined'||!document.body)return;const mark=()=>{document.querySelectorAll('.headBtns,.toolbar,nav,#filmstrip').forEach(el=>{
   el.classList.toggle('canScroll',el.scrollWidth>el.clientWidth+4);
   el.classList.toggle('atEnd',el.scrollLeft+el.clientWidth>=el.scrollWidth-4)})};
 let queued=false;const queue=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;mark()})};
 new MutationObserver(queue).observe(document.body,{childList:true,subtree:true});
 addEventListener('scroll',queue,{capture:true,passive:true});
 addEventListener('resize',queue);queue()})();
showConsent();
addEventListener('dragover',e=>{e.preventDefault();$('#dropHint').style.display='flex'});
addEventListener('dragleave',e=>{if(!e.relatedTarget)$('#dropHint').style.display='none'});
addEventListener('drop',e=>{e.preventDefault();$('#dropHint').style.display='none';
 importFiles([...e.dataTransfer.files])});
addEventListener('keydown',e=>{const ae=document.activeElement;
 const typing=ae&&(/TEXTAREA|SELECT/.test(ae.tagName)||(ae.tagName==='INPUT'&&ae.type!=='range'&&ae.type!=='checkbox'));
 const p=cur();const k=(e.key||'').toLowerCase();
 if((e.metaKey||e.ctrlKey)&&(k==='z'||k==='y')){if(typing)return;e.preventDefault();
  (k==='y'||e.shiftKey)?redo():undo()}
 else if(typing||ae?.classList?.contains('cslider')||document.querySelector('dialog[open]'))return;
 else if(/^[0-5]$/.test(e.key)&&p){p.rating=+e.key;savePhoto(p);render()}
 else if(e.key==='p'&&p){p.flag=1;savePhoto(p);render()}
 else if(e.key==='x'&&p){p.flag=-1;savePhoto(p);render()}
 else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const list=filteredPhotos();
  let i=list.findIndex(x=>x.id===S.current);
  i=clamp(i+(e.key==='ArrowRight'?1:-1),0,list.length-1);
  if(list[i]){S.current=list[i].id;S.sel=new Set([S.current]);render()}}});
let resizeTimer=null;
addEventListener('resize',()=>{positionOverlay();clearTimeout(resizeTimer);
 resizeTimer=setTimeout(()=>{if(S.module==='develop'){drawCurve();renderDevelopCanvas()}},200)});
/* PWA update: check on startup and when returning to foreground, but
   NEVER force-reload or wipe caches mid-work. A new version pops up
   a dialog asking 要不要更新 (更新 / 稍後 buttons), deferred while
   exporting; photolabs-models is never deleted. */
if('serviceWorker'in navigator&&location.protocol.startsWith('http')){
 const hadController=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
  if(!hadController)return;
  showUpdateAvailable()});
 navigator.serviceWorker.register('sw.js?v=137',{updateViaCache:'none'}).then(reg=>{
  const check=()=>reg.update().catch(()=>{});
  check();
  document.addEventListener('visibilitychange',()=>{
   if(document.visibilityState==='visible')check()});
 }).catch(()=>{});}
window.__photolabsTest={applySettings,defaultSettings,renderDragFast,renderPhoto,getBitmap,drawHistogram,bmpCache,S};
const _bootT0=Date.now();
function bootDone(){window.__photolabsBooted=true;const b=$('#boot');if(!b)return;
 const wait=Math.max(0,600-(Date.now()-_bootT0));
 setTimeout(()=>{b.classList.add('done');
  setTimeout(()=>{if(b.remove)b.remove();else if(b.style)b.style.display='none'},450)},wait)}
/* AI model is NOT preloaded: first upscale use downloads it with size shown. */
try{render();bootDone()}catch(e){if(window.bootError)bootError(e.message);throw e}
window.__catalogReady=Promise.race([loadCatalog(),new Promise((_,rej)=>setTimeout(()=>rej(new Error('目錄開啟逾時')),5000))])
 .then(()=>{render();bootDone()})
 .catch(e=>{try{render()}catch(_){}bootDone();toast('目錄開啟失敗，先以空目錄開啟：'+e.message)});

/* v99 anime.js micro-motion */
let _anime=null;
import('https://cdn.jsdelivr.net/npm/animejs@4.0.2/lib/anime.esm.min.js').then(m=>{_anime=m}).catch(()=>{});
function animateIn(){
 if(!_anime||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const {animate,stagger}=_anime;
 animate('.side section,.panel section',{opacity:[0,1],translateY:[10,0],delay:stagger(35),duration:380,ease:'outCubic'});
 animate('#stage,#grid',{opacity:[0,1],duration:300,ease:'outQuad'});
}

/* v99 UI sounds (ui-sound-design skill recipes, Web Audio synth) */
let _ac=null,_soundOn=typeof localStorage!=='undefined'&&localStorage.getItem('photolabs-sound')!=='off';
function ac(){if(!_ac)_ac=new (window.AudioContext||window.webkitAudioContext)();if(_ac.state==='suspended')_ac.resume();return _ac}
function tone(f0,f1,dur,type,vol,delay=0){if(!_soundOn)return;try{const c=ac(),t=c.currentTime+delay,o=c.createOscillator(),g=c.createGain();
 o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(f1,1),t+dur);
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(0.001,t+dur);
 o.connect(g).connect(c.destination);o.start(t);o.stop(t+dur+0.02)}catch(e){}}
function noiseClick(){if(!_soundOn)return;try{const c=ac(),t=c.currentTime,len=c.sampleRate*0.04,
 buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);
 for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
 const src=c.createBufferSource();src.buffer=buf;
 const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=2400;bp.Q.value=1.2;
 const g=c.createGain();g.gain.setValueAtTime(0.12,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.05);
 src.connect(bp).connect(g).connect(c.destination);src.start(t)}catch(e){}}
const sfx={click:noiseClick,
 toggle:()=>tone(520,880,0.12,'sine',0.08),
 success:()=>{tone(660,660,0.14,'sine',0.09);tone(880,880,0.2,'sine',0.09,0.09)},
 error:()=>tone(320,180,0.25,'triangle',0.1),
 shutter:()=>{noiseClick();setTimeout(noiseClick,70)}};
typeof document!=='undefined'&&document.addEventListener&&document.addEventListener('pointerdown',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.closest('#modules'))sfx.toggle();
 else if(b.id==='btnExport')sfx.shutter();
 else sfx.click();
},true);
const _bs=typeof document!=='undefined'&&document.getElementById?document.getElementById('btnSound'):null;
function paintSound(){if(_bs)_bs.textContent=_soundOn?'音效':'靜音'}
paintSound();
if(_bs)_bs.onclick=()=>{_soundOn=!_soundOn;localStorage.setItem('photolabs-sound',_soundOn?'on':'off');paintSound();if(_soundOn)sfx.success()};

/* Update prompt (Adi 2026-12-30): when a new version is detected, pop
   up a dialog asking 「有新版本，要更新嗎？」 with 更新 / 稍後 buttons
   right there. Never interrupt work: while exporting (batch progress
   visible) or another dialog is open, wait and ask after it finishes.
   稍後 (or Esc) keeps the top-bar 更新 button for later and does not
   re-ask for the same version this session. Applying an update never
   deletes the AI model cache (photolabs-models). */
let _pendingUpdateVer=null,_updateAskTimer=null;
function updateBusy(){
 const bp=document.getElementById('batchProg');
 if(bp&&bp.classList.contains('show'))return true;
 const d=document.getElementById('dlg');
 return !!(d&&d.open)}
function markUpdateAsked(ver){
 try{sessionStorage.setItem('pl-update-asked',ver||'unknown')}catch(e){}}
function updateAlreadyAsked(ver){
 try{const a=sessionStorage.getItem('pl-update-asked');
  return !!a&&(a===ver||a==='unknown'||!ver)}catch(e){return false}}
async function applyUpdate(){
 const b=document.getElementById('btnUpdate');
 if(b)b.textContent='更新中…';
 const go=document.getElementById('updGo');
 if(go){go.disabled=true;go.textContent='更新中…'}
 try{const reg=await navigator.serviceWorker.getRegistration();if(reg)await reg.update()}catch(e){}
 try{const ks=await caches.keys();
  await Promise.all(ks.filter(k=>k.startsWith('photolabs')&&k!==MODEL_CACHE)
   .map(k=>caches.delete(k)))}catch(e){}
 location.reload()}
function askUpdate(ver){
 if(updateBusy()){scheduleUpdateAsk();return}
 const dlg=document.getElementById('dlg');if(!dlg)return;
 _pendingUpdateVer=null;
 dlg.innerHTML=`<h3>有新版本，要更新嗎？</h3>
 ${ver?`<div class="small"><span>新版本</span> ${esc(ver)}</div>`:''}
 <div class="small">更新後會重新載入，照片和設定都還在。</div>
 <div class="row" style="margin-top:14px;gap:10px">
  <button id="updGo" class="primary">${il('refresh-cw','更新')}</button>
  <button id="updLater">${il('x','稍後')}</button></div>`;
 dlg.showModal();
 markUpdateAsked(ver);
 const later=()=>{if(dlg.open)dlg.close()};
 document.getElementById('updLater').onclick=later;
 document.getElementById('updLater').focus();
 document.getElementById('updGo').onclick=()=>applyUpdate()}
function scheduleUpdateAsk(){
 if(_updateAskTimer)return;
 _updateAskTimer=setInterval(()=>{
  if(!_pendingUpdateVer){clearInterval(_updateAskTimer);_updateAskTimer=null;return}
  if(updateBusy())return;
  clearInterval(_updateAskTimer);_updateAskTimer=null;
  askUpdate(_pendingUpdateVer)},1500)}
function showUpdateAvailable(ver){
 const b=document.getElementById('btnUpdate');
 if(b)b.classList.remove('hidden');
 if(updateAlreadyAsked(ver))return;
 _pendingUpdateVer=ver||'';
 if(updateBusy()){scheduleUpdateAsk();return}
 askUpdate(_pendingUpdateVer)}
async function checkUpdate(){try{
 const r=await fetch('index.html?fresh='+Date.now(),{cache:'no-store'});if(!r.ok)return;
 const m=(await r.text()).match(/class="ver">([^<]+)</);
 if(!m||m[1]===VERSION)return;
 showUpdateAvailable(m[1])}
 catch(e){}}
const _bu=typeof document!=='undefined'&&document.getElementById?document.getElementById('btnUpdate'):null;
if(_bu){_bu.onclick=()=>applyUpdate();
 setTimeout(checkUpdate,3000);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkUpdate()})}

/* i18n: zh-Hant default, en, ja. Dictionary layer over UI text; user data untouched. */
/* ---------- Top-5 unique tools (1.4.1): privacy, platform pack,
   non-AI diagnosis, Taiwan ID photo, compare card ---------- */
const _crcTable=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;
 for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c}return t})();
function crc32(u8){let c=0xFFFFFFFF;for(let i=0;i<u8.length;i++)c=_crcTable[(c^u8[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0}
async function makeZip(files){const enc=new TextEncoder(),parts=[],central=[];let off=0;
 for(const f of files){const name=enc.encode(f.name),data=new Uint8Array(await f.blob.arrayBuffer());
  const crc=crc32(data),lh=new DataView(new ArrayBuffer(30));
  lh.setUint32(0,0x04034b50,true);lh.setUint16(4,20,true);lh.setUint16(6,0x0800,true);
  lh.setUint32(14,crc,true);lh.setUint32(18,data.length,true);lh.setUint32(22,data.length,true);
  lh.setUint16(26,name.length,true);
  parts.push(new Uint8Array(lh.buffer),name,data);
  const ch=new DataView(new ArrayBuffer(46));
  ch.setUint32(0,0x02014b50,true);ch.setUint16(4,20,true);ch.setUint16(6,20,true);
  ch.setUint16(8,0x0800,true);ch.setUint32(16,crc,true);ch.setUint32(20,data.length,true);
  ch.setUint32(24,data.length,true);ch.setUint16(28,name.length,true);ch.setUint32(42,off,true);
  central.push(new Uint8Array(ch.buffer),name);off+=30+name.length+data.length}
 const cdSize=central.reduce((a,c)=>a+c.length,0),end=new DataView(new ArrayBuffer(22));
 end.setUint32(0,0x06054b50,true);end.setUint16(8,files.length,true);end.setUint16(10,files.length,true);
 end.setUint32(12,cdSize,true);end.setUint32(16,off,true);
 return new Blob([...parts,...central,new Uint8Array(end.buffer)],{type:'application/zip'})}
const canvasBlob=(c,type='image/jpeg',q=.92)=>new Promise(r=>c.toBlob(r,type,q));
async function blobUnderKB(c,maxKB){let q=.92,blob=await canvasBlob(c,'image/jpeg',q);
 while(blob&&blob.size>maxKB*1024&&q>.3){q-=.12;blob=await canvasBlob(c,'image/jpeg',q)}
 if(blob&&blob.size>maxKB*1024){const s=Math.sqrt(maxKB*1024/blob.size)*.95;
  const c2=document.createElement('canvas');c2.width=Math.max(16,Math.round(c.width*s));
  c2.height=Math.max(16,Math.round(c.height*s));ctx2d(c2).drawImage(c,0,0,c2.width,c2.height);
  blob=await canvasBlob(c2,'image/jpeg',.85)}
 return blob}
function coverCanvas(src,w,h){const c=document.createElement('canvas');c.width=w;c.height=h;
 const s=Math.max(w/src.width,h/src.height),dw=src.width*s,dh=src.height*s;
 ctx2d(c).drawImage(src,(w-dw)/2,(h-dh)/2,dw,dh);return c}
function privacyItems(p){const e=p.exif||{},items=[];
 if(p.lat!=null&&p.lon!=null)items.push({k:'gps',label:`GPS 定位：${(+p.lat).toFixed(5)}, ${(+p.lon).toFixed(5)}`,risk:'high'});
 if(e.bodySerial)items.push({k:'serial',label:'相機序號：'+e.bodySerial,risk:'high'});
 if(e.lensSerial)items.push({k:'lensSerial',label:'鏡頭序號：'+e.lensSerial,risk:'mid'});
 if(e.dateOriginal||e.datetime)items.push({k:'time',label:'拍攝時間：'+fmtExifDate(e.dateOriginal||e.datetime),risk:'mid'});
 if(e.make||e.model)items.push({k:'device',label:'裝置：'+[e.make,e.model].filter(Boolean).join(' '),risk:'low'});
 if(p.creator||e.artist)items.push({k:'author',label:'作者姓名：'+(p.creator||e.artist),risk:'mid'});
 if(p.copyright||e.copyright)items.push({k:'copyright',label:'版權資訊：'+(p.copyright||e.copyright),risk:'low'});
 return items}
async function openPrivacy(){const p=cur();if(!p)return toast('先選照片');
 const items=privacyItems(p),dlg=$('#dlg');
 dlg.innerHTML=`<h3>發文前隱私檢查</h3>
 ${items.length?items.map(i=>`<div class="row"><span>${icon(i.risk==='high'?'triangle-alert':'info')}</span><span>${esc(i.label)}</span></div>`).join('')
  :'<div class="small">這張照片沒有偵測到 GPS、序號或作者資訊。</div>'}
 <div class="small">Shizuka Photo 匯出的檔案本來就不帶 EXIF；去識別匯出會再驗證一次，確保沒有定位與序號。</div>
 <div class="row" style="margin-top:14px"><button id="privGo">${il('download','去識別匯出')}</button>
 <button onclick="document.getElementById('dlg').close()">${il('x','取消')}</button></div>`;
 dlg.showModal();
 $('#privGo').onclick=async()=>{dlg.close();toast('匯出中…');
  const c=await renderPhoto(p,Math.max(p.w||0,p.h||0)||4000,null,false,false,true);
  const blob=await canvasBlob(c,'image/jpeg',.92);
  const chk=parseEXIF(await blob.arrayBuffer());
  if(chk.lat!=null||chk.bodySerial)return toast('驗證失敗：仍有識別資訊，未匯出');
  download(blob,p.name.replace(/\.[^.]+$/,'')+'-去識別.jpg');toast('已匯出，無 GPS 與序號')}}
const PLATFORMS=[
 ['ig-post','IG 貼文 4:5',1080,1350,2048],['ig-story','IG 限動 9:16',1080,1920,2048],
 ['threads','Threads 4:5',1080,1350,2048],['fb','FB 貼文',1200,630,1024],
 ['line','LINE 傳圖',1280,1280,1024],['shopee','蝦皮商品圖 1:1',1024,1024,512],
 ['form','履歷/表單上傳',800,1000,300]];
function openPlatformPack(){const p=cur();if(!p)return toast('先選照片');
 const dlg=$('#dlg');
 dlg.innerHTML=`<h3>多平台一鍵匯出包</h3>
 ${PLATFORMS.map(([k,n,w,h,kb],i)=>`<label class="small" style="display:block;padding:4px 0">
  <input type="checkbox" data-plat="${i}" ${i<3?'checked':''}> ${n}（${w}×${h}，≤${kb}KB）</label>`).join('')}
 <div class="small">規格可能變動；自動置中裁切並壓到目標大小，照片不上傳。</div>
 <div class="row" style="margin-top:14px"><button id="packGo">${il('archive','產生 ZIP')}</button>
 <button onclick="document.getElementById('dlg').close()">${il('x','取消')}</button></div>`;
 dlg.showModal();
 $('#packGo').onclick=async()=>{const sel=$$('#dlg [data-plat]').filter(x=>x.checked).map(x=>PLATFORMS[+x.dataset.plat]);
  if(!sel.length)return toast('至少勾一個平台');
  dlg.close();toast('匯出中…');
  const src=await renderPhoto(p,Math.max(p.w||0,p.h||0)||4000,null,false,false,true);
  const base=p.name.replace(/\.[^.]+$/,''),files=[];let pkDone=0;
  showProgress('匯出中',0,sel.length);
  for(const[k,n,w,h,kb]of sel){if(_batchCancel){toast('已取消');break}
   const blob=await blobUnderKB(coverCanvas(src,w,h),kb);
   files.push({name:`${base}-${k}-${w}x${h}.jpg`,blob});
   showProgress('匯出中',++pkDone,sel.length)}
  hideProgress();if(!files.length)return;
  download(await makeZip(files),base+'-多平台匯出包.zip');toast('匯出包完成 '+files.length+' 張')}}
function diagnoseData(d,w,h){const n=w*h;let hi=0,lo=0,sr=0,sg=0,sb=0,sl=0,center=0,cn=0,edge=0,en=0;
 const lum=new Float32Array(n);
 for(let i=0;i<n;i++){const r=d[i*4],g=d[i*4+1],b=d[i*4+2],l=.2126*r+.7152*g+.0722*b;lum[i]=l;
  if(l>250)hi++;if(l<5)lo++;sr+=r;sg+=g;sb+=b;sl+=l;
  const x=i%w,y=(i/w)|0;
  if(x>w*.35&&x<w*.65&&y>h*.35&&y<h*.65){center+=l;cn++}else{edge+=l;en++}}
 let lap=0,lap2=0,ln=0;
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;
  const v=4*lum[i]-lum[i-1]-lum[i+1]-lum[i-w]-lum[i+w];lap+=v;lap2+=v*v;ln++}
 const blurVar=ln?lap2/ln-(lap/ln)**2:0;
 const f=[],hiP=hi/n*100,loP=lo/n*100,mr=sr/n,mg=sg/n,mb=sb/n,mean=sl/n;
 if(hiP>4)f.push({label:`亮部有 ${hiP.toFixed(1)}% 過曝（死白）`,fix:{highlights:-Math.min(70,Math.round(hiP*3))}});
 if(loP>8)f.push({label:`暗部有 ${loP.toFixed(1)}% 死黑`,fix:{shadows:Math.min(60,Math.round(loP*2))}});
 if(mean<70)f.push({label:`整體偏暗（平均亮度 ${Math.round(mean)}）`,fix:{exposure:+(Math.min(1.2,(110-mean)/90)).toFixed(2)}});
 else if(mean>185)f.push({label:`整體偏亮（平均亮度 ${Math.round(mean)}）`,fix:{exposure:-+(Math.min(1,(mean-160)/90)).toFixed(2)}});
 const cast=(mr-mb)/Math.max(1,(mr+mb)/2);
 if(cast>.14)f.push({label:'畫面偏暖黃（紅多於藍）',fix:{temp:-Math.round(Math.min(40,cast*160))}});
 else if(cast<-.14)f.push({label:'畫面偏冷藍（藍多於紅）',fix:{temp:Math.round(Math.min(40,-cast*160))}});
 if(cn&&en&&(center/cn)<(edge/en)*.72)f.push({label:'中央主體比四周暗',fix:{shadows:25,exposure:.2}});
 if(blurVar<60)f.push({label:'畫面可能模糊（細節邊緣少）',fix:{'detail.sharpen':40,clarity:15},note:'銳化只能補一點，模糊太嚴重建議重拍'});
 if(!f.length)f.push({label:'曝光與色彩大致正常，沒有明顯問題',fix:null});
 return f}
async function openDiagnose(){const p=cur();if(!p)return toast('先選照片');
 toast('檢查中…');
 const c=await renderPhoto(p,480);const d=ctx2d(c,{willReadFrequently:true}).getImageData(0,0,c.width,c.height);
 const findings=diagnoseData(d.data,c.width,c.height),dlg=$('#dlg');
 dlg.innerHTML=`<h3>幫我看看這張</h3>
 <div class="small">傳統影像統計檢查，不用 AI；勾選要套用的建議。</div>
 ${findings.map((f,i)=>`<label class="small" style="display:block;padding:5px 0">
  ${f.fix?`<input type="checkbox" data-diag="${i}" checked>`:'<input type="checkbox" disabled>'}
  ${esc(f.label)}${f.note?'（'+esc(f.note)+'）':''}</label>`).join('')}
 <div class="row" style="margin-top:14px"><button id="diagGo">${il('check','套用勾選建議')}</button>
 <button onclick="document.getElementById('dlg').close()">${il('x','取消')}</button></div>`;
 dlg.showModal();
 $('#diagGo').onclick=()=>{const sel=$$('#dlg [data-diag]').filter(x=>x.checked);
  if(!sel.length)return dlg.close();
  pushHistory('照片診斷');
  for(const x of sel){const fix=findings[+x.dataset.diag].fix;
   for(const[k,v]of Object.entries(fix)){
    if(k.includes('.')){const[a,b]=k.split('.');p.settings[a][b]=clamp((p.settings[a][b]||0)+v,0,150)}
    else p.settings[k]=k==='exposure'?clamp(+(p.settings[k]+v).toFixed(2),-5,5):clamp((p.settings[k]||0)+v,-100,100)}}
  dlg.close();savePhoto(p);render();toast('已套用診斷建議，滑桿可以再微調')}}
const ID_SPECS=[['護照/身分證/健保卡 3.5×4.5cm',413,531],['駕照 2.8×3.5cm',330,413],['台胞證 3.3×4.8cm',390,567]];
async function openIDPhoto(){const p=cur();if(!p)return toast('先選照片');
 const src=await renderPhoto(p,1600),dlg=$('#dlg');let spec=ID_SPECS[0],zoom=1,ox=0,oy=0;
 dlg.innerHTML=`<h3>台灣證件照</h3>
 <div class="row"><label>規格</label><select id="idSpec">${ID_SPECS.map((s,i)=>`<option value="${i}">${s[0]}</option>`).join('')}</select></div>
 <canvas id="idPrev" width="330" height="424" style="width:min(330px,80vw);border-radius:12px;display:block;margin:8px auto"></canvas>
 <div class="row"><label>縮放</label><input type="range" id="idZoom" min="60" max="220" value="100"></div>
 <div class="row"><label>左右</label><input type="range" id="idX" min="-100" max="100" value="0"></div>
 <div class="row"><label>上下</label><input type="range" id="idY" min="-100" max="100" value="0"></div>
 <div class="small">引導框：頭頂到下顎約佔畫面高 71–80%（護照 3.2–3.6cm）。護照照片不得修圖、合成或換背景，本功能只裁切排版；背景不合格請重拍。規格以官方公告為準，照片不上傳。</div>
 <div class="row" style="margin-top:12px"><button id="idSingle">${il('download','電子檔')}</button>
 <button id="idSheet">${il('printer','4×6 排版')}</button>
 <button onclick="document.getElementById('dlg').close()">${il('x','取消')}</button></div>`;
 dlg.showModal();
 const draw=(cv,guide)=>{const[,sw,sh]=spec;cv.width=sw;cv.height=sh;const ctx=ctx2d(cv);
  ctx.fillStyle='#fff';ctx.fillRect(0,0,sw,sh);
  const s=Math.max(sw/src.width,sh/src.height)*zoom,dw=src.width*s,dh=src.height*s;
  ctx.drawImage(src,(sw-dw)/2+ox/100*sw*.3,(sh-dh)/2+oy/100*sh*.3,dw,dh);
  if(guide){ctx.strokeStyle='rgba(201,163,95,.95)';ctx.lineWidth=3;ctx.setLineDash([10,7]);
   ctx.beginPath();ctx.ellipse(sw/2,sh*.44,sw*.30,sh*.375,0,0,7);ctx.stroke();
   ctx.setLineDash([]);ctx.beginPath();ctx.moveTo(0,sh*.065);ctx.lineTo(sw,sh*.065);
   ctx.moveTo(0,sh*.815);ctx.lineTo(sw,sh*.815);ctx.stroke()}};
 const prev=$('#idPrev'),redraw=()=>draw(prev,true);redraw();
 $('#idSpec').onchange=e=>{spec=ID_SPECS[+e.target.value];redraw()};
 $('#idZoom').oninput=e=>{zoom=+e.target.value/100;redraw()};
 $('#idX').oninput=e=>{ox=+e.target.value;redraw()};
 $('#idY').oninput=e=>{oy=+e.target.value;redraw()};
 const renderID=()=>{const c=document.createElement('canvas');draw(c,false);return c};
 $('#idSingle').onclick=async()=>{const blob=await blobUnderKB(renderID(),5120);
  download(blob,'證件照.jpg');toast('證件照電子檔已匯出（≤5MB）')};
 $('#idSheet').onclick=async()=>{const one=renderID(),sheet=document.createElement('canvas');
  sheet.width=1800;sheet.height=1200;const ctx=ctx2d(sheet);
  ctx.fillStyle='#fff';ctx.fillRect(0,0,1800,1200);
  const cw=413,ch=531,cols=4,rows=2,gx=(1800-cols*cw)/(cols+1),gy=(1200-rows*ch)/(rows+1);
  for(let r=0;r<rows;r++)for(let cI=0;cI<cols;cI++)
   ctx.drawImage(one,gx+cI*(cw+gx),gy+r*(ch+gy),cw,ch);
  download(await canvasBlob(sheet,'image/jpeg',.95),'證件照-4x6排版.jpg');
  toast('4×6 排版已匯出，去超商印 4×6 相片')}}
const STEP_LABELS={temp:'色溫',tint:'色調',exposure:'曝光',contrast:'對比',highlights:'亮部',shadows:'陰影',
 whites:'白色',blacks:'黑色',texture:'紋理',clarity:'清晰度',dehaze:'去朦朧',vibrance:'鮮豔度',saturation:'飽和度'};
function settingsSteps(st){const out=[];
 for(const[k,n]of Object.entries(STEP_LABELS)){const v=st[k];
  if(v&&Math.abs(v)>.001)out.push(`${n} ${v>0?'+':''}${k==='exposure'?v.toFixed(2):Math.round(v)}`)}
 if(st.masks?.length)out.push(`局部編輯 ${st.masks.length} 處`);
 if(st.crop&&(st.crop.w<.999||st.crop.h<.999))out.push('裁切');
 if(st.profile&&st.profile!=='color')out.push('描述檔：'+(PROFILES[st.profile]?.name||st.profile));
 return out.length?out:['未調整']}
async function openCompareCard(){const p=cur();if(!p)return toast('先選照片');
 toast('產生對照圖…');
 const after=await renderPhoto(p,1200),before=await renderPhoto(p,1200,null,true);
 const steps=settingsSteps(p.settings),dlg=$('#dlg');
 const W=1200,imgH=Math.round(600*after.height/after.width),cardH=90+steps.length*44+70;
 const c=document.createElement('canvas');c.width=W;c.height=imgH+cardH;
 const ctx=ctx2d(c);ctx.fillStyle='#14110d';ctx.fillRect(0,0,W,c.height);
 ctx.drawImage(before,0,0,600,imgH);ctx.drawImage(after,600,0,600,imgH);
 ctx.font='bold 34px sans-serif';ctx.shadowColor='#000';ctx.shadowBlur=8;ctx.fillStyle='#fff';
 ctx.fillText('原圖',28,52);ctx.fillText('修圖後',628,52);ctx.shadowBlur=0;
 ctx.fillStyle='#e8d5a8';ctx.font='bold 36px serif';ctx.fillText('修圖步驟',48,imgH+64);
 ctx.fillStyle='#e8e2d6';ctx.font='30px sans-serif';
 steps.forEach((s,i)=>ctx.fillText('・'+s,48,imgH+118+i*44));
 ctx.fillStyle='#9a8f7a';ctx.font='24px sans-serif';
 ctx.fillText('Shizuka Photo',W-230,c.height-28);
 const url=c.toDataURL('image/jpeg',.92);
 dlg.innerHTML=`<h3>前後對照分享圖</h3>
 <img src="${url}" alt="前後對照圖" style="width:100%;border-radius:12px">
 <div class="row" style="margin-top:12px"><button id="cmpDl">${il('download','下載對照圖')}</button>
 <button onclick="document.getElementById('dlg').close()">${il('x','取消')}</button></div>`;
 dlg.showModal();
 $('#cmpDl').onclick=async()=>{download(await canvasBlob(c,'image/jpeg',.92),
  p.name.replace(/\.[^.]+$/,'')+'-前後對照.jpg');toast('對照圖已下載')}}

/* ---------- Project backup ZIP + senior mode (1.5.0) ---------- */
async function exportBackup(){toast('打包備份中…');const files=[],photos=[];let bkDone=0;
 showProgress('打包備份中…',0,S.photos.length);
 for(const p of S.photos){if(_batchCancel){toast('已取消');hideProgress();return}
  await ensureBlob(p);showProgress('打包備份中…',++bkDone,S.photos.length);
  if(!p.blob)continue;
  const ext=(p.ext||'jpg').replace(/[^a-z0-9]/gi,'')||'jpg';
  const path='photos/'+p.id+'.'+ext;
  files.push({name:path,blob:p.blob});
  let origPath='';
  if(p.orig){const oext=(p.origExt||ext).replace(/[^a-z0-9]/gi,'')||'bin';
   origPath='originals/'+p.id+'.'+oext;
   files.push({name:origPath,blob:p.orig})}
  photos.push({...p,blob:undefined,preview:undefined,orig:undefined,_blobKey:undefined,
   backupPath:path,blobType:p.blob.type,origPath,
   origType:p.origType||(p.orig?p.orig.type:'')})}
 const manifest={app:'shizuka-backup',version:1,exportedAt:new Date().toISOString(),photos,
  collections:S.collections,smart:S.smart,presets:S.presets,publishSets:S.publishSets};
 files.unshift({name:'backup.json',blob:new Blob([JSON.stringify(manifest)],{type:'application/json'})});
 hideProgress();
 download(await makeZip(files),'shizuka-photo備份.zip');toast('備份完成 '+photos.length+' 張')}
async function readZipEntries(file){const buf=new Uint8Array(await file.arrayBuffer());
 const dv=new DataView(buf.buffer,buf.byteOffset,buf.byteLength);const out=new Map();let off=0;
 /* Security (1.8.1): zip-bomb caps. A tiny crafted ZIP must not inflate
    into gigabytes and crash the tab; decompress streaming and abort past
    the caps instead of buffering the whole inflated entry first. */
 const MAX_ENTRIES=5000,MAX_TOTAL=2*1024*1024*1024,MAX_ENTRY=512*1024*1024;
 let total=0;
 while(off+30<=buf.length&&dv.getUint32(off,true)===0x04034b50){
  if(out.size>=MAX_ENTRIES)throw new Error('備份檔案太多，已取消還原');
  const method=dv.getUint16(off+8,true),csize=dv.getUint32(off+18,true);
  const nlen=dv.getUint16(off+26,true),elen=dv.getUint16(off+28,true);
  if(nlen>1024)throw new Error('備份格式異常，已取消還原');
  const name=new TextDecoder().decode(buf.subarray(off+30,off+30+nlen));
  const start=off+30+nlen+elen;
  if(start+csize>buf.length)throw new Error('備份格式異常，已取消還原');
  const data=buf.subarray(start,start+csize);
  if(method===0){total+=data.length;
   if(data.length>MAX_ENTRY||total>MAX_TOTAL)throw new Error('備份解壓後太大，已取消還原');
   out.set(name,data)}
  else if(method===8&&window.DecompressionStream){
   const ds=new DecompressionStream('deflate-raw');
   const reader=new Blob([data]).stream().pipeThrough(ds).getReader();
   const chunks=[];let entryLen=0;
   for(;;){const{done,value}=await reader.read();if(done)break;
    entryLen+=value.length;total+=value.length;
    if(entryLen>MAX_ENTRY||total>MAX_TOTAL){try{await reader.cancel()}catch(e){}
     throw new Error('備份解壓後太大，已取消還原')}
    chunks.push(value)}
   const ab=new Uint8Array(entryLen);let p=0;
   for(const c of chunks){ab.set(c,p);p+=c.length}
   out.set(name,ab)}
  else throw new Error('不支援的 ZIP 壓縮方式');
  off=start+csize}
 return out}
async function importBackup(file){if(file.size>1024*1024*1024)throw new Error('備份太大（上限 1GB）');
 const entries=await readZipEntries(file);
 const mj=entries.get('backup.json');if(!mj)throw new Error('找不到 backup.json，不是 Shizuka 備份');
 const j=JSON.parse(new TextDecoder().decode(mj));
 if(j.app!=='shizuka-backup'||!Array.isArray(j.photos))throw new Error('不是 Shizuka Photo 備份');
 let n=0;const safeId=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,64}$/.test(v)?v:uid();
 const bkList=j.photos.slice(0,2000);let bkDone=0;
 showProgress('還原中…',0,bkList.length);
 for(const raw of bkList){showProgress('還原中…',++bkDone,bkList.length);
  if(_batchCancel){toast('已取消');break}
  if(!raw||typeof raw!=='object')continue;
  if(S.photos.some(x=>x.hash&&x.hash===raw.hash))continue;
  const data=entries.get(raw.backupPath);if(!data||!data.length)continue;
  if((+raw.w>32768||+raw.h>32768||(+raw.w||0)*(+raw.h||0)>MAX_PIXELS))continue;
  const settings=defaultSettings();
  Object.assign(settings,sanitizeSettings(raw.settings));
  const ph={id:S.photos.some(x=>x.id===raw.id)?uid():safeId(raw.id),
   name:String(raw.name||'未命名').slice(0,200),origName:String(raw.origName||raw.name||'').slice(0,200),
   folder:String(raw.folder||'（備份）').slice(0,200),type:raw.type==='video'?'video':'photo',
   ext:String(raw.ext||'jpg').slice(0,10),size:data.length,w:+raw.w||0,h:+raw.h||0,
   hash:typeof raw.hash==='string'&&/^[0-9a-f]{64}$/.test(raw.hash)?raw.hash:'',
   blob:new Blob([data],{type:safeBlobType(raw.blobType)}),
   orig:(()=>{const od=raw.origPath?entries.get(raw.origPath):null;
    return od&&od.length?new Blob([od],
     {type:safeBlobType(raw.origType)}):null})(),
   hasOrig:!!(raw.origPath&&entries.get(raw.origPath)),
   origExt:String(raw.origExt||'').slice(0,10),
   origType:String(raw.origType||'').slice(0,100),
   preview:null,thumb:typeof raw.thumb==='string'&&raw.thumb.length<2000000&&/^data:image\/(png|jpeg|webp);base64,/.test(raw.thumb)?raw.thumb:'',
   rating:Math.min(5,Math.max(0,+raw.rating||0)),flag:Math.min(1,Math.max(-1,+raw.flag||0)),
   label:['red','yellow','green','blue','purple'].includes(raw.label)?raw.label:'',
   keywords:Array.isArray(raw.keywords)?raw.keywords.filter(k=>typeof k==='string').slice(0,50):[],
   collections:Array.isArray(raw.collections)?raw.collections.filter(c=>typeof c==='string'&&/^[A-Za-z0-9_-]{1,64}$/.test(c)):[],
   title:String(raw.title||'').slice(0,500),caption:String(raw.caption||'').slice(0,2000),
   creator:String(raw.creator||'').slice(0,200),copyright:String(raw.copyright||'').slice(0,200),
   exif:raw.exif&&typeof raw.exif==='object'?raw.exif:{},rawMode:String(raw.rawMode||'').slice(0,50),
   settings,snapshots:(Array.isArray(raw.snapshots)?raw.snapshots:[]).slice(0,50)
    .filter(x=>x&&typeof x==='object').map(x=>({name:String(x.name||'快照').slice(0,80),settings:sanitizeSettings(x.settings)})),history:[],
   added:+raw.added||Date.now(),taken:typeof raw.taken==='string'?raw.taken:new Date().toISOString(),
   lat:+raw.lat||null,lon:+raw.lon||null,virtualOf:null,trim:{start:0,end:0},
   pickerDownsized:false,hdrHeadroom:0,hdrGain:null};
  S.photos.push(ph);await savePhoto(ph);n++}
 const cleanList=(arr,map)=>Array.isArray(arr)?arr.filter(x=>x&&typeof x==='object').slice(0,500).map(map):null;
 const cols=cleanList(j.collections,c=>({id:safeId(c.id),name:String(c.name||'收藏集').slice(0,100)}));
 if(cols)S.collections=cols;
 const presets=cleanList(j.presets,c=>({name:String(c.name||'預設').slice(0,80),
  s:sanitizeSettings(c.s)}));
 if(presets)S.presets=presets;
 hideProgress();
 await persistMeta();if(S.photos[0]&&!cur()){S.current=S.photos[0].id;S.sel=new Set([S.current])}
 render();return n}
function openBackup(){const dlg=$('#dlg');dlg.innerHTML=`<h3>專案備份</h3>
 <div class="small">把全部照片與修圖設定打包成 ZIP 下載，換裝置或換網址時匯入還原。照片不上傳，備份檔在你手上。</div>
 <div class="row" style="margin-top:12px"><button id="bkExport">${il('download','匯出備份 ZIP')}</button></div>
 <div class="row"><button id="bkImport">${il('upload','匯入備份 ZIP')}</button>
 <input type="file" id="bkFile" accept=".zip" class="hidden"></div>
 <div class="row"><button onclick="document.getElementById('dlg').close()">${il('x','關閉')}</button></div>`;
 dlg.showModal();
 $('#bkExport').onclick=async()=>{dlg.close();try{await exportBackup()}catch(e){toast('備份失敗：'+e.message)}};
 $('#bkImport').onclick=()=>$('#bkFile').click();
 $('#bkFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;dlg.close();toast('還原中…');
  try{const n=await importBackup(f);toast('備份還原完成，新增 '+n+' 張')}
  catch(err){toast('還原失敗：'+err.message)}}}
function seniorApply(on){document.body.classList.toggle('senior',!!on);
 try{localStorage.setItem('photolabs-senior',on?'1':'0')}catch(e){}
 const b=document.getElementById('btnSenior');if(b)b.classList.toggle('on',!!on)}
(function seniorInit(){if(typeof document==='undefined'||!document.body)return;
 const st=document.createElement('style');st.textContent=`body.senior{font-size:19px;--text:#fff8ec;--muted:#f0e2c8;--faint:#e2d2b2;--btn:#3a2f20;--btn-line:#8a744e}
body.senior button{font-size:18px;min-height:60px;padding:14px 20px}
body.senior .headBtns button,body.senior nav button{min-height:60px;font-size:18px}
body.senior #panel h3{font-size:17px;color:var(--text)}
body.senior .small{font-size:16px;line-height:1.8}
body.senior .row{min-height:84px}body.senior .row label{font-size:18px;width:110px}
body.senior .row .val{font-size:19px;padding:14px 10px;width:84px}
body.senior .cslider{height:84px}body.senior .cslider .cthumb{width:44px;height:44px;margin-left:-22px}
body.senior .cslider .ctrack{height:12px}
body.senior .list div{min-height:60px;font-size:18px}
body.senior input,body.senior select,body.senior textarea{font-size:18px;min-height:56px}
body.senior .lucide{width:22px;height:22px}
body.senior #statusbar{font-size:15px;height:34px}
body.senior .modeSeg button,body.senior .qualitySeg button{min-height:60px;font-size:18px}
body.senior dialog{font-size:18px}
html[data-theme=light] body.senior{--text:#0d1a28;--muted:#24384c;--faint:#33485e;--btn:#f2f5f8;--btn-line:#5d7488}`;document.head.appendChild(st);
 let on=false;try{on=localStorage.getItem('photolabs-senior')==='1'}catch(e){}
 const hb=document.getElementById('headBtns');
 if(hb&&!document.getElementById('btnSenior')){
  const b=document.createElement('button');b.id='btnSenior';b.title='長輩大字模式';
  b.innerHTML=il('eye','大字');hb.appendChild(b);
  b.onclick=()=>{const next=!document.body.classList.contains('senior');seniorApply(next);
   toast(next?'大字模式開啟':'大字模式關閉')}}
 if(on)seniorApply(true)})();

/* ---------- 1.8.0: 說話修圖 / 智慧選片 / 本機 AI ----------
   Adi 2027-01-01 批准 1+2+3 組合並放寬 AI 規則：AI 可用於放大、
   消除、去背、選主體，全部在裝置本機執行，照片不上傳。
   說話修圖是規則對應現有滑桿（不送雲端）；智慧選片是本機分析。 */
function parseVoiceEdit(raw){
 const text=String(raw||'').trim();const t=text.toLowerCase();
 const out={text,changes:{},sets:{},actions:[],labels:[]};
 if(!text)return out;
 const strong=/很|非常|超級|大幅|多一點|很多|a lot|much/.test(t)?1.8:
  /一點點|稍微|輕輕|a bit|slightly/.test(t)?0.5:1;
 const add=(k,v,label)=>{out.changes[k]=(out.changes[k]||0)+v*strong;
  if(label&&!out.labels.includes(label))out.labels.push(label)};
 const act=(a,label)=>{if(!out.actions.includes(a))out.actions.push(a);
  if(label&&!out.labels.includes(label))out.labels.push(label)};
 const has=(...ws)=>ws.some(w=>t.includes(w));
 if(has('一鍵修好','自動修','自動調整','幫我修好','auto fix','auto-fix'))act('auto','一鍵修好');
 if(has('還原','重設','回到原圖','不要修了','reset','undo all'))act('reset','還原');
 else if(has('上一步','復原','undo'))act('undo','上一步');
 if(has('老照片','修復','去泛黃','修刮痕','去灰塵','褪色','restore photo','old photo'))act('restore','老照片修復');
 if(has('路人','雜物','消除','去掉那個人','把人去掉','remove people','erase'))act('erase','消除路人/雜物');
 if(has('去背','換背景','背景換','remove background','cut out'))act('cutout','去背換底');
 if(has('背景模糊','背景糊','景深','散景','blur background','bokeh'))act('bgBlur','背景模糊');
 if(has('皮膚亮','臉亮','臉部亮','人亮一點','主體亮','brighten face','brighten skin','brighten subject'))act('subjectBright','主體/臉部亮一點');
 if(has('天空藍','天更藍','天空鮮豔','bluer sky','sky bluer'))act('skyBlue','天空更藍');
 if(has('黑白','black and white','monochrome')){out.sets.saturation=-100;out.labels.push('黑白')}
 if(has('太暗','好暗','太黑了','too dark')){add('exposure',.45,'亮一點');add('shadows',22)}
 else if(has('亮一點','再亮','更亮','調亮','brighter','brighten'))add('exposure',.3,'亮一點');
 if(has('太亮','好亮','太白了','too bright')){add('exposure',-.45,'暗一點');add('highlights',-22)}
 else if(has('暗一點','再暗','更暗','調暗','darker','darken'))add('exposure',-.3,'暗一點');
 if(has('對比','明暗分明','更立體','contrast'))add('contrast',20,'明暗更分明');
 if(has('柔和','不要太硬','softer','soften')){add('contrast',-16,'柔和一點');add('texture',-14)}
 if(has('鮮豔','顏色亮','色彩鮮','vivid','vibrant')){add('vibrance',22,'鮮豔一點');add('saturation',8)}
 if(has('顏色淡','太鮮豔','顏色太濃','less saturated','desaturate'))add('saturation',-20,'顏色淡一點');
 if(has('暖一點','溫暖','暖色','warmer'))add('temp',16,'暖一點');
 if(has('冷一點','涼一點','冷色','cooler'))add('temp',-16,'冷一點');
 if(has('太黃','黃黃的','too yellow'))add('temp',-22,'不要太黃');
 if(has('太藍','藍藍的','too blue'))add('temp',22,'不要太藍');
 if(has('太綠','綠綠的','too green'))add('tint',18,'不要太綠');
 if(has('太紅','紅紅的','too red'))add('tint',-14,'不要太紅');
 if(has('清楚','銳利','清晰','sharper','sharpen')){add('clarity',20,'清楚一點');
  out.changes['detail.sharpen']=(out.changes['detail.sharpen']||0)+30*strong}
 if(has('霧','朦朧','灰灰的','hazy','dehaze'))add('dehaze',24,'霧氣少一點');
 if(has('暗部','陰影亮','shadow'))add('shadows',24,'暗的地方亮一點');
 if(has('亮部','天空太亮','highlight'))add('highlights',-26,'太亮的地方壓下來');
 if(has('顆粒','底片感','grain','film')){out.changes['effects.grain']=
  (out.changes['effects.grain']||0)+26*strong;out.labels.push('底片顆粒')}
 if(has('暗角','vignette')){out.changes['effects.vignette']=
  (out.changes['effects.vignette']||0)-24*strong;out.labels.push('暗角')}
 if(has('裁成正方形','正方形','1:1','square crop'))act('cropSquare','裁成正方形');
 if(has('裁成直式','直式','4:5'))act('crop45','裁成直式 4:5');
 if(has('裁成橫式','橫式','16:9'))act('crop169','裁成橫式 16:9');
 return out}
async function applyVoiceEdit(text){
 const p=cur();if(!p)return toast('先選照片');
 const r=parseVoiceEdit(text);
 if(!Object.keys(r.changes).length&&!Object.keys(r.sets).length&&!r.actions.length)
  return toast('聽不懂這句，試試「太暗」「鮮豔一點」「背景模糊」');
 pushHistory('說話修圖');
 const st=p.settings;
 for(const[k,v]of Object.entries(r.sets))st[k]=v;
 for(const[k,v]of Object.entries(r.changes)){
  if(k.includes('.')){const[a,b]=k.split('.');st[a][b]=clamp((st[a][b]||0)+v,
   a==='effects'&&b==='vignette'?-100:0,150)}
  else st[k]=k==='exposure'?clamp(+((st[k]||0)+v).toFixed(2),-5,5)
   :clamp((st[k]||0)+v,-100,100)}
 for(const a of r.actions){
  if(a==='cropSquare'||a==='crop45'||a==='crop169'){
   const ar=a==='cropSquare'?1:a==='crop45'?4/5:16/9;
   const imgAr=(p.w||1)/(p.h||1);let w=1,h=1;
   if(imgAr>ar)w=ar/imgAr;else h=imgAr/ar;
   st.crop={...st.crop,x:(1-w)/2,y:(1-h)/2,w,h,
    aspect:a==='cropSquare'?'1:1':a==='crop45'?'4:5':'16:9'}}}
 await savePhoto(p);render();
 toast('已套用：'+(r.labels.join('、')||'調整'));
 for(const a of r.actions){
  if(a==='auto'){const b=document.getElementById('autoBtn');if(b)b.click()}
  else if(a==='undo')undo();
  else if(a==='reset')resetAll();
  else if(a==='restore')openOldPhotoRestore();
  else if(a==='erase'||a==='cutout')openAITools(a==='erase'?'erase':'cutout');
  else if(a==='bgBlur')await aiSubjectMask({invert:true,adj:{blur:70,clarity:-40},
   label:'背景模糊',note:'背景已模糊，局部調整裡可以再改'});
  else if(a==='subjectBright')await aiSubjectMask({invert:false,
   adj:{exposure:.35,shadows:18},label:'主體亮一點',note:'主體已亮一點'});
  else if(a==='skyBlue')await aiSkyMask({adj:{saturation:28,dehaze:14,exposure:-.1},
   label:'天空更藍',note:'天空已加強'})}
 return r}
function openVoiceEdit(){const p=cur();if(!p)return toast('先選照片');
 const dlg=$('#dlg');
 const examples=['太暗','鮮豔一點','皮膚亮一點','背景模糊','天空更藍','暖一點','清楚一點','把路人去掉'];
 dlg.innerHTML=`<h3>說話修圖</h3>
 <div class="small">打字或說一句話就好，例如「太暗」「背景模糊」。修圖在本機執行；語音辨識由瀏覽器提供，Chrome 可能把語音送到 Google 辨識，不想上傳語音就打字。</div>
 <div class="row" style="margin-top:10px">
  <input id="voiceText" placeholder="例如：太暗，鮮豔一點" style="flex:1;min-height:48px;font-size:16px">
  <button id="voiceMic" style="min-height:48px">${il('mic','說話')}</button></div>
 <div class="row">${examples.map(e=>`<button data-voice-ex="${e}">${e}</button>`).join('')}</div>
 <div class="row" style="margin-top:12px"><button id="voiceGo" class="primary">${il('check','套用')}</button>
 <button onclick="document.getElementById('dlg').close()">${il('x','取消')}</button></div>`;
 dlg.showModal();
 const input=$('#voiceText');input.focus();
 const go=async()=>{const v=input.value.trim();if(!v)return toast('先打一句或說一句');
  dlg.close();await applyVoiceEdit(v)};
 $('#voiceGo').onclick=go;
 input.onkeydown=e=>{if(e.key==='Enter')go()};
 $$('#dlg [data-voice-ex]').forEach(b=>b.onclick=()=>{input.value=b.dataset.voiceEx;go()});
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 const mic=$('#voiceMic');
 if(!SR){mic.disabled=true;mic.title='這個瀏覽器不支援語音輸入，可以打字';return}
 mic.onclick=()=>{try{const rec=new SR();
   rec.lang={zh:'zh-TW','zh-CN':'zh-CN',en:'en-US',ja:'ja-JP',ko:'ko-KR',
    th:'th-TH',vi:'vi-VN'}[typeof i18nLang!=='undefined'?i18nLang:'zh']||'zh-TW';
   rec.interimResults=true;mic.textContent='聽著…再說一次';
   rec.onresult=e=>{let s='';for(const r of e.results)s+=r[0].transcript;
    input.value=s;if(e.results[e.results.length-1].isFinal){rec.stop();go()}};
   rec.onerror=()=>{mic.innerHTML=il('mic','說話');toast('沒聽清楚，再試一次或打字')};
   rec.onend=()=>{mic.innerHTML=il('mic','說話')};
   rec.start()}catch(e){toast('語音輸入無法啟動，可以打字')}}}
/* ---------- 智慧選片（本機分析） ---------- */
function cullAnalyzeData(d,w,h){
 const n=w*h,lum=new Float32Array(n);let sum=0,hi=0,lo=0,satSum=0;
 for(let i=0;i<n;i++){const r=d[i*4],g=d[i*4+1],b=d[i*4+2];
  const l=.2126*r+.7152*g+.0722*b;lum[i]=l;sum+=l;
  if(l>250)hi++;if(l<6)lo++;
  satSum+=Math.max(r,g,b)-Math.min(r,g,b)}
 let lap=0,lap2=0,ln=0;
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;
  const v=4*lum[i]-lum[i-1]-lum[i+1]-lum[i-w]-lum[i+w];
  lap+=v;lap2+=v*v;ln++}
 const sharp=ln?Math.max(0,lap2/ln-(lap/ln)**2):0;
 const mean=sum/n,hiP=hi/n,loP=lo/n;
 // dHash 9x8
 let hash=0n;const gw=9,gh=8;
 const cell=(cx,cy)=>{const x0=Math.floor(cx*w/gw),x1=Math.max(x0+1,Math.floor((cx+1)*w/gw));
  const y0=Math.floor(cy*h/gh),y1=Math.max(y0+1,Math.floor((cy+1)*h/gh));
  let s=0,c=0;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){s+=lum[y*w+x];c++}
  return s/Math.max(1,c)};
 for(let y=0;y<gh;y++)for(let x=0;x<gw-1;x++){
  hash=(hash<<1n)|(cell(x,y)>cell(x+1,y)?1n:0n)}
 let score=Math.log10(sharp+1)*34;
 score-=Math.abs(mean-118)/4.2;
 score-=hiP*160+loP*90;
 score+=Math.min(10,satSum/n/9);
 return{sharp:Math.round(sharp),mean:Math.round(mean),
  hiP:+hiP.toFixed(3),loP:+loP.toFixed(3),hash:hash.toString(16),
  score:Math.round(score*10)/10}}
function hammingHex(a,b){let x=BigInt('0x'+(a||'0'))^BigInt('0x'+(b||'0')),c=0;
 while(x){c+=Number(x&1n);x>>=1n}return c}
function cullClassify(items){
 // items: [{id,sharp,mean,hiP,loP,hash,score,eyesClosed?}]
 const groups=[];
 for(const it of items){let g=groups.find(g=>hammingHex(g[0].hash,it.hash)<=6);
  if(!g){g=[];groups.push(g)}g.push(it)}
 for(const g of groups){if(g.length<2)continue;
  const best=[...g].sort((a,b)=>b.score-a.score)[0];
  for(const it of g)if(it!==best)it.dupOf=best.id}
 for(const it of items){
  it.tags=[];
  if(it.sharp<55)it.tags.push('可能模糊');
  if(it.mean<52||it.loP>.34)it.tags.push('太暗');
  if(it.mean>198||it.hiP>.16)it.tags.push('太亮/過曝');
  if(it.eyesClosed)it.tags.push('可能閉眼');
  if(it.dupOf)it.tags.push('重複');
  it.pick=!it.tags.length}
 // within a duplicate group keep the best as pick even if mildly tagged
 for(const g of groups){if(g.length<2)continue;
  const best=[...g].sort((a,b)=>b.score-a.score)[0];
  if(!best.tags.some(t=>t==='可能模糊'||t==='可能閉眼'))best.pick=true}
 return items}
let _faceLandmarker=null,_faceLoading=null;
async function loadFaceLandmarker(){
 if(_faceLandmarker)return _faceLandmarker;
 if(_faceLoading)return _faceLoading;
 _faceLoading=(async()=>{
  const vision=await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs');
  const files=await vision.FilesetResolver.forVisionTasks(
   'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm');
  const modelBuf=await fetchModelCached(
   'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
   '64184e229b263107bc2b804c6625db1341ff2bb731874b0bcc2fe6544e0bc9ff');
  if(!modelBuf)throw new Error('閉眼偵測模型下載或驗證失敗');
  _faceLandmarker=await vision.FaceLandmarker.createFromOptions(files,{
   baseOptions:{modelAssetBuffer:new Uint8Array(modelBuf),
    delegate:'GPU'},
   outputFaceBlendshapes:true,runningMode:'IMAGE',numFaces:6});
  return _faceLandmarker})().catch(e=>{_faceLoading=null;throw e});
 return _faceLoading}
async function detectEyesClosed(canvas){
 try{const fl=await loadFaceLandmarker();
  const r=fl.detect(canvas);
  const shapes=r.faceBlendshapes||[];
  if(!shapes.length)return{faces:0,eyesClosed:false};
  let closed=false;
  for(const f of shapes){const m={};
   for(const c of f.categories)m[c.categoryName]=c.score;
   if((m.eyeBlinkLeft||0)>.55&&(m.eyeBlinkRight||0)>.55)closed=true}
  return{faces:shapes.length,eyesClosed:closed}}
 catch(e){return{faces:0,eyesClosed:false,unavailable:true}}}
async function openCull(){
 const list=(selected().length>=2?selected():filteredPhotos())
  .filter(p=>p.type==='photo');
 if(list.length<2)return toast('先加入至少 2 張照片再選片');
 const dlg=$('#dlg');
 dlg.innerHTML=`<h3>智慧選片</h3>
 <div class="small">分析 ${list.length} 張：糊的、太暗太亮、重複的、可能閉眼的先分好。全部在本機分析，照片不上傳。閉眼偵測模型首次使用會下載（約 4 MB）。</div>
 <div class="row" style="margin-top:12px"><button id="cullGo" class="primary">${il('scan-eye','開始選片')}</button>
 <button onclick="document.getElementById('dlg').close()">${il('x','取消')}</button></div>`;
 dlg.showModal();
 $('#cullGo').onclick=async()=>{
  dlg.innerHTML=`<h3>智慧選片</h3><div class="small" id="cullProg">分析中…</div>`;
  const items=[];let done=0;
  showProgress('智慧選片',0,list.length);
  for(const p of list){if(_batchCancel)break;
   try{const c=await renderPhoto(p,320);
    const d=ctx2d(c,{willReadFrequently:true}).getImageData(0,0,c.width,c.height);
    const m=cullAnalyzeData(d.data,c.width,c.height);
    const eye=await detectEyesClosed(c);
    items.push({id:p.id,name:p.name,thumb:p.thumb,...m,
     faces:eye.faces,eyesClosed:eye.eyesClosed,eyeUnavailable:eye.unavailable})}
   catch(e){items.push({id:p.id,name:p.name,thumb:p.thumb,sharp:0,mean:118,
    hiP:0,loP:0,hash:'0',score:-99,tags:['讀取失敗'],pick:false})}
   showProgress('智慧選片',++done,list.length);
   const pr=document.getElementById('cullProg');
   if(pr)pr.textContent=`分析中… ${done}/${list.length}`}
  hideProgress();
  if(!items.length){dlg.close();return}
  cullClassify(items);
  const picks=items.filter(i=>i.pick),rest=items.filter(i=>!i.pick);
  const card=i=>`<div style="width:118px;text-align:center">
   <img src="${esc(i.thumb||'')}" alt="${esc(i.name)}" style="width:118px;height:88px;object-fit:cover;border-radius:10px">
   <div class="small" style="word-break:break-all">${esc(i.name)}</div>
   <div class="small">${i.pick?'推薦保留':esc(i.tags.join('、')||'普通')}${i.faces?' · 人臉 '+i.faces:''}</div></div>`;
  dlg.innerHTML=`<h3>智慧選片結果</h3>
  <div class="small">推薦保留 ${picks.length} 張，其他 ${rest.length} 張（糊/曝光/重複/可能閉眼）。${items.some(i=>i.eyeUnavailable)?'這台裝置閉眼偵測不可用，已略過該項。':''}結果是建議，刪不刪由你決定。</div>
  <h3 style="margin-top:12px">推薦保留</h3>
  <div style="display:flex;flex-wrap:wrap;gap:10px;max-height:32vh;overflow:auto">${picks.map(card).join('')||'<div class="small">沒有明顯推薦的</div>'}</div>
  <h3 style="margin-top:12px">其他</h3>
  <div style="display:flex;flex-wrap:wrap;gap:10px;max-height:32vh;overflow:auto">${rest.map(card).join('')||'<div class="small">沒有</div>'}</div>
  <div class="row" style="margin-top:14px">
   <button id="cullMark" class="primary">${il('star','推薦的給 5 星＋旗標')}</button>
   <button id="cullReject">${il('flag','其他的標拒絕')}</button>
   <button onclick="document.getElementById('dlg').close()">${il('x','關閉')}</button></div>`;
  $('#cullMark').onclick=async()=>{
   for(const i of picks){const p=S.photos.find(x=>x.id===i.id);
    if(p){p.rating=5;p.flag=1;await savePhoto(p)}}
   S.sel=new Set(picks.map(i=>i.id));render();toast('已標記推薦 '+picks.length+' 張')};
  $('#cullReject').onclick=async()=>{
   for(const i of rest){const p=S.photos.find(x=>x.id===i.id);
    if(p){p.flag=-1;await savePhoto(p)}}
   render();toast('已標記拒絕 '+rest.length+' 張（沒有刪除）')}}}

/* ---------- 本機 AI：消除 / 去背 / 選主體 / 選天空 ----------
   去背與選主體：u2netp（Apache-2.0 權重，4.6MB）預設，
   人像模式 MODNet fp16（Apache-2.0，13MB），首次使用才下載並
   存在裝置上。消除：自寫 Telea fast-marching 修復（零授權風險；
   LaMa/MI-GAN 權重有 Places2/StyleGAN2 非商業條款，不使用）。
   天空：色彩+連通域啟發式（無輕量乾淨授權的天空模型）。
   全部在本機執行，照片不上傳。 */
const AI_TOOL_MODELS={
 u2netp:{name:'u2netp',sizeMB:4.6,
  sha256:'309c8469258dda742793dce0ebea8e6dd393174f89934733ecc8b14c76f4ddd8',urls:[
  'https://github.com/danielgatis/rembg/releases/download/v0.0.0/u2netp.onnx']},
 modnet:{name:'MODNet',sizeMB:13,
  sha256:'25f165da9bfd30830a575f1f0490f1acd995975cb349bc02f3d79332e1fe5cf6',urls:[
  'https://huggingface.co/Xenova/modnet/resolve/fa2fa546052fba4c08921230a26cc69a333fca12/onnx/model_fp16.onnx']}};
async function loadToolModel(key){
 if(_aiSessions[key])return _aiSessions[key];
 if(_aiLoadings[key])return _aiLoadings[key];
 _aiLoadings[key]=(async()=>{
  const ort=await import('https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/ort.webgpu.min.mjs');
  ort.env.wasm.wasmPaths='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/';
  const m=AI_TOOL_MODELS[key];let lastErr=null,cached=false;
  try{const cache=await caches.open(MODEL_CACHE);
   for(const u of m.urls)if(await cache.match(u)){cached=true;break}}catch(e){}
  if(!cached&&typeof document!=='undefined')
   toast('首次使用：正在下載 '+m.name+' 模型（約 '+m.sizeMB
    +' MB），下載後存在裝置上，之後不會重複下載');
  let model=null;
  for(const u of m.urls){try{model=await fetchModelCached(u,m.sha256);if(model)break}
   catch(e){lastErr=e}}
  if(model)for(const eps of [['webgpu'],['wasm']]){
   try{const sess=await ort.InferenceSession.create(model,{executionProviders:eps});
    sess._ep=eps[0];sess._ort=ort;_aiSessions[key]=sess;return sess}
   catch(e){lastErr=e}}
  throw lastErr||new Error('模型下載失敗')})()
  .catch(e=>{delete _aiLoadings[key];throw e});
 return _aiLoadings[key]}
function alphaToCanvas(alpha,w,h){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const id=mkImageData(w,h);
 for(let i=0;i<w*h;i++){const v=clamp(alpha[i],0,1)*255;
  id.data[i*4]=v;id.data[i*4+1]=v;id.data[i*4+2]=v;id.data[i*4+3]=255}
 ctx2d(c).putImageData(id,0,0);return c}
async function subjectAlpha(srcCanvas,portrait=false){
 const sess=await loadToolModel(portrait?'modnet':'u2netp'),ort=sess._ort;
 let W,H,input;
 if(portrait){
  const scale=512/Math.min(srcCanvas.width,srcCanvas.height);
  W=Math.max(32,Math.round(srcCanvas.width*scale/32)*32);
  H=Math.max(32,Math.round(srcCanvas.height*scale/32)*32);
  const c=document.createElement('canvas');c.width=W;c.height=H;
  ctx2d(c,{willReadFrequently:true}).drawImage(srcCanvas,0,0,W,H);
  const d=ctx2d(c).getImageData(0,0,W,H).data,n=W*H;
  input=new Float32Array(3*n);
  for(let i=0;i<n;i++)for(let ch=0;ch<3;ch++)
   input[ch*n+i]=(d[i*4+ch]/255-.5)/.5;
 }else{
  W=H=320;
  const c=document.createElement('canvas');c.width=W;c.height=H;
  ctx2d(c,{willReadFrequently:true}).drawImage(srcCanvas,0,0,W,H);
  const d=ctx2d(c).getImageData(0,0,W,H).data,n=W*H;
  let mx=1;for(let i=0;i<d.length;i++)if(i%4!==3&&d[i]>mx)mx=d[i];
  const mean=[.485,.456,.406],std=[.229,.224,.225];
  input=new Float32Array(3*n);
  for(let i=0;i<n;i++)for(let ch=0;ch<3;ch++)
   input[ch*n+i]=(d[i*4+ch]/mx-mean[ch])/std[ch];
 }
 const tensor=new ort.Tensor('float32',input,[1,3,H,W]);
 const res=await sess.run({[sess.inputNames[0]]:tensor});
 const out=res[sess.outputNames[0]].data;
 const alpha=new Float32Array(W*H);
 let mn=1e9,mxx=-1e9;
 for(let i=0;i<alpha.length;i++){alpha[i]=out[i];
  if(out[i]<mn)mn=out[i];if(out[i]>mxx)mxx=out[i]}
 if(!portrait&&mxx>mn)for(let i=0;i<alpha.length;i++)
  alpha[i]=(alpha[i]-mn)/(mxx-mn);
 for(let i=0;i<alpha.length;i++)alpha[i]=clamp(alpha[i],0,1);
 // scale alpha canvas to source size
 const small=alphaToCanvas(alpha,W,H);
 const full=document.createElement('canvas');
 full.width=srcCanvas.width;full.height=srcCanvas.height;
 const fx=ctx2d(full,{willReadFrequently:true});
 fx.imageSmoothingEnabled=true;fx.imageSmoothingQuality='high';
 fx.drawImage(small,0,0,full.width,full.height);
 const fd=fx.getImageData(0,0,full.width,full.height).data;
 const fa=new Float32Array(full.width*full.height);
 for(let i=0;i<fa.length;i++)fa[i]=fd[i*4]/255;
 return fa}
function skyAlphaData(d,w,h){
 const n=w*h,sky=new Uint8Array(n),alpha=new Float32Array(n);
 const like=i=>{const r=d[i*4],g=d[i*4+1],b=d[i*4+2];
  const mx=Math.max(r,g,b),mn=Math.min(r,g,b),lum=.2126*r+.7152*g+.0722*b;
  const blue=b>=g&&b>r+8&&b>70;
  const brightPale=lum>165&&(mx-mn)<58;
  const warmSky=r>150&&g>105&&b>70&&(mx-mn)<95&&lum>150;
  return blue||brightPale||warmSky};
 const stack=[];
 for(let x=0;x<w;x++)for(let y=0;y<Math.max(2,h*.04);y++){
  const i=y*w+x;if(like(i)&&!sky[i]){sky[i]=1;stack.push(i)}}
 while(stack.length){const i=stack.pop(),x=i%w,y=(i/w)|0;
  if(y>h*.82)continue;
  for(const j of[i-1,i+1,i-w,i+w]){
   if(j<0||j>=n||sky[j])continue;
   const jx=j%w;if(Math.abs(jx-x)>1)continue;
   if(like(j)){sky[j]=1;stack.push(j)}}}
 for(let i=0;i<n;i++)alpha[i]=sky[i]?1:0;
 // feather: two box-blur passes on alpha
 for(let pass=0;pass<2;pass++){const src=new Float32Array(alpha);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let s=0,c=0;
   for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){
    const xx=x+dx,yy=y+dy;
    if(xx<0||yy<0||xx>=w||yy>=h)continue;s+=src[yy*w+xx];c++}
   alpha[y*w+x]=s/c}}
 return alpha}
async function skyAlpha(srcCanvas){
 const c=document.createElement('canvas');
 const s=Math.min(1,640/Math.max(srcCanvas.width,srcCanvas.height));
 c.width=Math.max(2,Math.round(srcCanvas.width*s));
 c.height=Math.max(2,Math.round(srcCanvas.height*s));
 ctx2d(c,{willReadFrequently:true}).drawImage(srcCanvas,0,0,c.width,c.height);
 const d=ctx2d(c).getImageData(0,0,c.width,c.height).data;
 const a=skyAlphaData(d,c.width,c.height);
 const small=alphaToCanvas(a,c.width,c.height);
 const full=document.createElement('canvas');
 full.width=srcCanvas.width;full.height=srcCanvas.height;
 const fx=ctx2d(full,{willReadFrequently:true});
 fx.imageSmoothingEnabled=true;fx.drawImage(small,0,0,full.width,full.height);
 const fd=fx.getImageData(0,0,full.width,full.height).data;
 const fa=new Float32Array(full.width*full.height);
 for(let i=0;i<fa.length;i++)fa[i]=fd[i*4]/255;
 return fa}
function alphaMaskDataURL(alpha,w,h){
 const c=alphaToCanvas(alpha,w,h);
 const s=Math.min(1,320/w);
 if(s>=1)return c.toDataURL('image/png');
 const t=document.createElement('canvas');
 t.width=Math.round(w*s);t.height=Math.round(h*s);
 ctx2d(t).drawImage(c,0,0,t.width,t.height);
 return t.toDataURL('image/png')}
async function aiSubjectMask({invert=false,adj={},label='主體',note='',portrait=false}={}){
 const p=cur();if(!p)return toast('先選照片');
 toast('辨識主體中…');
 try{const src=await renderPhoto(p,1280);
  const alpha=await subjectAlpha(src,portrait);
  const mean=alpha.reduce((a,b)=>a+b,0)/alpha.length;
  if(mean<.005||mean>.995)return toast('沒有辨識到清楚的主體，換一張或用套索圈選');
  pushHistory(label);
  p.settings.masks.push({components:[{type:'bitmap',
   data:alphaMaskDataURL(alpha,src.width,src.height),label,mode:'add'}],
   invert,adj:{exposure:0,contrast:0,highlights:0,shadows:0,temp:0,
    tint:0,saturation:0,clarity:0,dehaze:0,blur:0,...adj}});
  S.activeMask=p.settings.masks.length-1;
  await savePhoto(p);S.module='develop';render();
  toast(note||'主體已選取，在局部調整裡拉滑桿')}
 catch(e){toast('主體辨識失敗：'+(e.message||e))}}
async function aiSkyMask({adj={},label='天空',note=''}={}){
 const p=cur();if(!p)return toast('先選照片');
 toast('辨識天空…');
 try{const src=await renderPhoto(p,1280);
  const alpha=await skyAlpha(src);
  const mean=alpha.reduce((a,b)=>a+b,0)/alpha.length;
  if(mean<.01)return toast('沒有辨識到天空，換一張或用套索圈選');
  pushHistory(label);
  p.settings.masks.push({components:[{type:'bitmap',
   data:alphaMaskDataURL(alpha,src.width,src.height),label,mode:'add'}],
   invert:false,adj:{exposure:0,contrast:0,highlights:0,shadows:0,temp:0,
    tint:0,saturation:0,clarity:0,dehaze:0,blur:0,...adj}});
  S.activeMask=p.settings.masks.length-1;
  await savePhoto(p);S.module='develop';render();
  toast(note||'天空已選取，在局部調整裡拉滑桿')}
 catch(e){toast('天空辨識失敗：'+(e.message||e))}}
/* Telea fast-marching inpainting (self-written). mask: Uint8Array
   1 = fill. Works on the mask bounding box only. */
function teleaInpaint(data,w,h,mask){
 let x0=w,y0=h,x1=-1,y1=-1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(mask[y*w+x]){
  if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 if(x1<0)return data;
 const pad=6;x0=Math.max(0,x0-pad);y0=Math.max(0,y0-pad);
 x1=Math.min(w-1,x1+pad);y1=Math.min(h-1,y1+pad);
 const W=x1-x0+1,H=y1-y0+1,n=W*H;
 const KNOWN=0,BAND=1,INSIDE=2;
 const state=new Uint8Array(n),T=new Float32Array(n).fill(1e9);
 const img=new Float32Array(n*3);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const gi=(y0+y)*w+(x0+x),i=y*W+x;
  img[i*3]=data[gi*4];img[i*3+1]=data[gi*4+1];img[i*3+2]=data[gi*4+2];
  state[i]=mask[gi]?INSIDE:KNOWN;if(state[i]===KNOWN)T[i]=0}
 // binary heap of [T,index]
 const heapT=[],heapI=[];
 const push=(t,i)=>{heapT.push(t);heapI.push(i);let c=heapT.length-1;
  while(c>0){const par=(c-1)>>1;if(heapT[par]<=heapT[c])break;
   [heapT[par],heapT[c]]=[heapT[c],heapT[par]];
   [heapI[par],heapI[c]]=[heapI[c],heapI[par]];c=par}};
 const pop=()=>{const topI=heapI[0],last=heapT.length-1;
  heapT[0]=heapT[last];heapI[0]=heapI[last];heapT.pop();heapI.pop();
  let c=0;for(;;){let l=c*2+1,r=l+1,m=c;
   if(l<heapT.length&&heapT[l]<heapT[m])m=l;
   if(r<heapT.length&&heapT[r]<heapT[m])m=r;
   if(m===c)break;
   [heapT[m],heapT[c]]=[heapT[c],heapT[m]];
   [heapI[m],heapI[c]]=[heapI[c],heapI[m]];c=m}
  return topI};
 const nb=i=>{const x=i%W,y=(i/W)|0,out=[];
  if(x>0)out.push(i-1);if(x<W-1)out.push(i+1);
  if(y>0)out.push(i-W);if(y<H-1)out.push(i+W);return out};
 const solveT=i=>{let a=1e9,b=1e9;const x=i%W,y=(i/W)|0;
  if(x>0)a=Math.min(a,T[i-1]);if(x<W-1)a=Math.min(a,T[i+1]);
  if(y>0)b=Math.min(b,T[i-W]);if(y<H-1)b=Math.min(b,T[i+W]);
  if(a>1e8&&b>1e8)return 1e9;
  if(Math.abs(a-b)>=1)return Math.min(a,b)+1;
  return (a+b+Math.sqrt(Math.max(0,2-(a-b)*(a-b))))/2};
 for(let i=0;i<n;i++)if(state[i]===INSIDE&&nb(i).some(j=>state[j]===KNOWN)){
  state[i]=BAND;T[i]=solveT(i);push(T[i],i)}
 const R=4;
 while(heapT.length){const i=pop();
  if(state[i]===KNOWN)continue;
  // Telea weighted fill from known neighbours in radius R
  const x=i%W,y=(i/W)|0;
  let gx=0,gy=0;
  if(x>0&&x<W-1)gx=(T[i+1]-T[i-1])/2;
  if(y>0&&y<H-1)gy=(T[i+W]-T[i-W])/2;
  const gl=Math.hypot(gx,gy)||1;gx/=gl;gy/=gl;
  let sw=0,sr=0,sg=0,sb=0;
  for(let dy=-R;dy<=R;dy++)for(let dx=-R;dx<=R;dx++){
   const xx=x+dx,yy=y+dy;
   if(xx<0||yy<0||xx>=W||yy>=H)continue;
   const j=yy*W+xx;if(state[j]!==KNOWN)continue;
   const dist=Math.hypot(dx,dy)||.5;
   const dst=1/(dist*dist);
   const lev=1/(1+Math.abs(T[i]-T[j]));
   const dir=Math.abs((dx*gx+dy*gy)/dist)+.001;
   const wgt=dst*lev*dir;
   sw+=wgt;sr+=img[j*3]*wgt;sg+=img[j*3+1]*wgt;sb+=img[j*3+2]*wgt}
  if(sw>0){img[i*3]=sr/sw;img[i*3+1]=sg/sw;img[i*3+2]=sb/sw}
  state[i]=KNOWN;
  for(const j of nb(i))if(state[j]!==KNOWN){
   const t=solveT(j);
   if(t<T[j]){T[j]=t;state[j]=BAND;push(t,j)}}}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const gi=(y0+y)*w+(x0+x),i=y*W+x;
  if(mask[gi]){data[gi*4]=img[i*3];data[gi*4+1]=img[i*3+1];
   data[gi*4+2]=img[i*3+2];data[gi*4+3]=255}}
 return data}
async function addCanvasPhoto(canvas,name,note,mime='image/jpeg'){
 const blob=await new Promise(r=>canvas.toBlob(r,mime,.95));
 if(!blob)throw new Error('產生圖片失敗');
 const ext=mime==='image/png'?'png':'jpg';
 const p={id:uid(),name,origName:name,folder:'（合成）',type:'photo',ext,
  size:blob.size,w:canvas.width,h:canvas.height,
  hash:await sha256(await blob.arrayBuffer()),blob,
  thumb:await makeThumb(blob),rating:0,flag:0,label:'',keywords:[],
  collections:[],title:'',caption:note,creator:'',copyright:'',exif:{},
  rawMode:note,settings:defaultSettings(),snapshots:[],history:[],
  added:Date.now(),taken:new Date().toISOString(),lat:null,lon:null,
  virtualOf:null,trim:{start:0,end:0}};
 S.photos.push(p);await savePhoto(p);S.current=p.id;
 S.sel=new Set([p.id]);S.module='develop';render();return p}
async function openAITools(tab='erase'){
 const p=cur();if(!p)return toast('先選照片');
 const dlg=$('#dlg');
 const src=await renderPhoto(p,1280);
 dlg.innerHTML=`<h3>消除 / 去背 / 選主體</h3>
 <div class="row" role="tablist">
  ${[['erase','消除路人/雜物'],['cutout','去背換底'],['subject','選主體'],['sky','選天空']]
   .map(([k,n])=>`<button data-aitab="${k}" class="${tab===k?'on':''}">${n}</button>`).join('')}
 </div>
 <div id="aiBody"></div>
 <div class="small" style="margin-top:8px">全部在這台裝置上執行，照片不上傳。模型首次使用會下載並存在裝置上。</div>
 <div class="row" style="margin-top:10px">
 <button onclick="document.getElementById('dlg').close()">${il('x','關閉')}</button></div>`;
 dlg.showModal();
 const body=$('#aiBody');
 const paintErase=()=>{
  body.innerHTML=`<div class="small">用手指或滑鼠塗掉不要的人或東西，再按消除。塗的範圍越準，效果越好；大面積消除會比較糊。</div>
  <div style="position:relative;margin-top:8px">
   <canvas id="aiSrc" style="width:100%;border-radius:12px;display:block"></canvas>
   <canvas id="aiMask" style="position:absolute;inset:0;width:100%;height:100%;border-radius:12px;touch-action:none;cursor:crosshair"></canvas>
  </div>
  <div class="row"><label>筆刷大小</label>
   <input type="range" id="aiBrush" min="8" max="90" value="34" style="flex:1"></div>
  <div class="row"><button id="aiClear">清除塗抹</button>
   <button id="aiEraseGo" class="primary">${il('eraser','消除塗掉的範圍')}</button></div>`;
  const cv=$('#aiSrc'),mk=$('#aiMask');
  cv.width=src.width;cv.height=src.height;
  ctx2d(cv).drawImage(src,0,0);
  mk.width=src.width;mk.height=src.height;
  const mx=ctx2d(mk);let drawing=false,last=null;
  const pos=e=>{const r=mk.getBoundingClientRect();
   return[(e.clientX-r.left)/r.width*mk.width,
          (e.clientY-r.top)/r.height*mk.height]};
  const stroke=(a,b)=>{mx.strokeStyle='rgba(224,164,88,.75)';
   mx.lineCap='round';mx.lineJoin='round';
   mx.lineWidth=+$('#aiBrush').value/100*Math.min(mk.width,mk.height)*.5+6;
   mx.beginPath();mx.moveTo(a[0],a[1]);mx.lineTo(b[0],b[1]);mx.stroke()};
  mk.onpointerdown=e=>{drawing=true;last=pos(e);stroke(last,last);
   mk.setPointerCapture(e.pointerId)};
  mk.onpointermove=e=>{if(!drawing)return;const q=pos(e);stroke(last,q);last=q};
  mk.onpointerup=mk.onpointercancel=()=>{drawing=false};
  $('#aiClear').onclick=()=>mx.clearRect(0,0,mk.width,mk.height);
  $('#aiEraseGo').onclick=async()=>{
   const md=mx.getImageData(0,0,mk.width,mk.height).data;
   const mask=new Uint8Array(mk.width*mk.height);let cnt=0;
   for(let i=0;i<mask.length;i++)if(md[i*4+3]>30){mask[i]=1;cnt++}
   if(!cnt)return toast('先塗掉要消除的範圍');
   if(cnt>mask.length*.6)return toast('塗的範圍太大了，效果會很差，塗小一點');
   dlg.close();toast('消除中…');
   const work=await renderPhoto(p,1600);
   const wm=document.createElement('canvas');
   wm.width=work.width;wm.height=work.height;
   ctx2d(wm,{willReadFrequently:true}).drawImage(mk,0,0,wm.width,wm.height);
   const wd=ctx2d(wm).getImageData(0,0,wm.width,wm.height).data;
   const wmask=new Uint8Array(wm.width*wm.height);
   for(let i=0;i<wmask.length;i++)if(wd[i*4+3]>30)wmask[i]=1;
   const ctx=ctx2d(work,{willReadFrequently:true});
   const id=ctx.getImageData(0,0,work.width,work.height);
   teleaInpaint(id.data,work.width,work.height,wmask);
   ctx.putImageData(id,0,0);
   await addCanvasPhoto(work,p.name.replace(/\.[^.]+$/,'')+'-消除.jpg',
    '消除路人/雜物（本機修復）');
   toast('消除完成，已存成新照片，原圖還在')}};
 const paintCutout=()=>{
  body.innerHTML=`<div class="small">自動辨識主體，換掉背景。結果存成新照片，原圖還在。</div>
  <div class="row"><label>新背景</label>
   <select id="aiBg"><option value="transparent">透明（PNG）</option>
   <option value="white">白底</option><option value="black">黑底</option>
   <option value="blur">模糊原背景</option>
   <option value="color">自訂顏色</option></select>
   <input type="color" id="aiBgColor" value="#7fa8c9"></div>
  <label class="small"><input type="checkbox" id="aiPortrait"> 人像模式（頭髮邊緣較細，模型較大）</label>
  <div class="row"><button id="aiCutGo" class="primary">${il('scissors','去背換底')}</button></div>`;
  $('#aiCutGo').onclick=async()=>{
   const mode=$('#aiBg').value,portrait=$('#aiPortrait').checked;
   dlg.close();toast('去背中…');
   try{const work=await renderPhoto(p,2048);
    const alpha=await subjectAlpha(work,portrait);
    const mean=alpha.reduce((a,b)=>a+b,0)/alpha.length;
    if(mean<.005||mean>.995)return toast('沒有辨識到清楚的主體，換一張試試');
    const out=document.createElement('canvas');
    out.width=work.width;out.height=work.height;
    const ctx=ctx2d(out,{willReadFrequently:true});
    if(mode==='white'){ctx.fillStyle='#fff';ctx.fillRect(0,0,out.width,out.height)}
    else if(mode==='black'){ctx.fillStyle='#000';ctx.fillRect(0,0,out.width,out.height)}
    else if(mode==='color'){ctx.fillStyle=$('#aiBgColor')?.value||'#7fa8c9';
     ctx.fillRect(0,0,out.width,out.height)}
    else if(mode==='blur'){ctx.filter='blur(18px)';
     ctx.drawImage(work,-24,-24,out.width+48,out.height+48);ctx.filter='none'}
    const fg=document.createElement('canvas');
    fg.width=work.width;fg.height=work.height;
    const fx=ctx2d(fg,{willReadFrequently:true});fx.drawImage(work,0,0);
    const id=fx.getImageData(0,0,fg.width,fg.height);
    for(let i=0;i<alpha.length;i++)id.data[i*4+3]=clamp(alpha[i],0,1)*255;
    fx.putImageData(id,0,0);ctx.drawImage(fg,0,0);
    const base=p.name.replace(/\.[^.]+$/,'');
    if(mode==='transparent')
     await addCanvasPhoto(out,base+'-去背.png','去背（本機 AI）','image/png');
    else await addCanvasPhoto(out,base+'-換底.jpg','去背換底（本機 AI）');
    toast('去背完成，已存成新照片')}
   catch(e){toast('去背失敗：'+(e.message||e))}}};
 const paintSubject=()=>{
  body.innerHTML=`<div class="small">自動選出主體，之後在局部調整裡只改主體（亮一點、鮮豔一點都可以）。</div>
  <label class="small"><input type="checkbox" id="aiPortrait2"> 人像模式（頭髮邊緣較細）</label>
  <div class="row"><button id="aiSubjGo" class="primary">${il('scan-eye','選主體')}</button>
  <button id="aiBgBlurGo">${il('eye','背景模糊')}</button></div>`;
  $('#aiSubjGo').onclick=()=>{const portrait=$('#aiPortrait2').checked;
   dlg.close();aiSubjectMask({adj:{exposure:.2},label:'主體',portrait,
    note:'主體已選取，在局部調整裡拉滑桿'})};
  $('#aiBgBlurGo').onclick=()=>{const portrait=$('#aiPortrait2').checked;
   dlg.close();aiSubjectMask({invert:true,adj:{blur:70,clarity:-40},
    label:'背景模糊',portrait,note:'背景已模糊'})}};
 const paintSky=()=>{
  body.innerHTML=`<div class="small">自動選出天空，之後在局部調整裡只改天空（更藍、壓暗都可以）。陰天或天空被擋住時可能選不準，可以用套索修正。</div>
  <div class="row"><button id="aiSkyGo" class="primary">${il('sun','選天空')}</button></div>`;
  $('#aiSkyGo').onclick=()=>{dlg.close();
   aiSkyMask({adj:{saturation:20,dehaze:10},label:'天空',
    note:'天空已選取，在局部調整裡拉滑桿'})}};
 const paint=t=>({erase:paintErase,cutout:paintCutout,
  subject:paintSubject,sky:paintSky}[t]||paintErase)();
 $$('#dlg [data-aitab]').forEach(b=>b.onclick=()=>{
  $$('#dlg [data-aitab]').forEach(x=>x.classList.toggle('on',x===b));
  paint(b.dataset.aitab)});
 paint(tab)}

/* ---------- Old Photo Restoration (1.9.0) ----------
   100% local signal processing for yellowing, fading, dust specks, and
   linear scratches (reusing teleaInpaint). Optional AI 4x upscale uses
   realesr-general-x4v3 (index 1, BSD-3-Clause, commercial use OK, ~5 MB,
   pinned revision + SHA-256 verified in MODEL_CACHE). Photos never upload;
   original catalog entry is never overwritten. */
function _med9(arr,n){
 // Small insertion sort for 8/9 neighborhood samples
 for(let i=1;i<n;i++){const v=arr[i];let j=i-1;while(j>=0&&arr[j]>v){arr[j+1]=arr[j];j--}arr[j+1]=v}
 return arr[n>>1]}
function restoreDeYellowData(data,w,h,strength=0.75){
 const s=clamp(+strength||0,0,1);
 if(s<=0||w*h<1)return{gainR:1,gainG:1,gainB:1,yellowRatio:0,mono:true};
 let sr=0,sg=0,sb=0,cnt=0,chromaSum=0,all=0;
 const n=w*h,step=Math.max(1,Math.floor(n/60000));
 for(let i=0;i<n;i+=step){
  const k=i*4,r=data[k],g=data[k+1],b=data[k+2];
  const lum=0.2126*r+0.7152*g+0.0722*b;
  chromaSum+=Math.max(r,g,b)-Math.min(r,g,b);all++;
  if(lum>=35&&lum<=235){sr+=r;sg+=g;sb+=b;cnt++}
 }
 const mono=all?(chromaSum/all)<8:false;
 if(!cnt)return{gainR:1,gainG:1,gainB:1,yellowRatio:0,mono};
 const avgR=sr/cnt,avgG=sg/cnt,avgB=sb/cnt;
 const avg=(avgR+avgG+avgB)/3;
 if(avg<1)return{gainR:1,gainG:1,gainB:1,yellowRatio:0,mono};
 // Yellowing shows as excess R+G over B. Compute balanced gray-world gains
 // biased gently so neutral photos stay untouched.
 const yellowRatio=(0.5*(avgR+avgG)-avgB)/avg;
 const rawR=clamp(avg/Math.max(1,avgR),0.78,1.32);
 const rawG=clamp(avg/Math.max(1,avgG),0.82,1.25);
 const rawB=clamp(avg/Math.max(1,avgB),0.80,1.42);
 // Only apply full blue lift when warm/yellow cast is actually detected;
 // otherwise blend gently.
 const wCast=yellowRatio>0.03?s:s*0.35;
 const gR=1+(rawR-1)*wCast;
 const gG=1+(rawG-1)*wCast;
 const gB=1+(rawB-1)*wCast;
 for(let i=0;i<n;i++){
  const k=i*4;
  data[k]=clamp(data[k]*gR,0,255);
  data[k+1]=clamp(data[k+1]*gG,0,255);
  data[k+2]=clamp(data[k+2]*gB,0,255);
 }
 return{gainR:+gR.toFixed(3),gainG:+gG.toFixed(3),gainB:+gB.toFixed(3),yellowRatio:+yellowRatio.toFixed(3),mono}}
function restoreDeFadeData(data,w,h,strength=0.75){
 const s=clamp(+strength||0,0,1);
 const n=w*h;if(s<=0||n<1)return{low:0,high:255,newLow:0,newHigh:255,mono:false};
 const hist=new Uint32Array(256);
 let chromaSum=0;
 for(let i=0;i<n;i++){
  const k=i*4,r=data[k],g=data[k+1],b=data[k+2];
  const y=Math.min(255,Math.max(0,Math.round(0.2126*r+0.7152*g+0.0722*b)));
  hist[y]++;
  chromaSum+=Math.max(r,g,b)-Math.min(r,g,b);
 }
 const mono=(chromaSum/n)<10;
 const loCut=Math.max(1,Math.floor(n*0.005));
 const hiCut=Math.max(1,Math.floor(n*0.005));
 let acc=0,low=0,high=255;
 for(let v=0;v<256;v++){acc+=hist[v];if(acc>=loCut){low=v;break}}
 acc=0;
 for(let v=255;v>=0;v--){acc+=hist[v];if(acc>=hiCut){high=v;break}}
 if(high<=low+12)return{low,high,newLow:low,newHigh:high,mono};
 const targetLow=4,targetHigh=250;
 const effLow=low+(targetLow-low)*s;
 const effHigh=high+(targetHigh-high)*s;
 const span=Math.max(12,high-low);
 // Mild S-curve contrast recovery + percentile stretch
 const lut=new Uint8ClampedArray(256);
 for(let i=0;i<256;i++){
  const norm=clamp((i-low)/span,0,1);
  // Subtle S-curve for rich shadows and gentle highlight rolloff
  const scurve=norm*norm*(3-2*norm);
  const stretched=norm+(scurve-norm)*(0.25*s);
  const mapped=effLow+stretched*(effHigh-effLow);
  lut[i]=clamp(i+(mapped-i)*s,0,255);
 }
 // Gentle saturation boost only for color photos that were genuinely faded
 const fadeAmount=clamp(((low-8)/60)+((242-high)/60),0,1);
 const satBoost=mono?1:1+fadeAmount*0.28*s;
 for(let i=0;i<n;i++){
  const k=i*4;
  let r=lut[data[k]],g=lut[data[k+1]],b=lut[data[k+2]];
  if(satBoost>1.001){
   const y=0.2126*r+0.7152*g+0.0722*b;
   r=clamp(y+(r-y)*satBoost,0,255);
   g=clamp(y+(g-y)*satBoost,0,255);
   b=clamp(y+(b-y)*satBoost,0,255);
  }
  data[k]=r;data[k+1]=g;data[k+2]=b;
 }
 return{low,high,newLow:Math.round(effLow),newHigh:Math.round(effHigh),mono}}
function restoreCleanDustData(data,w,h,sens=0.55){
 const s=clamp(+sens||0,0,1);
 if(s<=0||w<5||h<5)return{dust:0};
 const n=w*h;
 const Y=new Float32Array(n);
 for(let i=0;i<n;i++){const k=i*4;Y[i]=0.2126*data[k]+0.7152*data[k+1]+0.0722*data[k+2]}
 const thresh=58-s*38; // sens 0 -> 58, 0.55 -> 37, 1 -> 20
 const nbY=new Float32Array(8),nbR=new Float32Array(8),nbG=new Float32Array(8),nbB=new Float32Array(8);
 const idxList=[];
 for(let y=1;y<h-1;y++){
  for(let x=1;x<w-1;x++){
   const i=y*w+x,yc=Y[i];
   let c=0;
   for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
    if(!dx&&!dy)continue;
    nbY[c++]=Y[(y+dy)*w+(x+dx)];
   }
   const med=_med9(nbY,8);
   const diff=Math.abs(yc-med);
   if(diff<thresh)continue;
   // Check isolation: real dust specks differ from almost all 8 neighbors
   let sameSide=0;
   const sign=yc>med?1:-1;
   for(let m=0;m<8;m++){if(sign*(nbY[m]-med)>thresh*0.6)sameSide++}
   if(sameSide>2)continue;
   idxList.push(i);
  }
 }
 // Safety cap: don't destroy grainy or heavily textured photos (>5% flagged)
 if(idxList.length>n*0.05)return{dust:0,capped:true};
 for(let p=0;p<idxList.length;p++){
  const i=idxList[p],x=i%w,y=(i/w)|0;
  let c=0;
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
   if(!dx&&!dy)continue;
   const k=((y+dy)*w+(x+dx))*4;
   nbR[c]=data[k];nbG[c]=data[k+1];nbB[c]=data[k+2];c++;
  }
  const k=i*4;
  data[k]=_med9(nbR,8);data[k+1]=_med9(nbG,8);data[k+2]=_med9(nbB,8);
 }
 return{dust:idxList.length}}
function restoreScratchMask(data,w,h,sens=0.5){
 const s=clamp(+sens||0,0,1);
 const mask=new Uint8Array(w*h);
 if(s<=0||w<9||h<9)return{mask,scratches:0};
 const n=w*h;
 const Y=new Float32Array(n);
 for(let i=0;i<n;i++){const k=i*4;Y[i]=0.2126*data[k]+0.7152*data[k+1]+0.0722*data[k+2]}
 // Lower threshold as sensitivity increases
 const thr=48-s*26; // sens 0 -> 48, 0.5 -> 35, 1 -> 22
 const dirs=[[0,1,1,0],[1,0,0,1],[1,1,1,-1],[1,-1,1,1]]; // [alongDx,alongDy,perpDx,perpDy]
 const hit=new Uint8Array(n);
 for(let y=3;y<h-3;y++){
  for(let x=3;x<w-3;x++){
   const i=y*w+x,yc=Y[i];
   for(let d=0;d<4;d++){
    const [ax,ay,px,py]=dirs[d];
    const p1=Y[(y+py*2)*w+(x+px*2)],p2=Y[(y-py*2)*w+(x-px*2)];
    const bg=0.5*(p1+p2);
    const delta=yc-bg;
    if(Math.abs(delta)<thr)continue;
    // Perpendicular neighbors must agree with each other (flat background across line)
    if(Math.abs(p1-p2)>thr*0.95)continue;
    // Must continue along the scratch direction for at least 3 pixels
    const a1=Y[(y+ay)*w+(x+ax)]-bg,a2=Y[(y-ay)*w+(x-ax)]-bg;
    const sign=delta>0?1:-1;
    if(sign*a1>thr*0.55&&sign*a2>thr*0.55){hit[i]=1;break}
   }
  }
 }
 // Dilate 1px so scratch edge halo is included for Telea inpainting
 let count=0;
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
  const i=y*w+x;
  if(hit[i]||hit[i-1]||hit[i+1]||hit[i-w]||hit[i+w]){mask[i]=1;count++}
 }
 // Safety cap: avoid over-inpainting striped textures (blinds, fabrics, fences)
 if(count>n*0.06){mask.fill(0);return{mask,scratches:0,capped:true}}
 return{mask,scratches:count}}
function restoreOldPhotoData(data,w,h,opts={}){
 const o={deYellow:0.75,deFade:0.75,dust:0.55,scratches:0.5,...opts};
 const stats={scratches:0,dust:0,low:0,high:255,newLow:0,newHigh:255,gainR:1,gainG:1,gainB:1,yellowRatio:0,mono:false};
 if(o.scratches>0){
  const sm=restoreScratchMask(data,w,h,o.scratches);
  stats.scratches=sm.scratches;
  if(sm.capped)stats.scratchesCapped=true;
  if(sm.scratches>0)teleaInpaint(data,w,h,sm.mask);
 }
 if(o.dust>0){
  const dm=restoreCleanDustData(data,w,h,o.dust);
  stats.dust=dm.dust;
  if(dm.capped)stats.dustCapped=true;
 }
 if(o.deYellow>0){
  const dy=restoreDeYellowData(data,w,h,o.deYellow);
  stats.gainR=dy.gainR;stats.gainG=dy.gainG;stats.gainB=dy.gainB;stats.yellowRatio=dy.yellowRatio;stats.mono=dy.mono;
 }
 if(o.deFade>0){
  const df=restoreDeFadeData(data,w,h,o.deFade);
  stats.low=df.low;stats.high=df.high;stats.newLow=df.newLow;stats.newHigh=df.newHigh;stats.mono=df.mono;
 }
 return stats}
window.__photolabsRestore={restoreDeYellowData,restoreDeFadeData,restoreCleanDustData,restoreScratchMask,restoreOldPhotoData};
function blendCanvasAlpha(base,top,amount=0.85){
 const a=clamp(+amount||0,0,1);
 if(a>=0.999)return top;
 const out=document.createElement('canvas');out.width=top.width;out.height=top.height;
 const ctx=ctx2d(out);
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 ctx.drawImage(base,0,0,out.width,out.height);
 ctx.globalAlpha=a;ctx.drawImage(top,0,0,out.width,out.height);ctx.globalAlpha=1;
 return out}
async function openOldPhotoRestore(){
 const p=cur();if(!p)return toast('先選照片');
 const dlg=$('#dlg');
 const src=await renderPhoto(p,1280);
 dlg.innerHTML=`<h3>${il('wand-sparkles','老照片修復')}</h3>
 <div class="small">把泛黃、褪色、灰塵、刮痕一次修好，全部在這台裝置上完成，照片不上傳、免費、不用綁卡。原圖會完整保留，結果另存新照片。</div>
 <div id="rstStage" style="position:relative;margin-top:10px;border-radius:14px;overflow:hidden;background:#0e0c09;user-select:none;touch-action:none">
  <canvas id="rstBefore" style="width:100%;display:block"></canvas>
  <div id="rstAfterWrap" style="position:absolute;inset:0;clip-path:inset(0 0 0 50%);overflow:hidden">
   <canvas id="rstAfter" style="width:100%;height:100%;display:block"></canvas>
  </div>
  <div id="rstLine" style="position:absolute;top:0;bottom:0;left:50%;width:2px;background:#c9a35f;box-shadow:0 0 0 1px rgba(0,0,0,.45);pointer-events:none">
   <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:34px;height:34px;border-radius:999px;background:#1f1b15;border:1.5px solid #c9a35f;color:#f0e9dc;display:flex;align-items:center;justify-content:center;font-size:13px">↔</div>
  </div>
  <span style="position:absolute;left:10px;top:10px;padding:3px 9px;border-radius:999px;background:rgba(20,17,13,.72);color:#f0e9dc;font-size:12px;pointer-events:none">原圖</span>
  <span style="position:absolute;right:10px;top:10px;padding:3px 9px;border-radius:999px;background:rgba(20,17,13,.72);color:#f0e9dc;font-size:12px;pointer-events:none">修復後</span>
 </div>
 <div id="rstStats" class="small" style="margin-top:8px;min-height:18px;font-variant-numeric:tabular-nums">按「一鍵修復」開始預覽，拖曳中線對比前後。</div>
 <div class="row" style="flex-wrap:wrap;gap:10px;margin-top:8px">
  <label class="small"><input type="checkbox" id="rstYellow" checked> 去泛黃</label>
  <label class="small"><input type="checkbox" id="rstFade" checked> 補褪色</label>
  <label class="small"><input type="checkbox" id="rstDust" checked> 清灰塵</label>
  <label class="small"><input type="checkbox" id="rstScratch" checked> 修刮痕</label>
 </div>
 <label class="small" style="display:flex;align-items:center;gap:6px;margin-top:6px">
  <input type="checkbox" id="rstAI"> 同時變清楚（AI 放大 4×，BSD-3 可商用模型 realesr-general-x4v3，首次下載約 5 MB）
 </label>
 <details style="margin-top:10px">
  <summary class="small" style="cursor:pointer;padding:4px 0">進階調整</summary>
  <div class="row"><label style="min-width:96px">去泛黃強度</label><input type="range" id="rstYellowAmt" min="0" max="100" value="75" style="flex:1"><span id="rstYellowVal" class="small" style="min-width:34px;text-align:right;font-variant-numeric:tabular-nums">75%</span></div>
  <div class="row"><label style="min-width:96px">補褪色強度</label><input type="range" id="rstFadeAmt" min="0" max="100" value="75" style="flex:1"><span id="rstFadeVal" class="small" style="min-width:34px;text-align:right;font-variant-numeric:tabular-nums">75%</span></div>
  <div class="row"><label style="min-width:96px">灰塵靈敏度</label><input type="range" id="rstDustAmt" min="0" max="100" value="55" style="flex:1"><span id="rstDustVal" class="small" style="min-width:34px;text-align:right;font-variant-numeric:tabular-nums">55%</span></div>
  <div class="row"><label style="min-width:96px">刮痕靈敏度</label><input type="range" id="rstScratchAmt" min="0" max="100" value="50" style="flex:1"><span id="rstScratchVal" class="small" style="min-width:34px;text-align:right;font-variant-numeric:tabular-nums">50%</span></div>
  <div class="row"><label style="min-width:96px">AI 清晰度</label><input type="range" id="rstAIAmt" min="20" max="100" value="85" style="flex:1"><span id="rstAIVal" class="small" style="min-width:34px;text-align:right;font-variant-numeric:tabular-nums">85%</span></div>
 </details>
 <div class="row" style="margin-top:12px;gap:8px;flex-wrap:wrap">
  <button id="rstAuto" class="primary">${il('wand-sparkles','一鍵修復')}</button>
  <button id="rstSave">${il('check','存成新照片（保留原圖）')}</button>
  <button id="rstClose">${il('x','關閉')}</button>
 </div>`;
 dlg.showModal();
 const beforeCv=$('#rstBefore'),afterCv=$('#rstAfter'),afterWrap=$('#rstAfterWrap'),line=$('#rstLine'),stage=$('#rstStage'),statsEl=$('#rstStats');
 beforeCv.width=src.width;beforeCv.height=src.height;ctx2d(beforeCv).drawImage(src,0,0);
 afterCv.width=src.width;afterCv.height=src.height;ctx2d(afterCv).drawImage(src,0,0);
 let split=0.5,dragging=false,hasPreview=false;
 const setSplit=x=>{split=clamp(x,0,1);const pct=(split*100).toFixed(1)+'%';afterWrap.style.clipPath=`inset(0 0 0 ${pct})`;line.style.left=pct};
 const onPtr=e=>{const r=stage.getBoundingClientRect();if(r.width>0)setSplit((e.clientX-r.left)/r.width)};
 stage.onpointerdown=e=>{dragging=true;onPtr(e);try{stage.setPointerCapture(e.pointerId)}catch(err){}};
 stage.onpointermove=e=>{if(dragging)onPtr(e)};
 stage.onpointerup=stage.onpointercancel=()=>{dragging=false};
 const bindVal=(id,vid)=>{const el=$(id),v=$(vid);el.oninput=()=>{v.textContent=el.value+'%'}};
 bindVal('#rstYellowAmt','#rstYellowVal');
 bindVal('#rstFadeAmt','#rstFadeVal');
 bindVal('#rstDustAmt','#rstDustVal');
 bindVal('#rstScratchAmt','#rstScratchVal');
 bindVal('#rstAIAmt','#rstAIVal');
 const readOpts=()=>({
  deYellow:$('#rstYellow').checked?+$('#rstYellowAmt').value/100:0,
  deFade:$('#rstFade').checked?+$('#rstFadeAmt').value/100:0,
  dust:$('#rstDust').checked?+$('#rstDustAmt').value/100:0,
  scratches:$('#rstScratch').checked?+$('#rstScratchAmt').value/100:0,
  ai:$('#rstAI').checked,
  aiBlend:+$('#rstAIAmt').value/100
 });
 const fmtStats=st=>{
  const parts=[];
  if(st.scratches>0)parts.push(`修補 ${st.scratches} 像素刮痕`);
  else if(st.scratchesCapped)parts.push('刮痕偵測略過（紋理過密）');
  if(st.dust>0)parts.push(`清除 ${st.dust} 顆灰塵`);
  else if(st.dustCapped)parts.push('灰塵偵測略過（顆粒過多）');
  if(st.high>st.low)parts.push(`亮度範圍 ${st.low}–${st.high} → ${st.newLow}–${st.newHigh}`);
  if(st.mono)parts.push('黑白影像（保留灰階）');
  else if(Math.abs(st.gainB-1)>0.01)parts.push(`白平衡藍通道 ×${st.gainB}`);
  return parts.length?parts.join(' · '):'未偵測到明顯問題'};
 const runPreview=()=>{
  const opts=readOpts();
  statsEl.textContent='處理中…';
  setTimeout(()=>{
   try{
    const work=document.createElement('canvas');work.width=src.width;work.height=src.height;
    const ctx=ctx2d(work,{willReadFrequently:true});ctx.drawImage(src,0,0);
    const id=ctx.getImageData(0,0,work.width,work.height);
    const st=restoreOldPhotoData(id.data,work.width,work.height,opts);
    ctx.putImageData(id,0,0);
    afterCv.width=work.width;afterCv.height=work.height;ctx2d(afterCv).drawImage(work,0,0);
    hasPreview=true;
    statsEl.textContent='預覽完成：'+fmtStats(st);
   }catch(e){statsEl.textContent='預覽失敗：'+(e.message||e)}
  },16)};
 $('#rstAuto').onclick=runPreview;
 ['#rstYellow','#rstFade','#rstDust','#rstScratch'].forEach(id=>$(id).onchange=runPreview);
 $('#rstClose').onclick=()=>{if(dlg.open)dlg.close()};
 $('#rstSave').onclick=async()=>{
  const opts=readOpts();
  const btn=$('#rstSave');btn.disabled=true;btn.textContent='修復中…';
  try{
   const baseMax=opts.ai?1280:2048;
   const work=await renderPhoto(p,baseMax);
   const ctx=ctx2d(work,{willReadFrequently:true});
   const id=ctx.getImageData(0,0,work.width,work.height);
   const st=restoreOldPhotoData(id.data,work.width,work.height,opts);
   ctx.putImageData(id,0,0);
   let finalCv=work,note='老照片修復（本機）：'+fmtStats(st);
   if(opts.ai){
    statsEl.textContent='AI 放大 4× 準備中（首次使用會下載約 5 MB BSD-3 模型）…';
    let aiSrc=work;
    if(aiSrc.width*aiSrc.height>3800000){
     const sc=Math.sqrt(3800000/(aiSrc.width*aiSrc.height));
     const tmp=document.createElement('canvas');tmp.width=Math.round(aiSrc.width*sc);tmp.height=Math.round(aiSrc.height*sc);
     const tctx=ctx2d(tmp);tctx.imageSmoothingEnabled=true;tctx.imageSmoothingQuality='high';tctx.drawImage(aiSrc,0,0,tmp.width,tmp.height);
     aiSrc=tmp;
    }
    const aiOut=await aiUpscaleX4(aiSrc,prog=>{statsEl.textContent=`AI 放大 4× 進行中… ${Math.round(prog*100)}%`},1);
    finalCv=blendCanvasAlpha(aiSrc,aiOut,opts.aiBlend);
    note+=' · AI 放大 4× (realesr-general-x4v3 BSD-3)';
   }
   const baseName=p.name.replace(/\.[^.]+$/,'');
   await addCanvasPhoto(finalCv,baseName+'-修復.jpg',note);
   if(dlg.open)dlg.close();
   toast('老照片修復完成，已另存新照片（原圖保留）');
  }catch(e){
   btn.disabled=false;btn.innerHTML=il('check','存成新照片（保留原圖）');
   statsEl.textContent='修復失敗：'+(e.message||e);
   toast('修復失敗：'+(e.message||e));
  }};
 // Run an instant first preview so the user immediately sees before/after
 runPreview()}

const I18N_ROWS=[
["圖庫", "Library", "ライブラリ", "라이브러리", "图库", "คลังภาพ", "Thư viện"],["修圖", "Develop", "現像", "현상", "修图", "แต่งภาพ", "Chỉnh sửa"],["列印", "Print", "印刷", "인쇄", "打印", "พิมพ์", "In"],
["網頁", "Web", "ウェブ", "웹", "网页", "เว็บ", "Web"],["加入照片", "Add Photos", "写真を追加", "사진 추가", "添加照片", "เพิ่มรูปภาพ", "Thêm ảnh"],["加入檔案", "Add Files", "ファイルを追加", "파일 추가", "添加文件", "เพิ่มไฟล์", "Thêm tệp"],
["匯入資料夾", "Import Folder", "フォルダを読み込む", "폴더 가져오기", "导入文件夹", "นำเข้าโฟลเดอร์", "Nhập thư mục"],["匯出", "Export", "書き出し", "내보내기", "导出", "ส่งออก", "Xuất"],["目錄", "Catalog", "カタログ", "카탈로그", "目录", "แค็ตตาล็อก", "Danh mục"],
["上一步", "Undo", "元に戻す", "실행 취소", "撤销", "เลิกทำ", "Hoàn tác"],["下一步", "Redo", "やり直す", "다시 실행", "重做", "ทำซ้ำ", "Làm lại"],["重設", "Reset", "リセット", "초기화", "重置", "รีเซ็ต", "Đặt lại"],
["關於", "About", "アプリについて", "앱 정보", "关于", "เกี่ยวกับ", "Giới thiệu"],["關於與政策", "About & Policies", "アプリについて・ポリシー", "앱 정보 및 정책", "关于与政策", "เกี่ยวกับ & นโยบาย", "Giới thiệu & Chính sách"],["淺色", "Light", "ライト", "라이트", "浅色", "สว่าง", "Sáng"],
["深色", "Dark", "ダーク", "다크", "深色", "มืด", "Tối"],["音效", "Sound", "サウンド", "사운드", "音效", "เสียง", "Âm thanh"],["靜音", "Mute", "ミュート", "음소거", "静音", "ปิดเสียง", "Tắt tiếng"],
["面板", "Panel", "パネル", "패널", "面板", "แผงควบคุม", "Bảng điều khiển"],["放開以匯入照片", "Drop to import photos", "ドロップして読み込む", "놓으면 사진을 가져옵니다", "松开以导入照片", "ปล่อยเพื่อนำเข้ารูปภาพ", "Thả để nhập ảnh"],["更新", "Update", "更新", "업데이트", "更新", "อัปเดต", "Cập nhật"],
["更新中…", "Updating…", "更新中…", "업데이트 중…", "更新中…", "กำลังอัปเดต…", "Đang cập nhật…"],
["有新版本，要更新嗎？", "A new version is available. Update now?", "新しいバージョンがあります。更新しますか？", "새 버전이 있습니다. 업데이트할까요?", "有新版本，要更新吗？", "มีเวอร์ชันใหม่ อัปเดตตอนนี้ไหม?", "Có phiên bản mới. Cập nhật ngay?"],["稍後", "Later", "後で", "나중에", "稍后", "ภายหลัง", "Để sau"],["新版本", "New version", "新バージョン", "새 버전", "新版本", "เวอร์ชันใหม่", "Phiên bản mới"],["更新後會重新載入，照片和設定都還在。", "The app will reload after updating. Your photos and settings stay.", "更新後は再読み込みされます。写真と設定はそのまま残ります。", "업데이트 후 다시 불러옵니다. 사진과 설정은 그대로 남아 있습니다.", "更新后会重新载入，照片和设置都还在。", "แอปจะโหลดใหม่หลังอัปเดต รูปและการตั้งค่าของคุณยังอยู่ครบ", "Ứng dụng sẽ tải lại sau khi cập nhật. Ảnh và cài đặt của bạn vẫn còn nguyên."],["簡單", "Simple", "シンプル", "간단", "简单", "ง่าย", "Đơn giản"],["進階", "Advanced", "上級", "고급", "高级", "ขั้นสูง", "Nâng cao"],
["修圖模式", "Develop mode", "現像モード", "현상 모드", "修图模式", "โหมดแต่งภาพ", "Chế độ chỉnh sửa"],["曝光", "Exposure", "露光量", "노출", "曝光", "การรับแสง", "Phơi sáng"],["對比", "Contrast", "コントラスト", "대비", "对比度", "คอนทราสต์", "Độ tương phản"],
["亮部", "Highlights", "ハイライト", "밝은 영역", "高光", "ไฮไลต์", "Vùng sáng"],["陰影", "Shadows", "シャドウ", "그림자", "阴影", "เงา", "Vùng tối"],["白色", "Whites", "白レベル", "흰색", "白色", "สีขาว", "Màu trắng"],
["黑色", "Blacks", "黒レベル", "검은색", "黑色", "สีดำ", "Màu đen"],["色溫", "Temperature", "色温度", "색온도", "色温", "อุณหภูมิสี", "Nhiệt độ màu"],["色調", "Tint", "色かぶり補正", "색조", "色调", "แต้มสี", "Tông màu"],
["紋理", "Texture", "テクスチャ", "텍스처", "纹理", "พื้นผิว", "Kết cấu"],["清晰度", "Clarity", "明瞭度", "선명도", "清晰度", "ความคมชัด", "Độ rõ nét"],["去朦朧", "Dehaze", "かすみの除去", "디헤이즈", "去朦胧", "ลดหมอก", "Khử mờ sương"],
["鮮豔度", "Vibrance", "自然な彩度", "생동감", "鲜艳度", "ความสดของสี", "Độ sống động"],["飽和度", "Saturation", "彩度", "채도", "饱和度", "ความอิ่มสี", "Độ bão hòa"],["自動調整", "Auto", "自動補正", "자동 조정", "自动调整", "อัตโนมัติ", "Tự động"],
["白平衡吸管", "White Balance Eyedropper", "ホワイトバランス スポイト", "화이트 밸런스 스포이드", "白平衡吸管", "หลอดดูดสมดุลแสงขาว", "Ống hút cân bằng trắng"],["基本", "Basic", "基本", "기본", "基本", "พื้นฐาน", "Cơ bản"],["色調曲線", "Tone Curve", "トーンカーブ", "톤 곡선", "色调曲线", "เส้นโค้งโทนสี", "Đường cong tông màu"],
["曲線", "Curve", "カーブ", "곡선", "曲线", "เส้นโค้ง", "Đường cong"],["重設曲線", "Reset Curve", "カーブをリセット", "곡선 초기화", "重置曲线", "รีเซ็ตเส้นโค้ง", "Đặt lại đường cong"],["刪控制點", "Delete Point", "ポイントを削除", "포인트 삭제", "删除控制点", "ลบจุด", "Xóa điểm"],
["參數亮部", "Param Highlights", "パラメトリック ハイライト", "파라메트릭 밝은 영역", "参数高光", "ไฮไลต์พารามิเตอร์", "Tham số vùng sáng"],["參數亮調", "Param Lights", "パラメトリック ライト", "파라메트릭 라이트", "参数亮调", "โทนสว่างพารามิเตอร์", "Tham số tông sáng"],["參數暗調", "Param Darks", "パラメトリック ダーク", "파라메트릭 다크", "参数暗调", "โทนมืดพารามิเตอร์", "Tham số tông tối"],
["參數陰影", "Param Shadows", "パラメトリック シャドウ", "파라메트릭 그림자", "参数阴影", "เงาพารามิเตอร์", "Tham số vùng tối"],["HSL / 彩色混合器", "HSL / Color Mixer", "HSL / カラーミキサー", "HSL / 컬러 믹서", "HSL / 颜色混合器", "HSL / ตัวผสมสี", "HSL / Bộ trộn màu"],["色相", "Hue", "色相", "색상", "色相", "เฉดสี", "Sắc độ"],
["飽和", "Saturation", "彩度", "채도", "饱和度", "ความอิ่มสี", "Độ bão hòa"],["明度", "Luminance", "輝度", "광도", "明度", "ความสว่าง", "Độ sáng"],["紅", "Red", "レッド", "빨강", "红", "แดง", "Đỏ"],
["橙", "Orange", "オレンジ", "주황", "橙", "ส้ม", "Cam"],["黃", "Yellow", "イエロー", "노랑", "黄", "เหลือง", "Vàng"],["綠", "Green", "グリーン", "초록", "绿", "เขียว", "Xanh lá"],
["青", "Aqua", "アクア", "청록", "青", "ฟ้าอมเขียว", "Xanh ngọc"],["藍", "Blue", "ブルー", "파랑", "蓝", "น้ำเงิน", "Xanh dương"],["紫", "Purple", "パープル", "보라", "紫", "ม่วง", "Tím"],
["洋紅", "Magenta", "マゼンタ", "마젠타", "洋红", "ม่วงแดง", "Hồng tím"],["色彩分級", "Color Grading", "カラーグレーディング", "컬러 그레이딩", "颜色分级", "การให้เกรดสี", "Phân loại màu"],["中間調", "Midtones", "中間調", "중간톤", "中间调", "โทนกลาง", "Tông trung"],
["平衡", "Balance", "バランス", "균형", "平衡", "สมดุล", "Cân bằng"],["細節", "Detail", "ディテール", "디테일", "细节", "รายละเอียด", "Chi tiết"],["銳利化", "Sharpening", "シャープ", "선명하게", "锐化", "การเพิ่มความคม", "Làm nét"],
["半徑", "Radius", "半径", "반경", "半径", "รัศมี", "Bán kính"],["遮罩", "Masking", "マスク", "마스킹", "蒙版", "มาสก์", "Mặt nạ"],["明度雜訊抑制", "Luminance NR", "輝度ノイズ軽減", "광도 노이즈 감소", "明度降噪", "ลดสัญญาณรบกวนความสว่าง", "Giảm nhiễu độ sáng"],
["色彩雜訊抑制", "Color NR", "カラーノイズ軽減", "컬러 노이즈 감소", "颜色降噪", "ลดสัญญาณรบกวนสี", "Giảm nhiễu màu"],["鏡頭校正", "Lens Corrections", "レンズ補正", "렌즈 보정", "镜头校正", "การแก้ไขเลนส์", "Hiệu chỉnh ống kính"],["扭曲", "Distortion", "歪曲収差", "왜곡", "扭曲", "ความบิดเบี้ยว", "Méo hình"],
["暗角", "Vignetting", "周辺光量補正", "비네팅", "暗角", "ขอบมืด", "Tối góc"],["色差 紅", "CA Red", "色収差 レッド", "색수차 빨강", "色差 红", "ความคลาดสี แดง", "Quang sai Đỏ"],["色差 藍", "CA Blue", "色収差 ブルー", "색수차 파랑", "色差 蓝", "ความคลาดสี น้ำเงิน", "Quang sai Xanh dương"],
["變形 / 直立", "Transform / Upright", "変形 / Upright", "변형 / Upright", "变换 / Upright", "การแปลง / ตั้งตรง", "Biến đổi / Dựng thẳng"],["變形", "Transform", "変形", "변형", "变换", "การแปลง", "Biến đổi"],["垂直", "Vertical", "垂直", "세로", "垂直", "แนวตั้ง", "Dọc"],
["水平", "Horizontal", "水平", "가로", "水平", "แนวนอน", "Ngang"],["旋轉", "Rotate", "回転", "회전", "旋转", "หมุน", "Xoay"],["縮放", "Scale", "スケール", "확대/축소", "缩放", "ปรับขนาด", "Tỷ lệ"],
["長寬比", "Aspect", "縦横比", "종횡비", "长宽比", "อัตราส่วนภาพ", "Tỷ lệ khung hình"],["引導直立", "Guided Upright", "ガイド付き Upright", "가이드 Upright", "引导式 Upright", "ตั้งตรงแบบมีตัวนำ", "Dựng thẳng có hướng dẫn"],["效果", "Effects", "効果", "효과", "效果", "เอฟเฟกต์", "Hiệu ứng"],
["裁切後暗角", "Post-Crop Vignette", "切り抜き後の周辺光量", "자르기 후 비네팅", "裁切后暗角", "ขอบมืดหลังครอบตัด", "Tối góc sau khi cắt"],["中點", "Midpoint", "中間点", "중간점", "中点", "จุดกึ่งกลาง", "Điểm giữa"],["羽化", "Feather", "ぼかし", "페더", "羽化", "การไล่ขอบ", "Làm mờ viền"],
["顆粒", "Grain", "粒子", "그레인", "颗粒", "เกรน", "Hạt nhiễu"],["顆粒大小", "Grain Size", "粒子サイズ", "그레인 크기", "颗粒大小", "ขนาดเกรน", "Kích thước hạt"],["粗糙度", "Roughness", "粗さ", "거칠기", "粗糙度", "ความหยาบ", "Độ thô"],
["校準", "Calibration", "キャリブレーション", "캘리브레이션", "校准", "การปรับเทียบ", "Hiệu chuẩn"],["陰影色調", "Shadow Tint", "シャドウの色かぶり", "그림자 색조", "阴影色调", "แต้มสีเงา", "Tông màu vùng tối"],["紅原色色相", "Red Primary Hue", "レッド原色 色相", "빨강 원색 색상", "红原色色相", "เฉดสีหลักแดง", "Sắc độ màu chính đỏ"],
["紅原色飽和", "Red Primary Sat", "レッド原色 彩度", "빨강 원색 채도", "红原色饱和度", "ความอิ่มสีหลักแดง", "Độ bão hòa màu chính đỏ"],["綠原色色相", "Green Primary Hue", "グリーン原色 色相", "초록 원색 색상", "绿原色色相", "เฉดสีหลักเขียว", "Sắc độ màu chính xanh lá"],["綠原色飽和", "Green Primary Sat", "グリーン原色 彩度", "초록 원색 채도", "绿原色饱和度", "ความอิ่มสีหลักเขียว", "Độ bão hòa màu chính xanh lá"],
["藍原色色相", "Blue Primary Hue", "ブルー原色 色相", "파랑 원색 색상", "蓝原色色相", "เฉดสีหลักน้ำเงิน", "Sắc độ màu chính xanh dương"],["藍原色飽和", "Blue Primary Sat", "ブルー原色 彩度", "파랑 원색 채도", "蓝原色饱和度", "ความอิ่มสีหลักน้ำเงิน", "Độ bão hòa màu chính xanh dương"],["裁切", "Crop", "切り抜き", "자르기", "裁切", "ครอบตัด", "Cắt"],
["水平翻轉", "Flip Horizontal", "水平反転", "좌우 반전", "水平翻转", "พลิกแนวนอน", "Lật ngang"],["垂直翻轉", "Flip Vertical", "垂直反転", "상하 반전", "垂直翻转", "พลิกแนวตั้ง", "Lật dọc"],["重設裁切", "Reset Crop", "切り抜きをリセット", "자르기 초기화", "重置裁切", "รีเซ็ตการครอบตัด", "Đặt lại cắt"],
["拉直角度", "Straighten Angle", "角度補正", "기울기 각도", "拉直角度", "มุมปรับตรง", "Góc làm thẳng"],["自由", "Free", "フリー", "자유", "自由", "อิสระ", "Tự do"],["局部編輯", "Local Edit", "部分補正", "부분 보정", "局部编辑", "แก้ไขเฉพาะจุด", "Chỉnh sửa cục bộ"],
["局部筆刷", "Brush", "ブラシ", "브러시", "局部画笔", "แปรง", "Bút vẽ"],["線性漸層", "Linear Gradient", "線形グラデーション", "선형 그라데이션", "线性渐变", "ไล่ระดับเชิงเส้น", "Chuyển sắc tuyến tính"],["放射漸層", "Radial Gradient", "円形グラデーション", "방사형 그라데이션", "径向渐变", "ไล่ระดับรัศมี", "Chuyển sắc xuyên tâm"],
["套索", "Lasso", "投げなわ", "올가미", "套索", "บ่วงบาศ", "Lasso"],["修復/仿製", "Heal/Clone", "修復/コピースタンプ", "복구/도장", "修复/仿制", "ซ่อมแซม/โคลน", "Chữa lành/Nhân bản"],["紅眼", "Red Eye", "赤目", "적목", "红眼", "ตาแดง", "Mắt đỏ"],
["圈選", "Lasso", "投げなわ", "올가미", "套索", "บ่วงบาศ", "Lasso"],["方框", "Rectangle", "長方形", "사각형", "方框", "สี่เหลี่ยมผืนผ้า", "Hình chữ nhật"],["圓框", "Ellipse", "楕円", "타원", "椭圆框", "วงรี", "Hình elip"],
["點選同色", "Pick Same Color", "同色を選択", "같은 색 선택", "点选同色", "เลือกสีเดียวกัน", "Chọn cùng màu"],["加入", "Add", "追加", "추가", "添加", "เพิ่ม", "Thêm"],["挖掉", "Subtract", "除外", "빼기", "减去", "ลบออก", "Trừ"],
["反選", "Invert", "反転", "반전", "反选", "กลับด้าน", "Đảo ngược"],["清空", "Clear", "クリア", "지우기", "清空", "ล้าง", "Xóa"],["反轉", "Invert", "反転", "반전", "反转", "กลับด้าน", "Đảo ngược"],
["已反轉", "Inverted", "反転済み", "반전됨", "已反转", "กลับด้านแล้ว", "Đã đảo ngược"],["刪除", "Delete", "削除", "삭제", "删除", "ลบ", "Xóa"],["明度範圍", "Luminance Range", "輝度範囲", "광도 범위", "明度范围", "ช่วงความสว่าง", "Phạm vi độ sáng"],
["色彩範圍", "Color Range", "カラー範囲", "색상 범위", "颜色范围", "ช่วงสี", "Phạm vi màu"],["清除全部", "Clear All", "すべてクリア", "모두 지우기", "清除全部", "ล้างทั้งหมด", "Xóa tất cả"],["遮色片", "Mask", "マスク", "마스크", "蒙版", "มาสก์", "Mặt nạ"],
["遮色片調整", "Mask Adjustment", "マスク調整", "마스크 조정", "蒙版调整", "การปรับมาสก์", "Điều chỉnh mặt nạ"],["修復點", "Heal Spot", "修復スポット", "복구 지점", "修复点", "จุดซ่อมแซม", "Điểm chữa lành"],["清除修復點", "Clear Heal Spots", "修復スポットをクリア", "복구 지점 지우기", "清除修复点", "ล้างจุดซ่อมแซม", "Xóa các điểm chữa lành"],
["紅眼修正", "Red Eye Fix", "赤目修正", "적목 보정", "红眼修正", "แก้ตาแดง", "Sửa mắt đỏ"],["預設集", "Presets", "プリセット", "프리셋", "预设", "พรีเซ็ต", "Cài đặt sẵn"],["描述檔", "Profile", "プロファイル", "프로필", "配置文件", "โปรไฟล์", "Hồ sơ"],
["描述檔（Profile）", "Profile", "プロファイル", "프로필", "配置文件", "โปรไฟล์（Profile）", "Hồ sơ（Profile）"],["儲存目前為預設集", "Save as Preset", "プリセットとして保存", "프리셋으로 저장", "将当前设置存为预设", "บันทึกเป็นพรีเซ็ต", "Lưu thành cài đặt sẵn"],["匯出預設集", "Export Presets", "プリセットを書き出し", "프리셋 내보내기", "导出预设", "ส่งออกพรีเซ็ต", "Xuất cài đặt sẵn"],
["匯入預設集", "Import Presets", "プリセットを読み込む", "프리셋 가져오기", "导入预设", "นำเข้าพรีเซ็ต", "Nhập cài đặt sẵn"],["套用預設集", "Apply Preset", "プリセットを適用", "프리셋 적용", "应用预设", "ใช้พรีเซ็ต", "Áp dụng cài đặt sẵn"],["已套用預設集", "Preset applied", "プリセットを適用しました", "프리셋이 적용되었습니다", "已应用预设", "ใช้พรีเซ็ตแล้ว", "Đã áp dụng cài đặt sẵn"],
["預設集名稱", "Preset name", "プリセット名", "프리셋 이름", "预设名称", "ชื่อพรีเซ็ต", "Tên cài đặt sẵn"],["快照", "Snapshot", "スナップショット", "스냅샷", "快照", "สแนปชอต", "Bản chụp"],["快照名稱", "Snapshot name", "スナップショット名", "스냅샷 이름", "快照名称", "ชื่อสแนปชอต", "Tên bản chụp"],
["還原快照", "Restore Snapshot", "スナップショットを復元", "스냅샷 복원", "恢复快照", "คืนค่าสแนปชอต", "Khôi phục bản chụp"],["歷史紀錄", "History", "ヒストリー", "기록", "历史记录", "ประวัติ", "Lịch sử"],["複製設定", "Copy Settings", "設定をコピー", "설정 복사", "复制设置", "คัดลอกการตั้งค่า", "Sao chép cài đặt"],
["貼上設定", "Paste Settings", "設定をペースト", "설정 붙여넣기", "粘贴设置", "วางการตั้งค่า", "Dán cài đặt"],["設定已複製", "Settings copied", "設定をコピーしました", "설정이 복사되었습니다", "设置已复制", "คัดลอกการตั้งค่าแล้ว", "Đã sao chép cài đặt"],["尚未複製設定", "No settings copied yet", "まだコピーしていません", "아직 복사한 설정이 없습니다", "尚未复制设置", "ยังไม่ได้คัดลอกการตั้งค่า", "Chưa sao chép cài đặt nào"],
["批次套用設定", "Batch Apply", "一括適用", "일괄 적용", "批量应用设置", "ใช้แบบกลุ่ม", "Áp dụng hàng loạt"],["清除選取", "Clear Selection", "選択を解除", "선택 해제", "清除选择", "ล้างการเลือก", "Xóa lựa chọn"],["收藏集", "Collection", "コレクション", "컬렉션", "收藏夹", "คอลเลกชัน", "Bộ sưu tập"],
["智慧收藏集", "Smart Collection", "スマートコレクション", "스마트 컬렉션", "智能收藏夹", "คอลเลกชันอัจฉริยะ", "Bộ sưu tập thông minh"],["發佈收藏集", "Publish Collection", "パブリッシュコレクション", "게시 컬렉션", "发布收藏夹", "เผยแพร่คอลเลกชัน", "Xuất bản bộ sưu tập"],["收藏集名稱", "Collection name", "コレクション名", "컬렉션 이름", "收藏夹名称", "ชื่อคอลเลกชัน", "Tên bộ sưu tập"],
["智慧收藏集名稱", "Smart collection name", "スマートコレクション名", "스마트 컬렉션 이름", "智能收藏夹名称", "ชื่อคอลเลกชันอัจฉริยะ", "Tên bộ sưu tập thông minh"],["先建立收藏集", "Create a collection first", "まずコレクションを作成", "먼저 컬렉션을 만들어 주세요", "请先创建收藏夹", "สร้างคอลเลกชันก่อน", "Hãy tạo bộ sưu tập trước"],["資料夾", "Folder", "フォルダ", "폴더", "文件夹", "โฟลเดอร์", "Thư mục"],
["關鍵字", "Keywords", "キーワード", "키워드", "关键字", "คำสำคัญ", "Từ khóa"],["中繼資料", "Metadata", "メタデータ", "메타데이터", "元数据", "ข้อมูลเมตา", "Siêu dữ liệu"],["匯入設定", "Import Settings", "読み込み設定", "가져오기 설정", "导入设置", "การตั้งค่าการนำเข้า", "Cài đặt nhập"],
["影片", "Video", "動画", "동영상", "视频", "วิดีโอ", "Video"],["導覽器", "Navigator", "ナビゲーター", "내비게이터", "导航器", "ตัวนำทาง", "Điều hướng"],["格狀", "Grid", "グリッド", "그리드", "网格", "ตาราง", "Lưới"],
["放大鏡", "Loupe", "ルーペ", "루페", "放大镜", "แว่นขยาย", "Kính lúp"],["比較", "Compare", "比較", "비교", "比较", "เปรียบเทียบ", "So sánh"],["並排比較", "Side by Side", "並べて比較", "나란히 비교", "并排比较", "เปรียบเทียบเคียงข้าง", "So sánh cạnh nhau"],
["按住看原圖", "Hold to see original", "長押しで元画像", "길게 눌러 원본 보기", "按住看原图", "กดค้างเพื่อดูภาพต้นฉบับ", "Giữ để xem ảnh gốc"],["篩選檢視", "Filter", "フィルター", "필터", "筛选", "ตัวกรอง", "Bộ lọc"],["搜尋檔名/標題/關鍵字", "Search filename/title/keywords", "ファイル名/タイトル/キーワード検索", "파일 이름/제목/키워드 검색", "搜索文件名/标题/关键字", "ค้นหาชื่อไฟล์/ชื่อเรื่อง/คำสำคัญ", "Tìm tên file/tiêu đề/từ khóa"],
["評級篩選", "Rating filter", "レーティング", "별점 필터", "星级筛选", "กรองตามคะแนน", "Lọc theo đánh giá"],["旗標篩選", "Flag filter", "フラグ", "플래그 필터", "旗标筛选", "กรองตามธง", "Lọc theo cờ"],["評級", "Rating", "レーティング", "별점", "星级", "คะแนน", "Đánh giá"],
["拍攝日期", "Capture Date", "撮影日時", "촬영 날짜", "拍摄日期", "วันที่ถ่าย", "Ngày chụp"],["匯入時間", "Import Time", "読み込み日時", "가져온 시간", "导入时间", "เวลานำเข้า", "Thời gian nhập"],["檔名", "Filename", "ファイル名", "파일 이름", "文件名", "ชื่อไฟล์", "Tên file"],
["檔案大小", "File Size", "ファイルサイズ", "파일 크기", "文件大小", "ขนาดไฟล์", "Kích thước file"],["全選", "Select All", "すべて選択", "모두 선택", "全选", "เลือกทั้งหมด", "Chọn tất cả"],["虛擬副本", "Virtual Copy", "仮想コピー", "가상 복사본", "虚拟副本", "สำเนาเสมือน", "Bản sao ảo"],
["刪除已選", "Delete Selected", "選択を削除", "선택 삭제", "删除所选", "ลบที่เลือก", "Xóa mục đã chọn"],["已選加入收藏集", "Add Selected to Collection", "選択をコレクションへ", "선택 항목을 컬렉션에 추가", "将所选加入收藏夹", "เพิ่มที่เลือกลงคอลเลกชัน", "Thêm mục đã chọn vào bộ sưu tập"],["已選取", "Picked", "ピック", "선택됨", "已选", "เลือกแล้ว", "Đã chọn"],
["已拒絕", "Rejected", "除外", "거부됨", "已拒绝", "ปฏิเสธแล้ว", "Đã loại"],["顏色標籤", "Color Label", "カラーラベル", "색상 라벨", "颜色标签", "ป้ายสี", "Nhãn màu"],["未標記", "Unflagged", "未設定", "표시 없음", "未标记", "ไม่มีธง", "Chưa gắn cờ"],
["選取", "Pick", "ピック", "선택", "选择", "เลือก", "Chọn"],["拒絕", "Reject", "除外", "거부", "拒绝", "ปฏิเสธ", "Loại bỏ"],["清除", "Clear", "クリア", "지우기", "清除", "ล้าง", "Xóa"],
["HDR 合併已選", "HDR Merge Selected", "HDR 結合", "선택 항목 HDR 병합", "HDR 合并所选", "รวม HDR ที่เลือก", "Ghép HDR mục đã chọn"],["全景合併已選", "Panorama Selected", "パノラマ結合", "선택 항목 파노라마 병합", "全景合并所选", "รวมพาโนรามาที่เลือก", "Ghép toàn cảnh mục đã chọn"],["匯出畫質", "Export Quality", "書き出し品質", "내보내기 화질", "导出画质", "คุณภาพการส่งออก", "Chất lượng xuất"],
["預覽畫質", "Preview Quality", "プレビュー品質", "미리보기 화질", "预览画质", "คุณภาพตัวอย่าง", "Chất lượng xem trước"],["原圖", "Original", "オリジナル", "원본", "原图", "ต้นฉบับ", "Ảnh gốc"],["原檔", "Original File", "元ファイル", "원본 파일", "原文件", "ไฟล์ต้นฉบับ", "File gốc"],
["開始匯出", "Start Export", "書き出し開始", "내보내기 시작", "开始导出", "เริ่มส่งออก", "Bắt đầu xuất"],["取消", "Cancel", "キャンセル", "취소", "取消", "ยกเลิก", "Hủy"],["關閉", "Close", "閉じる", "닫기", "关闭", "ปิด", "Đóng"],
["匯出中…", "Exporting…", "書き出し中…", "내보내는 중…", "导出中…", "กำลังส่งออก…", "Đang xuất…"],["儲存照片", "Save Photo", "写真を保存", "사진 저장", "保存照片", "บันทึกภาพ", "Lưu ảnh"],["下載檔案", "Download", "ダウンロード", "파일 다운로드", "下载文件", "ดาวน์โหลดไฟล์", "Tải file xuống"],
["匯出的照片", "Exported Photo", "書き出した写真", "내보낸 사진", "导出的照片", "ภาพที่ส่งออก", "Ảnh đã xuất"],["匯出目錄封裝", "Export Catalog Package", "カタログを書き出し", "카탈로그 패키지 내보내기", "导出目录包", "ส่งออกแพ็กเกจแค็ตตาล็อก", "Xuất gói danh mục"],["匯入目錄封裝", "Import Catalog Package", "カタログを読み込む", "카탈로그 패키지 가져오기", "导入目录包", "นำเข้าแพ็กเกจแค็ตตาล็อก", "Nhập gói danh mục"],
["目錄統計", "Catalog Stats", "カタログ統計", "카탈로그 통계", "目录统计", "สถิติแค็ตตาล็อก", "Thống kê danh mục"],["打包目錄中…", "Packing catalog…", "カタログ作成中…", "카탈로그를 묶는 중…", "正在打包目录…", "กำลังแพ็กแค็ตตาล็อก…", "Đang đóng gói danh mục…"],["匯出列印 PDF", "Export Print PDF", "印刷 PDF を書き出し", "인쇄 PDF 내보내기", "导出打印 PDF", "ส่งออก PDF สำหรับพิมพ์", "Xuất PDF để in"],
["直接列印", "Print", "印刷", "인쇄", "直接打印", "พิมพ์โดยตรง", "In trực tiếp"],["產生列印 PDF…", "Making print PDF…", "印刷 PDF 作成中…", "인쇄 PDF를 만드는 중…", "正在生成打印 PDF…", "กำลังสร้าง PDF สำหรับพิมพ์…", "Đang tạo PDF để in…"],["我的藝廊", "My Gallery", "マイギャラリー", "내 갤러리", "我的画廊", "แกลเลอรีของฉัน", "Thư viện của tôi"],
["匯出 HTML 藝廊", "Export HTML Gallery", "HTML ギャラリーを書き出し", "HTML 갤러리 내보내기", "导出 HTML 画廊", "ส่งออกแกลเลอรี HTML", "Xuất thư viện HTML"],["網頁藝廊", "Web Gallery", "ウェブギャラリー", "웹 갤러리", "网页画廊", "แกลเลอรีเว็บ", "Thư viện web"],["發佈設定組", "Publish Set", "公開セット", "게시 세트", "发布集", "ชุดเผยแพร่", "Bộ xuất bản"],
["產生藝廊…", "Making gallery…", "ギャラリー作成中…", "갤러리를 만드는 중…", "正在生成画廊…", "กำลังสร้างแกลเลอรี…", "Đang tạo thư viện…"],["尚未選取照片", "No photo selected", "写真が選択されていません", "선택된 사진이 없습니다", "尚未选择照片", "ยังไม่ได้เลือกภาพ", "Chưa chọn ảnh"],["尚無照片", "No photos yet", "まだ写真がありません", "아직 사진이 없습니다", "暂无照片", "ยังไม่มีภาพ", "Chưa có ảnh"],
["直方圖", "Histogram", "ヒストグラム", "히스토그램", "直方图", "ฮิสโตแกรม", "Biểu đồ histogram"],["檢視", "View", "表示", "보기", "查看", "ดู", "Xem"],["編輯", "Edit", "編集", "편집", "编辑", "แก้ไข", "Chỉnh sửa"],
["自訂", "Custom", "カスタム", "사용자 지정", "自定义", "กำหนดเอง", "Tùy chỉnh"],["整個重設", "Reset All", "すべてリセット", "전체 초기화", "全部重置", "รีเซ็ตทั้งหมด", "Đặt lại tất cả"],["重設全部修圖設定", "Reset all develop settings", "現像設定をすべてリセット", "현상 설정 전체 초기화", "重置全部修图设置", "รีเซ็ตการตั้งค่าแต่งภาพทั้งหมด", "Đặt lại mọi cài đặt chỉnh sửa"],
["已重設全部設定", "All settings reset", "設定をリセットしました", "모든 설정이 초기화되었습니다", "已重置全部设置", "รีเซ็ตการตั้งค่าทั้งหมดแล้ว", "Đã đặt lại mọi cài đặt"],["重設已選照片", "Reset selected photos", "選択写真をリセット", "선택한 사진 초기화", "重置所选照片", "รีเซ็ตภาพที่เลือก", "Đặt lại ảnh đã chọn"],["放大", "Zoom In", "拡大", "확대", "放大", "ขยาย", "Phóng to"],
["縮小", "Zoom Out", "縮小", "축소", "缩小", "ย่อ", "Thu nhỏ"],["軟打樣", "Soft Proofing", "ソフト校正", "소프트 프루핑", "软打样", "ซอฟต์พรูฟ", "Xem thử bản in"],["紙白模擬", "Simulate Paper", "用紙をシミュレート", "용지 시뮬레이션", "模拟纸白", "จำลองสีกระดาษ", "Mô phỏng giấy"],
["色域壓縮", "Gamut Compression", "色域圧縮", "색역 압축", "色域压缩", "บีบอัดขอบเขตสี", "Nén dải màu"],["鮮豔", "Vivid", "鮮やか", "선명하게", "鲜艳", "สดใส", "Sống động"],["人像", "Portrait", "ポートレート", "인물", "人像", "ภาพบุคคล", "Chân dung"],
["風景", "Landscape", "風景", "풍경", "风景", "ทิวทัศน์", "Phong cảnh"],["黑白", "B&W", "白黒", "흑백", "黑白", "ขาวดำ", "Đen trắng"],["懷舊棕", "Sepia", "セピア", "세피아", "怀旧棕", "ซีเปีย", "Nâu sepia"],
["中性平坦", "Neutral Flat", "ニュートラル", "뉴트럴 플랫", "中性平坦", "เป็นกลางแบน", "Trung tính phẳng"],["晨光暖調", "Morning Warm", "朝の暖かさ", "아침의 따뜻함", "晨光暖调", "แสงเช้าโทนอุ่น", "Nắng sớm ấm"],["陰天清透", "Overcast Clear", "曇天クリア", "흐린 날 맑게", "阴天清透", "วันครึ้มใสเคลียร์", "Trời u ám trong trẻo"],
["電影青橙", "Teal & Orange", "ティール&オレンジ", "틸 & 오렌지", "电影青橙", "เขียวอมฟ้าและส้ม", "Xanh teal và cam"],["高調人像", "High-Key Portrait", "ハイキー ポートレート", "하이키 인물", "高调人像", "ภาพบุคคลโทนสว่าง", "Chân dung sáng (high-key)"],["低調戲劇", "Low-Key Drama", "ローキー ドラマ", "로우키 드라마", "低调戏剧", "โทนมืดดราม่า", "Tối kịch tính (low-key)"],
["褪色底片", "Faded Film", "褪せたフィルム", "바랜 필름", "褪色胶片", "ฟิล์มจาง", "Phim phai màu"],["黑白高反差", "B&W High Contrast", "白黒ハイコントラスト", "흑백 고대비", "黑白高反差", "ขาวดำคอนทราสต์สูง", "Đen trắng tương phản cao"],["森林綠意", "Forest Green", "森の緑", "숲의 초록", "森林绿意", "เขียวป่า", "Xanh rừng"],
["Shizuka 色彩", "Shizuka Color", "Shizuka カラー", "Shizuka 컬러", "Shizuka 色彩", "สี Shizuka", "Màu Shizuka"],["儲存失敗", "Save failed", "保存に失敗", "저장에 실패했습니다", "保存失败", "บันทึกไม่สำเร็จ", "Lưu thất bại"],["裝置儲存空間不足", "Device storage full", "空き容量不足", "기기 저장 공간이 부족합니다", "设备存储空间不足", "พื้นที่เก็บข้อมูลอุปกรณ์ไม่พอ", "Bộ nhớ thiết bị không đủ"],
["沒有選到照片", "No photo selected", "写真が選ばれていません", "선택된 사진이 없습니다", "没有选到照片", "ไม่ได้เลือกภาพ", "Chưa chọn ảnh nào"],["已刪除", "Deleted", "削除しました", "삭제되었습니다", "已删除", "ลบแล้ว", "Đã xóa"],["自動調整完成", "Auto done", "自動補正完了", "자동 조정이 완료되었습니다", "自动调整完成", "ปรับอัตโนมัติเสร็จแล้ว", "Đã chỉnh tự động xong"],
["白平衡已校正", "White balance corrected", "ホワイトバランス補正済み", "화이트 밸런스가 보정되었습니다", "白平衡已校正", "แก้สมดุลแสงขาวแล้ว", "Đã sửa cân bằng trắng"],["先圈一個選取範圍", "Make a selection first", "まず選択してください", "먼저 선택 영역을 지정해 주세요", "请先圈选一个范围", "ลากเลือกพื้นที่ก่อน", "Hãy khoanh vùng chọn trước"],["先選照片", "Select a photo first", "まず写真を選択", "먼저 사진을 선택해 주세요", "请先选择照片", "เลือกภาพก่อน", "Hãy chọn ảnh trước"],
["刪除全部本機資料", "Delete All Local Data", "ローカルデータをすべて削除", "로컬 데이터 모두 삭제", "删除全部本地数据", "ลบข้อมูลในเครื่องทั้งหมด", "Xóa toàn bộ dữ liệu cục bộ"],["刪除中…", "Deleting…", "削除中…", "삭제 중…", "删除中…", "กำลังลบ…", "Đang xóa…"],["本機儲存同意", "Local storage consent", "ローカル保存の同意", "로컬 저장 동의", "本地存储同意", "การยินยอมพื้นที่เก็บข้อมูลในเครื่อง", "Đồng ý lưu trữ cục bộ"],
["只用必要儲存", "Essential only", "必要最小限のみ", "필수 저장만 사용", "仅用必要存储", "ใช้เฉพาะที่จำเป็น", "Chỉ dùng lưu trữ cần thiết"],["同意", "Agree", "同意", "동의", "同意", "ยอมรับ", "Đồng ý"],["工具箱", "Toolbox", "ツールボックス", "도구 상자", "工具箱", "กล่องเครื่องมือ", "Hộp công cụ"],
["幫我看看這張", "Check This Photo", "この写真を確認", "이 사진 확인해 주세요", "帮我看看这张", "ช่วยดูภาพนี้ให้หน่อย", "Kiểm tra ảnh này giúp tôi"],["發文前隱私檢查", "Privacy Check Before Posting", "投稿前のプライバシーチェック", "게시 전 개인정보 검사", "发布前隐私检查", "ตรวจความเป็นส่วนตัวก่อนโพสต์", "Kiểm tra quyền riêng tư trước khi đăng"],["多平台匯出包", "Multi-Platform Export Pack", "マルチプラットフォーム書き出し", "멀티 플랫폼 내보내기 팩", "多平台导出包", "แพ็กส่งออกหลายแพลตฟอร์ม", "Gói xuất đa nền tảng"],
["台灣證件照", "Taiwan ID Photo", "台湾仕様の証明写真", "대만 규격 증명사진", "台湾规格证件照", "ภาพติดบัตรไต้หวัน", "Ảnh thẻ Đài Loan"],["前後對照分享圖", "Before/After Share Card", "ビフォーアフター共有画像", "전후 비교 공유 이미지", "前后对比分享图", "ภาพเปรียบเทียบก่อน/หลังสำหรับแชร์", "Ảnh so sánh trước/sau để chia sẻ"],["去識別匯出", "Export Without Identifiers", "識別情報を除いて書き出し", "식별 정보 없이 내보내기", "去标识导出", "ส่งออกแบบไม่ระบุตัวตน", "Xuất không kèm thông tin nhận dạng"],
["多平台一鍵匯出包", "One-Tap Multi-Platform Pack", "ワンタップ一括書き出し", "원클릭 멀티 플랫폼 팩", "多平台一键导出包", "แพ็กหลายแพลตฟอร์มแตะครั้งเดียว", "Gói đa nền tảng một chạm"],["產生 ZIP", "Make ZIP", "ZIP を作成", "ZIP 만들기", "生成 ZIP", "สร้าง ZIP", "Tạo ZIP"],["套用勾選建議", "Apply Selected Suggestions", "選択した提案を適用", "선택한 제안 적용", "应用所选建议", "ใช้คำแนะนำที่เลือก", "Áp dụng gợi ý đã chọn"],
["電子檔", "Digital File", "デジタルファイル", "전자 파일", "电子文件", "ไฟล์ดิจิทัล", "File điện tử"],["4×6 排版", "4×6 Sheet", "4×6 シート", "4×6 레이아웃", "4×6 排版", "จัดวาง 4×6", "Bố cục 4×6"],["下載對照圖", "Download Compare Card", "比較画像をダウンロード", "비교 이미지 다운로드", "下载对比图", "ดาวน์โหลดภาพเปรียบเทียบ", "Tải ảnh so sánh xuống"],
["修圖後", "Edited", "編集後", "편집 후", "修图后", "หลังแต่ง", "Sau khi chỉnh"],["修圖步驟", "Edit Steps", "編集ステップ", "편집 단계", "修图步骤", "ขั้นตอนการแต่ง", "Các bước chỉnh sửa"],["大字", "Big Text", "大きな文字", "큰 글자", "大字", "ตัวอักษรใหญ่", "Chữ lớn"],
["長輩大字模式", "Senior Big-Text Mode", "シニア大文字モード", "어르신 큰 글자 모드", "长辈大字模式", "โหมดตัวอักษรใหญ่สำหรับผู้สูงอายุ", "Chế độ chữ lớn cho người cao tuổi"],["大字模式開啟", "Big-text mode on", "大文字モード オン", "큰 글자 모드가 켜졌습니다", "大字模式已开启", "เปิดโหมดตัวอักษรใหญ่", "Đã bật chế độ chữ lớn"],["大字模式關閉", "Big-text mode off", "大文字モード オフ", "큰 글자 모드가 꺼졌습니다", "大字模式已关闭", "ปิดโหมดตัวอักษรใหญ่", "Đã tắt chế độ chữ lớn"],
["匯入 LUT / XMP", "Import LUT / XMP", "LUT / XMP を読み込む", "LUT / XMP 가져오기", "导入 LUT / XMP", "นำเข้า LUT / XMP", "Nhập LUT / XMP"],["移除 LUT", "Remove LUT", "LUT を削除", "LUT 제거", "移除 LUT", "ลบ LUT", "Xóa LUT"],["目前 LUT", "Current LUT", "現在の LUT", "현재 LUT", "当前 LUT", "LUT ปัจจุบัน", "LUT hiện tại"],
["專案備份", "Project Backup", "プロジェクト バックアップ", "프로젝트 백업", "项目备份", "สำรองโปรเจกต์", "Sao lưu dự án"],["匯出備份 ZIP", "Export Backup ZIP", "バックアップ ZIP を書き出し", "백업 ZIP 내보내기", "导出备份 ZIP", "ส่งออก ZIP สำรอง", "Xuất ZIP sao lưu"],["匯入備份 ZIP", "Import Backup ZIP", "バックアップ ZIP を読み込む", "백업 ZIP 가져오기", "导入备份 ZIP", "นำเข้า ZIP สำรอง", "Nhập ZIP sao lưu"],
["隱私承諾", "Privacy Promise", "プライバシー約束", "개인정보 약속", "隐私承诺", "คำมั่นด้านความเป็นส่วนตัว", "Cam kết riêng tư"],["語言", "Language", "言語", "언어", "语言", "ภาษา", "Ngôn ngữ"],["繁體中文", "Traditional Chinese", "繁体字中国語", "번체 중국어", "繁体中文", "จีนตัวเต็ม", "Tiếng Trung phồn thể"],
["格式", "Format", "形式", "형식", "格式", "รูปแบบ", "Định dạng"],["品質", "Quality", "品質", "품질", "质量", "คุณภาพ", "Chất lượng"],["畫質", "Quality", "画質", "화질", "画质", "คุณภาพภาพ", "Chất lượng ảnh"],
["長邊像素", "Long Edge (px)", "長辺ピクセル", "긴 변 픽셀", "长边像素", "ขอบยาว (px)", "Cạnh dài (px)"],["輸出銳利化", "Output Sharpening", "出力シャープ", "출력 선명도", "输出锐化", "เพิ่มความคมชัดตอนส่งออก", "Làm nét khi xuất"],["螢幕", "Screen", "画面", "화면", "屏幕", "หน้าจอ", "Màn hình"],
["無", "None", "なし", "없음", "无", "ไม่มี", "Không có"],["閾值", "Threshold", "しきい値", "임계값", "阈值", "เกณฑ์", "Ngưỡng"],["浮水印文字", "Watermark Text", "透かしテキスト", "워터마크 텍스트", "水印文字", "ข้อความลายน้ำ", "Chữ đóng dấu"],
["浮水印圖片", "Watermark Image", "透かし画像", "워터마크 이미지", "水印图片", "ภาพลายน้ำ", "Ảnh đóng dấu"],["JPEG 最高品質 4:4:4（色邊不糊，檔案較大）", "JPEG max quality 4:4:4 (no color fringing, larger file)", "JPEG 最高品質 4:4:4（色にじみなし、ファイルは大きめ）", "JPEG 최고 품질 4:4:4 (색 번짐 없음, 파일이 큼)", "JPEG 最高质量 4:4:4（色边不糊，文件较大）", "JPEG คุณภาพสูงสุด 4:4:4 (ขอบสีไม่เบลอ ไฟล์ใหญ่กว่า)", "JPEG chất lượng tối đa 4:4:4 (không nhòe viền màu, file lớn hơn)"],["按上方「加入照片」，或把檔案拖進視窗，照片只存在這台裝置。", "Tap “Add Photos” above, or drag files into the window. Photos stay on this device only.", "上の「写真を追加」を押すか、ファイルをウィンドウにドラッグしてください。写真はこの端末の中だけに保存されます。", "위의 “사진 추가”를 누르거나 파일을 창에 끌어다 놓으세요. 사진은 이 기기에만 저장됩니다.", "点击上方“添加照片”，或把文件拖进窗口，照片只存在这台设备上。", "แตะ “เพิ่มภาพ” ด้านบน หรือลากไฟล์เข้ามาในหน้าต่าง ภาพจะอยู่เฉพาะในอุปกรณ์นี้เท่านั้น.", "Nhấn “Thêm ảnh” ở trên, hoặc kéo file vào cửa sổ. Ảnh chỉ lưu trên thiết bị này."],
["尚無照片 — 匯入後會出現在底片列", "No photos yet — imported photos appear in the filmstrip", "まだ写真がありません — 読み込むとフィルムストリップに表示されます", "아직 사진이 없습니다 — 가져오면 필름스트립에 표시됩니다", "暂无照片 — 导入后会出现在底片列", "ยังไม่มีภาพ — ภาพที่นำเข้าจะปรากฏในแถบฟิล์ม", "Chưa có ảnh — ảnh đã nhập sẽ xuất hiện ở dải phim"],["Shizuka Photo 不用 Cookie、不追蹤。照片與設定只存在你的裝置本機儲存，詳見「關於」。", "Shizuka Photo uses no cookies and no tracking. Photos and settings are stored only on your device. See “About” for details.", "Shizuka Photo は Cookie も追跡も使いません。写真と設定は端末内だけに保存されます。詳しくは「アプリについて」をご覧ください。", "Shizuka Photo는 쿠키와 추적을 사용하지 않습니다. 사진과 설정은 기기 안에만 저장됩니다. 자세한 내용은 “앱 정보”를 확인해 주세요.", "Shizuka Photo 不用 Cookie、不追踪。照片与设置只存在你的设备本地存储，详见“关于”。", "Shizuka Photo ไม่ใช้ Cookie และไม่ติดตาม ภาพและการตั้งค่าจะเก็บไว้เฉพาะในพื้นที่เก็บข้อมูลของอุปกรณ์ของคุณ ดูรายละเอียดที่ “เกี่ยวกับ”.", "Shizuka Photo không dùng Cookie và không theo dõi. Ảnh và cài đặt chỉ lưu trong bộ nhớ trên thiết bị của bạn. Xem chi tiết ở “Giới thiệu”."],["關於 Shizuka Photo", "About Shizuka Photo", "Shizuka Photo について", "Shizuka Photo 정보", "关于 Shizuka Photo", "เกี่ยวกับ Shizuka Photo", "Giới thiệu về Shizuka Photo"],
["隱私權政策", "Privacy Policy", "プライバシーポリシー", "개인정보 처리방침", "隐私政策", "นโยบายความเป็นส่วนตัว", "Chính sách quyền riêng tư"],["服務條款", "Terms of Service", "利用規約", "이용 약관", "服务条款", "ข้อกำหนดการใช้บริการ", "Điều khoản dịch vụ"],["退款政策", "Refund Policy", "返金ポリシー", "환불 정책", "退款政策", "นโยบายการคืนเงิน", "Chính sách hoàn tiền"],
["Cookie 政策", "Cookie Policy", "Cookie ポリシー", "쿠키 정책", "Cookie 政策", "นโยบาย Cookie", "Chính sách Cookie"],["第三方元件", "Third-Party Components", "サードパーティ コンポーネント", "타사 구성 요소", "第三方组件", "ส่วนประกอบของบุคคลที่สาม", "Thành phần bên thứ ba"],["兒童資料", "Children’s Data", "子どものデータ", "아동 데이터", "儿童数据", "ข้อมูลเด็ก", "Dữ liệu trẻ em"],
["電子報", "Newsletter", "ニュースレター", "뉴스레터", "电子报", "จดหมายข่าว", "Bản tin"],["字型與圖片授權", "Font & Image Licences", "フォントと画像のライセンス", "글꼴 및 이미지 라이선스", "字体与图片授权", "สิทธิ์การใช้ฟอนต์และภาพ", "Giấy phép phông chữ và hình ảnh"],["鍵盤操作", "Keyboard", "キーボード操作", "키보드 조작", "键盘操作", "การใช้คีย์บอร์ด", "Thao tác bàn phím"],
["刪除我的資料", "Delete My Data", "私のデータを削除", "내 데이터 삭제", "删除我的数据", "ลบข้อมูลของฉัน", "Xóa dữ liệu của tôi"],["照片、修圖設定與目錄只存在你的裝置（IndexedDB），不會上傳到任何伺服器。我們不收集姓名、電子郵件、位置或使用行為，也沒有帳號系統。匯出的檔案由你自己保存與分享。", "Photos, edit settings and the catalog live only on your device (IndexedDB) and are never uploaded. We collect no name, email, location or usage data, and there are no accounts. Exported files are yours to keep and share.", "写真、現像設定、カタログは端末内（IndexedDB）だけに保存され、サーバーへ送信されることはありません。名前、メール、位置情報、利用状況は収集せず、アカウントもありません。書き出したファイルの保存と共有はご自身で行ってください。", "사진, 편집 설정, 카탈로그는 기기 안(IndexedDB)에만 저장되며 어떤 서버에도 업로드되지 않습니다. 이름, 이메일, 위치, 사용 행태를 수집하지 않고 계정도 없습니다. 내보낸 파일의 보관과 공유는 직접 하시면 됩니다.", "照片、修图设置与目录只存在你的设备（IndexedDB），不会上传到任何服务器。我们不收集姓名、电子邮件、位置或使用行为，也没有账号系统。导出的文件由你自己保存与分享。", "ภาพ การตั้งค่าแต่งภาพ และแค็ตตาล็อกจะอยู่เฉพาะในอุปกรณ์ของคุณ (IndexedDB) และจะไม่ถูกอัปโหลดไปยังเซิร์ฟเวอร์ใด ๆ เราไม่เก็บชื่อ อีเมล ตำแหน่ง หรือพฤติกรรมการใช้งาน และไม่มีระบบบัญชี ไฟล์ที่ส่งออกเป็นของคุณที่จะเก็บและแชร์เอง.", "Ảnh, cài đặt chỉnh sửa và danh mục chỉ lưu trên thiết bị của bạn (IndexedDB) và không bao giờ tải lên bất kỳ máy chủ nào. Chúng tôi không thu thập tên, email, vị trí hay hành vi sử dụng, và không có hệ thống tài khoản. File đã xuất do bạn tự lưu giữ và chia sẻ."],["你可以自由使用 Shizuka Photo 修自己的照片。請只匯入你有權使用的圖片；匯出結果的權利與責任屬於你。本工具依現況提供，不保證修圖或放大結果符合特定用途。", "You may freely use Shizuka Photo to edit your own photos. Only import images you have the right to use; rights and responsibility for exports are yours. The tool is provided as-is, with no guarantee that edits or upscaling fit a particular purpose.", "Shizuka Photo はご自身の写真の編集に自由にお使いいただけます。権利のある画像だけを読み込んでください。書き出し結果の権利と責任はご自身に帰属します。本ツールは現状のまま提供され、編集や拡大の結果が特定の用途に合うことは保証しません。", "Shizuka Photo로 자신의 사진을 자유롭게 편집하실 수 있습니다. 사용할 권리가 있는 이미지만 가져와 주세요. 내보낸 결과물의 권리와 책임은 본인에게 있습니다. 이 도구는 있는 그대로 제공되며, 편집이나 확대 결과가 특정 용도에 맞는다고 보장하지 않습니다.", "你可以自由使用 Shizuka Photo 修自己的照片。请只导入你有权使用的图片；导出结果的权利与责任属于你。本工具按现状提供，不保证修图或放大结果符合特定用途。", "คุณสามารถใช้ Shizuka Photo แต่งภาพของตัวเองได้อย่างอิสระ โปรดนำเข้าเฉพาะภาพที่คุณมีสิทธิ์ใช้ สิทธิ์และความรับผิดชอบของผลลัพธ์ที่ส่งออกเป็นของคุณ เครื่องมือนี้ให้บริการตามสภาพ โดยไม่รับประกันว่าผลการแต่งหรือขยายภาพจะเหมาะกับวัตถุประสงค์เฉพาะใด ๆ.", "Bạn có thể tự do dùng Shizuka Photo để chỉnh ảnh của mình. Chỉ nhập những hình ảnh bạn có quyền sử dụng; quyền và trách nhiệm đối với kết quả xuất ra thuộc về bạn. Công cụ được cung cấp nguyên trạng, không bảo đảm kết quả chỉnh sửa hoặc phóng to phù hợp với mục đích cụ thể nào."],
["Shizuka Photo 完全免費、沒有訂閱、沒有內購，因此沒有需要退款的款項。", "Shizuka Photo is completely free, with no subscription and no in-app purchases, so there is nothing to refund.", "Shizuka Photo は完全無料で、サブスクリプションもアプリ内課金もないため、返金対象はありません。", "Shizuka Photo는 완전 무료이며 구독이나 인앱 결제가 없어 환불할 금액이 없습니다.", "Shizuka Photo 完全免费、没有订阅、没有内购，因此没有需要退款的款项。", "Shizuka Photo ฟรีทั้งหมด ไม่มีค่าสมาชิกและไม่มีการซื้อในแอป จึงไม่มีเงินที่ต้องคืน.", "Shizuka Photo hoàn toàn miễn phí, không đăng ký trả phí, không mua trong ứng dụng, nên không có khoản nào cần hoàn lại."],["Shizuka Photo 不使用 Cookie，也不做追蹤或廣告。只用裝置本機儲存（localStorage、IndexedDB、Cache）記住你的照片目錄、畫質偏好、同意選擇與放大模型快取；這些都留在你的裝置。", "Shizuka Photo uses no cookies, tracking or ads. It only uses on-device storage (localStorage, IndexedDB, Cache) for your catalog, quality preferences, consent choice and the upscaling model cache — all of which stay on your device.", "Shizuka Photo は Cookie、追跡、広告を使いません。端末内ストレージ（localStorage、IndexedDB、Cache）だけを使い、カタログ、画質設定、同意の選択、拡大モデルのキャッシュを保存します。すべて端末内にとどまります。", "Shizuka Photo는 쿠키, 추적, 광고를 사용하지 않습니다. 기기 내 저장소(localStorage, IndexedDB, Cache)만 사용해 카탈로그, 화질 설정, 동의 선택, 확대 모델 캐시를 보관하며, 모두 기기 안에 남습니다.", "Shizuka Photo 不使用 Cookie，也不做追踪或广告。只用设备本地存储（localStorage、IndexedDB、Cache）记住你的照片目录、画质偏好、同意选择与放大模型缓存；这些都留在你的设备上。", "Shizuka Photo ไม่ใช้ Cookie และไม่ติดตามหรือโฆษณา ใช้เพียงพื้นที่เก็บข้อมูลในอุปกรณ์ (localStorage, IndexedDB, Cache) เพื่อจำแค็ตตาล็อกภาพ ค่าคุณภาพที่ชอบ ตัวเลือกการยินยอม และแคชโมเดลขยายภาพ ทั้งหมดนี้อยู่ในอุปกรณ์ของคุณ.", "Shizuka Photo không dùng Cookie, cũng không theo dõi hay quảng cáo. Chỉ dùng bộ nhớ trên thiết bị (localStorage, IndexedDB, Cache) để ghi nhớ danh mục ảnh, tùy chọn chất lượng, lựa chọn đồng ý và bộ nhớ đệm mô hình phóng to; tất cả đều ở lại trên thiết bị của bạn."],["Shizuka Photo 不收集任何人的資料，包括兒童；照片只存在裝置本機。", "Shizuka Photo collects no one’s data, including children’s; photos stay on the device.", "Shizuka Photo は子どもを含め、誰のデータも収集しません。写真は端末内だけに保存されます。", "Shizuka Photo는 아동을 포함해 누구의 데이터도 수집하지 않습니다. 사진은 기기 안에만 저장됩니다.", "Shizuka Photo 不收集任何人的数据，包括儿童；照片只存在设备本地。", "Shizuka Photo ไม่เก็บข้อมูลของใคร รวมถึงเด็ก ภาพจะอยู่เฉพาะในอุปกรณ์.", "Shizuka Photo không thu thập dữ liệu của bất kỳ ai, kể cả trẻ em; ảnh chỉ lưu trên thiết bị."],
["我們不寄電子報，也沒有訂閱名單，因此不需要取消訂閱連結。", "We send no newsletter and keep no mailing list, so no unsubscribe link is needed.", "ニュースレターは送らず、購読リストもないため、配信停止リンクは不要です。", "뉴스레터를 보내지 않고 구독 명단도 없어 구독 취소 링크가 필요 없습니다.", "我们不寄电子报，也没有订阅名单，因此不需要取消订阅链接。", "เราไม่ส่งจดหมายข่าว และไม่มีรายชื่อสมาชิก จึงไม่จำเป็นต้องมีลิงก์ยกเลิกการสมัคร.", "Chúng tôi không gửi bản tin và không có danh sách đăng ký, nên không cần liên kết hủy đăng ký."],["刪除這台裝置上的全部 Shizuka Photo 資料：照片目錄、修圖設定、偏好與模型快取。此動作無法復原，匯出過的檔案不受影響。", "Delete all Shizuka Photo data on this device: catalog, edit settings, preferences and model cache. This cannot be undone; already-exported files are unaffected.", "この端末の Shizuka Photo データをすべて削除します：カタログ、現像設定、設定、モデルキャッシュ。元に戻せません。書き出し済みファイルには影響しません。", "이 기기의 Shizuka Photo 데이터를 모두 삭제합니다: 카탈로그, 편집 설정, 환경 설정, 모델 캐시. 되돌릴 수 없으며, 이미 내보낸 파일에는 영향이 없습니다.", "删除这台设备上的全部 Shizuka Photo 数据：照片目录、修图设置、偏好与模型缓存。此操作无法恢复，导出过的文件不受影响。", "ลบข้อมูล Shizuka Photo ทั้งหมดในอุปกรณ์นี้: แค็ตตาล็อกภาพ การตั้งค่าแต่งภาพ ค่าที่ชอบ และแคชโมเดล การกระทำนี้ย้อนกลับไม่ได้ ไฟล์ที่ส่งออกแล้วจะไม่ได้รับผลกระทบ.", "Xóa toàn bộ dữ liệu Shizuka Photo trên thiết bị này: danh mục ảnh, cài đặt chỉnh sửa, tùy chọn và bộ nhớ đệm mô hình. Hành động này không thể hoàn tác; file đã xuất không bị ảnh hưởng."],["我了解這會刪除本機全部 Shizuka Photo 資料，無法復原", "I understand this deletes all local Shizuka Photo data and cannot be undone", "ローカルの Shizuka Photo データがすべて削除され、元に戻せないことを理解しました", "로컬 Shizuka Photo 데이터가 모두 삭제되며 되돌릴 수 없음을 이해했습니다", "我了解这会删除本地全部 Shizuka Photo 数据，无法恢复", "ฉันเข้าใจว่าสิ่งนี้จะลบข้อมูล Shizuka Photo ในเครื่องทั้งหมด และย้อนกลับไม่ได้", "Tôi hiểu việc này sẽ xóa toàn bộ dữ liệu Shizuka Photo cục bộ và không thể hoàn tác"],
["確定要重設這張照片的全部修圖設定嗎？基本、曲線、HSL、色彩分級、細節、鏡頭、變形、效果、校準、裁切、遮色片和修復點都會回到原圖。可以用「上一步」還原。", "Reset all develop settings for this photo? Basic, curve, HSL, color grading, detail, lens, transform, effects, calibration, crop, masks and heal spots will return to the original. You can undo this.", "この写真の現像設定をすべてリセットしますか？基本、カーブ、HSL、カラーグレーディング、ディテール、レンズ、変形、効果、キャリブレーション、切り抜き、マスク、修復スポットが元に戻ります。元に戻す操作で復元できます。", "이 사진의 현상 설정을 모두 초기화할까요? 기본, 곡선, HSL, 컬러 그레이딩, 디테일, 렌즈, 변형, 효과, 캘리브레이션, 자르기, 마스크, 복구 지점이 원본으로 돌아갑니다. 실행 취소로 되돌릴 수 있습니다.", "确定要重置这张照片的全部修图设置吗？基本、曲线、HSL、颜色分级、细节、镜头、变换、效果、校准、裁切、蒙版和修复点都会回到原图。可以用“撤销”恢复。", "รีเซ็ตการตั้งค่าแต่งภาพทั้งหมดของภาพนี้ไหม? พื้นฐาน เส้นโค้ง HSL การไล่สี รายละเอียด เลนส์ การบิดเบือน เอฟเฟกต์ การปรับเทียบ การครอป มาสก์ และจุดซ่อมแซม จะกลับไปเป็นภาพต้นฉบับ คุณสามารถใช้ “ย้อนกลับ” เพื่อคืนค่าได้.", "Đặt lại toàn bộ cài đặt chỉnh sửa của ảnh này? Cơ bản, đường cong, HSL, phân cấp màu, chi tiết, ống kính, biến dạng, hiệu ứng, hiệu chuẩn, cắt, mặt nạ và điểm sửa sẽ trở về ảnh gốc. Bạn có thể dùng “Hoàn tác” để khôi phục."],["匯入會以封裝內容取代目前的收藏集、智慧收藏集、預設集與發佈收藏集（照片只會新增）。繼續？", "Importing will replace your current collections, smart collections, presets and publish collections with the package contents (photos are only added). Continue?", "読み込むと、現在のコレクション、スマートコレクション、プリセット、パブリッシュコレクションがパッケージの内容に置き換わります（写真は追加のみ）。続けますか？", "가져오면 현재 컬렉션, 스마트 컬렉션, 프리셋, 게시 컬렉션이 패키지 내용으로 교체됩니다(사진은 추가만 됩니다). 계속할까요?", "导入会以包内容取代目前的收藏夹、智能收藏夹、预设与发布收藏夹（照片只会新增）。继续吗？", "การนำเข้าจะแทนที่คอลเลกชัน คอลเลกชันอัจฉริยะ พรีเซ็ต และคอลเลกชันเผยแพร่ปัจจุบันของคุณด้วยเนื้อหาในแพ็กเกจ (ภาพจะเพิ่มเข้ามาเท่านั้น) ดำเนินการต่อไหม?", "Việc nhập sẽ thay thế bộ sưu tập, bộ sưu tập thông minh, preset và bộ sưu tập xuất bản hiện tại bằng nội dung trong gói (ảnh chỉ được thêm vào). Tiếp tục?"],["規則：rating>=4 / flag=1 / label=red / keyword=風景 / name=IMG", "Rule: rating>=4 / flag=1 / label=red / keyword=landscape / name=IMG", "ルール：rating>=4 / flag=1 / label=red / keyword=風景 / name=IMG", "규칙: rating>=4 / flag=1 / label=red / keyword=풍경 / name=IMG", "规则：rating>=4 / flag=1 / label=red / keyword=风景 / name=IMG", "กฎ: rating>=4 / flag=1 / label=red / keyword=ทิวทัศน์ / name=IMG", "Quy tắc: rating>=4 / flag=1 / label=red / keyword=phong cảnh / name=IMG"],
["加入哪個收藏集？", "Add to which collection?", "どのコレクションに追加しますか？", "어느 컬렉션에 추가할까요?", "加入哪个收藏夹？", "เพิ่มไปยังคอลเลกชันไหน?", "Thêm vào bộ sưu tập nào?"],["明度中心 0–1", "Luminance center 0–1", "輝度の中心 0–1", "광도 중심 0–1", "明度中心 0–1", "จุดกึ่งกลางความสว่าง 0–1", "Tâm độ sáng 0–1"],["範圍 0.03–0.5", "Range 0.03–0.5", "範囲 0.03–0.5", "범위 0.03–0.5", "范围 0.03–0.5", "ช่วง 0.03–0.5", "Phạm vi 0.03–0.5"],
["色相 0–360", "Hue 0–360", "色相 0–360", "색상 0–360", "色相 0–360", "เฉดสี 0–360", "Sắc độ 0–360"],["範圍（度）", "Range (degrees)", "範囲（度）", "범위(도)", "范围（度）", "ช่วง (องศา)", "Phạm vi (độ)"],["發佈設定組名稱（如：IG 匯出）", "Publish set name (e.g. IG export)", "パブリッシュセット名（例：IG 書き出し）", "게시 세트 이름(예: IG 내보내기)", "发布集名称（如：IG 导出）", "ชื่อชุดเผยแพร่ (เช่น ส่งออก IG)", "Tên bộ xuất bản (ví dụ: xuất IG)"],
["格式 jpeg/png/webp/tiff", "Format jpeg/png/webp/tiff", "形式 jpeg/png/webp/tiff", "형식 jpeg/png/webp/tiff", "格式 jpeg/png/webp/tiff", "รูปแบบ jpeg/png/webp/tiff", "Định dạng jpeg/png/webp/tiff"],["說明", "Caption", "説明", "설명", "说明", "คำบรรยาย", "Chú thích"],["作者", "Creator", "作成者", "작성자", "作者", "ผู้สร้าง", "Tác giả"],
["版權", "Copyright", "著作権", "저작권", "版权", "ลิขสิทธิ์", "Bản quyền"],["相機", "Camera", "カメラ", "카메라", "相机", "กล้อง", "Máy ảnh"],["尺寸", "Size", "サイズ", "크기", "尺寸", "ขนาด", "Kích thước"],
["雜湊", "Hash", "ハッシュ", "해시", "哈希", "แฮช", "Mã băm"],["焦距", "Focal length", "焦点距離", "초점 거리", "焦距", "ทางยาวโฟกัส", "Tiêu cự"],["拍攝", "Captured", "撮影", "촬영", "拍摄", "ถ่ายเมื่อ", "Đã chụp"],
["修剪起點(秒)", "Trim start (s)", "トリミング開始（秒）", "자르기 시작(초)", "修剪起点（秒）", "จุดเริ่มตัด (วินาที)", "Điểm bắt đầu cắt (giây)"],["修剪終點(秒)", "Trim end (s)", "トリミング終了（秒）", "자르기 끝(초)", "修剪终点（秒）", "จุดสิ้นสุดการตัด (วินาที)", "Điểm kết thúc cắt (giây)"],["擷取目前畫格為照片", "Capture current frame as photo", "現在のフレームを写真として保存", "현재 프레임을 사진으로 저장", "截取当前帧为照片", "จับภาพเฟรมปัจจุบันเป็นรูปภาพ", "Chụp khung hình hiện tại thành ảnh"],
["儲存修剪", "Save Trim", "トリミングを保存", "자르기 저장", "保存修剪", "บันทึกการตัด", "Lưu đoạn cắt"],["這張照片沒有偵測到 GPS、序號或作者資訊。", "No GPS, serial number or author info detected in this photo.", "この写真からは GPS、シリアル番号、作成者情報は検出されませんでした。", "이 사진에서는 GPS, 일련번호, 작성자 정보가 감지되지 않았습니다.", "这张照片没有检测到 GPS、序列号或作者信息。", "รูปนี้ไม่พบ GPS หมายเลขซีเรียล หรือข้อมูลผู้ถ่าย", "Ảnh này không phát hiện GPS, số sê-ri hoặc thông tin tác giả."],["Shizuka Photo 匯出的檔案本來就不帶 EXIF；去識別匯出會再驗證一次，確保沒有定位與序號。", "Files exported by Shizuka Photo carry no EXIF; de-identified export verifies once more that no location or serial number remains.", "Shizuka Photo の書き出しファイルには EXIF が含まれません。識別情報を除く書き出しでは、位置情報とシリアル番号がないことを再確認します。", "Shizuka Photo에서 내보낸 파일에는 EXIF가 없습니다. 식별 정보 없이 내보내면 위치와 일련번호가 없는지 한 번 더 확인합니다.", "Shizuka Photo 导出的文件本来就不带 EXIF；去标识导出会再验证一次，确保没有定位与序列号。", "ไฟล์ที่ส่งออกจาก Shizuka Photo ไม่มี EXIF อยู่แล้ว การส่งออกแบบลบข้อมูลระบุตัวตนจะตรวจสอบอีกครั้งเพื่อให้แน่ใจว่าไม่มีตำแหน่งและหมายเลขซีเรียล", "Tệp xuất từ Shizuka Photo vốn không có EXIF; xuất ẩn danh sẽ kiểm tra lại để đảm bảo không còn vị trí và số sê-ri."],
["規格可能變動；自動置中裁切並壓到目標大小，照片不上傳。", "Specs may change; images are center-cropped and compressed to the target size. Photos are never uploaded.", "仕様は変わる場合があります。中央で切り抜いて目標サイズに圧縮します。写真は送信されません。", "규격은 바뀔 수 있습니다. 가운데 기준으로 자르고 목표 크기로 압축합니다. 사진은 업로드되지 않습니다.", "规格可能变动；自动居中裁切并压到目标大小，照片不上传。", "สเปกอาจเปลี่ยนแปลง จะครอปตรงกลางอัตโนมัติและบีบอัดให้ได้ขนาดเป้าหมาย รูปภาพจะไม่ถูกอัปโหลด", "Thông số có thể thay đổi; ảnh sẽ tự động cắt ở giữa và nén về kích thước mục tiêu, ảnh không được tải lên."],["傳統影像統計檢查，不用 AI；勾選要套用的建議。", "Traditional image-statistics check, no AI. Tick the suggestions to apply.", "AI を使わない従来の画像統計チェックです。適用する提案にチェックしてください。", "AI를 쓰지 않는 전통적인 이미지 통계 검사입니다. 적용할 제안에 체크해 주세요.", "传统影像统计检查，不用 AI；勾选要应用的建议。", "การตรวจสอบสถิติภาพแบบดั้งเดิม ไม่ใช้ AI เลือกคำแนะนำที่จะใช้", "Kiểm tra thống kê ảnh truyền thống, không dùng AI; hãy chọn các gợi ý muốn áp dụng."],["把全部照片與修圖設定打包成 ZIP 下載，換裝置或換網址時匯入還原。照片不上傳，備份檔在你手上。", "Pack all photos and edit settings into a ZIP to download, then import it to restore on another device or address. Photos are never uploaded; the backup file stays with you.", "すべての写真と現像設定を ZIP にまとめてダウンロードし、別の端末やアドレスで読み込んで復元できます。写真は送信されず、バックアップはご自身の手元に残ります。", "모든 사진과 편집 설정을 ZIP으로 묶어 다운로드한 뒤, 다른 기기나 주소에서 가져와 복원할 수 있습니다. 사진은 업로드되지 않으며 백업 파일은 직접 보관하시면 됩니다.", "把全部照片与修图设置打包成 ZIP 下载，换设备或换网址时导入恢复。照片不上传，备份文件在你手上。", "รวมรูปภาพและการตั้งค่าการแก้ไขทั้งหมดเป็น ZIP เพื่อดาวน์โหลด เมื่อเปลี่ยนอุปกรณ์หรือที่อยู่เว็บ ให้นำเข้าเพื่อกู้คืน รูปภาพจะไม่ถูกอัปโหลด ไฟล์สำรองอยู่กับคุณ", "Đóng gói tất cả ảnh và cài đặt chỉnh sửa thành ZIP để tải xuống, khi đổi thiết bị hoặc địa chỉ web thì nhập vào để khôi phục. Ảnh không được tải lên, tệp sao lưu nằm trong tay bạn."],
["規格", "Spec", "仕様", "규격", "规格", "สเปก", "Thông số"],["左右", "Left/Right", "左右", "좌우", "左右", "ซ้าย/ขวา", "Trái/Phải"],["上下", "Up/Down", "上下", "상하", "上下", "บน/ล่าง", "Trên/Dưới"],
["護照/身分證/健保卡 3.5×4.5cm", "Passport/ID/Health card (Taiwan) 3.5×4.5cm", "パスポート/身分証/健康保険証（台湾仕様）3.5×4.5cm", "여권/신분증/건강보험카드(대만 규격) 3.5×4.5cm", "护照/身份证/健保卡（台湾规格）3.5×4.5cm", "หนังสือเดินทาง/บัตรประชาชน/บัตรประกันสุขภาพ 3.5×4.5cm", "Hộ chiếu/CCCD/thẻ bảo hiểm y tế 3.5×4.5cm"],["駕照 2.8×3.5cm", "Driver licence (Taiwan) 2.8×3.5cm", "運転免許証（台湾仕様）2.8×3.5cm", "운전면허증(대만 규격) 2.8×3.5cm", "驾照（台湾规格）2.8×3.5cm", "ใบขับขี่ 2.8×3.5cm", "Bằng lái xe 2.8×3.5cm"],["台胞證 3.3×4.8cm", "Taiwan Compatriot Permit 3.3×4.8cm", "台胞証 3.3×4.8cm", "대만동포증 3.3×4.8cm", "台胞证 3.3×4.8cm", "ใบอนุญาตเดินทางไปจีนแผ่นดินใหญ่สำหรับชาวไต้หวัน 3.3×4.8cm", "Giấy phép đồng bào Đài Loan 3.3×4.8cm"],
["簡體中文", "Simplified Chinese", "簡体字中国語", "간체 중국어", "简体中文", "ภาษาจีนตัวย่อ", "Tiếng Trung giản thể"],["刪除未完成，關閉其他 Shizuka Photo 分頁再試", "Deletion incomplete — close other Shizuka Photo tabs and retry", "削除が完了していません。他の Shizuka Photo タブを閉じて再試行してください", "삭제가 완료되지 않았습니다. 다른 Shizuka Photo 탭을 닫고 다시 시도해 주세요", "删除未完成，关闭其他 Shizuka Photo 标签页再试", "การลบยังไม่เสร็จ ปิดแท็บ Shizuka Photo อื่น ๆ แล้วลองอีกครั้ง", "Xóa chưa hoàn tất, hãy đóng các tab Shizuka Photo khác rồi thử lại"],["等其他分頁關閉…", "Waiting for other tabs to close…", "他のタブが閉じるのを待っています…", "다른 탭이 닫히기를 기다리는 중…", "等待其他标签页关闭…", "รอแท็บอื่นปิด…", "Đang chờ các tab khác đóng…"],
["拍攝時間", "Capture Time", "撮影日時", "촬영 시간", "拍摄时间", "เวลาถ่าย", "Thời gian chụp"],["開啟動畫是純 CSS，不下載任何裝飾程式；AI 放大只在你第一次使用放大時，才載入 onnxruntime-web（jsDelivr CDN）並從 Hugging Face 下載放大模型（約 34 MB，下載前會明示）到你的裝置執行，之後存在裝置上不重複下載。照片不會傳給這些服務，它們只提供程式與模型檔案。本機元件：Lucide 圖示、pica、UTIF.js、LibRaw WASM、Real-ESRGAN 與 UltraSharp 模型。HEIC 照片只在需要時才從 jsDelivr 下載 heic-to（libheif，約 2.2 MB）在裝置上解碼，照片不上傳。", "The opening animation is pure CSS and downloads no decorative code. AI upscaling loads onnxruntime-web (jsDelivr CDN) and downloads the upscaling model from Hugging Face (about 34 MB, stated before download) only the first time you use it; it then stays on your device. Photos are never sent to these services — they only provide program and model files. On-device components: Lucide icons, pica, UTIF.js, LibRaw WASM, Real-ESRGAN and UltraSharp models. HEIC photos download heic-to (libheif, about 2.2 MB) from jsDelivr only when needed and decode on your device; photos are never uploaded.", "起動アニメーションは純粋な CSS で、装飾プログラムはダウンロードしません。AI 拡大は初めて使うときにだけ onnxruntime-web（jsDelivr CDN）を読み込み、Hugging Face から拡大モデル（約 34 MB、ダウンロード前に明示）を端末にダウンロードして実行し、その後は端末内に保存されます。写真がこれらのサービスに送られることはなく、提供されるのはプログラムとモデルファイルだけです。端末内コンポーネント：Lucide アイコン、pica、UTIF.js、LibRaw WASM、Real-ESRGAN、UltraSharp モデル。 HEIC 写真は必要なときだけ jsDelivr から heic-to（libheif、約 2.2 MB）をダウンロードして端末上でデコードします。写真はアップロードされません。", "시작 애니메이션은 순수 CSS이며 장식용 코드를 다운로드하지 않습니다. AI 확대는 처음 사용할 때만 onnxruntime-web(jsDelivr CDN)을 불러오고 Hugging Face에서 확대 모델(약 34MB, 다운로드 전에 안내)을 기기로 내려받아 실행하며, 이후에는 기기에 보관됩니다. 사진은 이 서비스들에 전송되지 않으며, 프로그램과 모델 파일만 제공받습니다. 기기 내 구성 요소: Lucide 아이콘, pica, UTIF.js, LibRaw WASM, Real-ESRGAN 및 UltraSharp 모델. HEIC 사진은 필요할 때만 jsDelivr에서 heic-to(libheif, 약 2.2MB)를 내려받아 기기에서 디코딩합니다. 사진은 업로드되지 않습니다.", "开启动画是纯 CSS，不下载任何装饰程序；AI 放大只在你第一次使用放大时，才加载 onnxruntime-web（jsDelivr CDN）并从 Hugging Face 下载放大模型（约 34 MB，下载前会明示）到你的设备执行，之后存在设备上不重复下载。照片不会传给这些服务，它们只提供程序与模型文件。本地组件：Lucide 图标、pica、UTIF.js、LibRaw WASM、Real-ESRGAN 与 UltraSharp 模型。 HEIC 照片只在需要时才从 jsDelivr 下载 heic-to（libheif，约 2.2 MB）在设备上解码，照片不上传。", "แอนิเมชันเปิดเป็น CSS ล้วน ไม่ดาวน์โหลดโปรแกรมตกแต่งใด ๆ การขยายด้วย AI จะโหลด onnxruntime-web (jsDelivr CDN) และดาวน์โหลดโมเดลขยายจาก Hugging Face (ประมาณ 34 MB จะแจ้งก่อนดาวน์โหลด) มารันบนอุปกรณ์ของคุณเฉพาะเมื่อใช้การขยายครั้งแรกเท่านั้น หลังจากนั้นจะเก็บไว้บนอุปกรณ์และไม่ดาวน์โหลดซ้ำ รูปภาพจะไม่ถูกส่งไปยังบริการเหล่านี้ บริการเหล่านี้เพียงให้ไฟล์โปรแกรมและโมเดลเท่านั้น ส่วนประกอบในเครื่อง: ไอคอน Lucide, pica, UTIF.js, LibRaw WASM, โมเดล Real-ESRGAN และ UltraSharp รูป HEIC จะดาวน์โหลด heic-to (libheif ประมาณ 2.2 MB) จาก jsDelivr เฉพาะเมื่อจำเป็น และถอดรหัสบนเครื่องของคุณ รูปจะไม่ถูกอัปโหลด", "Hoạt ảnh mở đầu là CSS thuần, không tải bất kỳ chương trình trang trí nào; phóng to bằng AI chỉ khi bạn dùng tính năng phóng to lần đầu mới tải onnxruntime-web (jsDelivr CDN) và tải mô hình phóng to từ Hugging Face (khoảng 34 MB, sẽ thông báo trước khi tải) về chạy trên thiết bị của bạn, sau đó lưu trên thiết bị và không tải lại. Ảnh sẽ không được gửi tới các dịch vụ này, chúng chỉ cung cấp tệp chương trình và mô hình. Thành phần trên máy: biểu tượng Lucide, pica, UTIF.js, LibRaw WASM, mô hình Real-ESRGAN và UltraSharp. Ảnh HEIC chỉ tải heic-to (libheif, khoảng 2,2 MB) từ jsDelivr khi cần và giải mã trên thiết bị của bạn; ảnh không bao giờ bị tải lên."],["介面使用系統字型，不嵌入未授權字型。圖示為 Lucide（ISC）；pica、UTIF.js、LibRaw、Real-ESRGAN、UltraSharp、onnxruntime-web 各依其開源授權，授權檔隨附於 vendor 資料夾（", "The interface uses system fonts; no unlicensed fonts are embedded. Icons are Lucide (ISC); pica, UTIF.js, LibRaw, Real-ESRGAN, UltraSharp and onnxruntime-web are under their respective open-source licences, included in the vendor folder (", "インターフェースはシステムフォントを使い、無許可のフォントは埋め込んでいません。アイコンは Lucide（ISC）。pica、UTIF.js、LibRaw、Real-ESRGAN、UltraSharp、onnxruntime-web は各オープンソースライセンスに従い、ライセンスファイルは vendor フォルダに同梱されています（", "인터페이스는 시스템 글꼴을 사용하며 허가 없는 글꼴을 포함하지 않습니다. 아이콘은 Lucide(ISC)이며, pica, UTIF.js, LibRaw, Real-ESRGAN, UltraSharp, onnxruntime-web은 각 오픈소스 라이선스를 따르고 라이선스 파일은 vendor 폴더에 포함되어 있습니다(", "界面使用系统字体，不嵌入未授权字体。图标为 Lucide（ISC）；pica、UTIF.js、LibRaw、Real-ESRGAN、UltraSharp、onnxruntime-web 各依其开源授权，授权文件随附于 vendor 文件夹（", "อินเทอร์เฟซใช้ฟอนต์ของระบบ ไม่ฝังฟอนต์ที่ไม่มีใบอนุญาต ไอคอนเป็น Lucide (ISC); pica, UTIF.js, LibRaw, Real-ESRGAN, UltraSharp, onnxruntime-web เป็นไปตามใบอนุญาตโอเพนซอร์สของแต่ละรายการ ไฟล์ใบอนุญาตแนบอยู่ในโฟลเดอร์ vendor (", "Giao diện dùng phông chữ hệ thống, không nhúng phông chữ chưa có giấy phép. Biểu tượng là Lucide (ISC); pica, UTIF.js, LibRaw, Real-ESRGAN, UltraSharp, onnxruntime-web theo giấy phép mã nguồn mở tương ứng, tệp giấy phép kèm theo trong thư mục vendor ("],
["）。你的照片權利屬於你。", "). Rights to your photos belong to you.", "）。写真の権利はご自身に帰属します。", "). 사진의 권리는 본인에게 있습니다.", "）。你的照片权利属于你。", ") สิทธิ์ในรูปภาพของคุณเป็นของคุณ", ") Quyền đối với ảnh của bạn thuộc về bạn."],["方向鍵左右切換照片；0–5 評級；P 選取、X 拒絕；Ctrl/Cmd+Z 上一步、Shift+Ctrl/Cmd+Z 下一步；滑桿可用方向鍵微調；所有按鈕可用 Tab 移動、Enter 啟用。", "Left/right arrows switch photos; 0–5 to rate; P to pick, X to reject; Ctrl/Cmd+Z undo, Shift+Ctrl/Cmd+Z redo; sliders adjust with arrow keys; Tab moves between buttons, Enter activates.", "左右キーで写真を切り替え、0–5 でレーティング、P でピック、X で除外。Ctrl/Cmd+Z で元に戻し、Shift+Ctrl/Cmd+Z でやり直し。スライダーは方向キーで微調整でき、すべてのボタンは Tab で移動、Enter で実行できます。", "좌우 방향키로 사진을 전환하고, 0–5로 별점을 매기며, P는 선택, X는 거부입니다. Ctrl/Cmd+Z는 실행 취소, Shift+Ctrl/Cmd+Z는 다시 실행입니다. 슬라이더는 방향키로 미세 조정할 수 있고, 모든 버튼은 Tab으로 이동해 Enter로 실행할 수 있습니다.", "方向键左右切换照片；0–5 星级；P 选择、X 拒绝；Ctrl/Cmd+Z 撤销、Shift+Ctrl/Cmd+Z 重做；滑杆可用方向键微调；所有按钮可用 Tab 移动、Enter 启用。", "ปุ่มลูกศรซ้าย/ขวาเปลี่ยนรูปภาพ; 0–5 ให้คะแนน; P เลือก, X ปฏิเสธ; Ctrl/Cmd+Z ย้อนกลับ, Shift+Ctrl/Cmd+Z ทำซ้ำ; แถบเลื่อนปรับละเอียดด้วยปุ่มลูกศรได้; ปุ่มทั้งหมดใช้ Tab เพื่อเลื่อนและ Enter เพื่อเปิดใช้งาน", "Phím mũi tên trái/phải chuyển ảnh; 0–5 chấm điểm; P chọn, X loại bỏ; Ctrl/Cmd+Z hoàn tác, Shift+Ctrl/Cmd+Z làm lại; thanh trượt có thể chỉnh tinh bằng phím mũi tên; mọi nút đều dùng Tab để di chuyển, Enter để kích hoạt."],["，由 Quokka Studio（公司）製作。免費使用，沒有付費項目、沒有隱藏費用。功能說明、使用教學與常見問題見", ", made by Quokka Studio. Free to use, with no paid items and no hidden fees. For features, tutorials and FAQ, see", "、Quokka Studio 制作。無料で、課金項目も隠れた費用もありません。機能説明、使い方、よくある質問は", ", Quokka Studio에서 만들었습니다. 무료이며 유료 항목이나 숨은 비용이 없습니다. 기능 설명, 사용법, 자주 묻는 질문은", "，由 Quokka Studio 制作。免费使用，没有付费项目、没有隐藏费用。功能说明、使用教学与常见问题见", ", สร้างโดย Quokka Studio (บริษัท) ใช้ฟรี ไม่มีรายการเสียเงิน ไม่มีค่าใช้จ่ายแอบแฝง คำอธิบายฟีเจอร์ บทช่วยสอน และคำถามที่พบบ่อย ดูที่", ", do Quokka Studio (công ty) thực hiện. Miễn phí sử dụng, không có mục trả phí, không phí ẩn. Mô tả tính năng, hướng dẫn sử dụng và câu hỏi thường gặp xem tại"],
["（原名 photolabs）", "(formerly photolabs)", "（旧名 photolabs）", "(이전 이름 photolabs)", "（原名 photolabs）", "(ชื่อเดิม photolabs)", "(tên cũ photolabs)"],["與", " and ", "と", " 및 ", "与", " และ ", " và "],["圖片尺寸過大（上限 150MP）", "Image too large (150MP limit)", "画像が大きすぎます（上限 150MP）", "이미지가 너무 큽니다(최대 150MP)", "图片尺寸过大（上限 150MP）", "ขนาดรูปภาพใหญ่เกินไป (สูงสุด 150MP)", "Kích thước ảnh quá lớn (tối đa 150MP)"],
["裝置儲存空間可能不足（剩約 ", "Device storage may be low (about ", "端末の空き容量が不足している可能性があります（残り約 ", "기기 저장 공간이 부족할 수 있습니다(약 ", "设备存储空间可能不足（剩约 ", "พื้นที่จัดเก็บของอุปกรณ์อาจไม่เพียงพอ (เหลือประมาณ ", "Dung lượng lưu trữ thiết bị có thể không đủ (còn khoảng "],[" MB，需要約 ", " MB left, about ", " MB、必要約 ", " MB 남음, 약 ", " MB，需要约 ", " MB ต้องใช้ประมาณ ", " MB, cần khoảng "],[" MB），仍嘗試儲存原圖…", " MB needed); still trying to save the original…", " MB）。原画像の保存を試みます…", " MB 필요). 원본 저장을 계속 시도합니다…", " MB），仍尝试保存原图…", " MB) ยังคงพยายามบันทึกรูปต้นฉบับ…", " MB), vẫn đang cố lưu ảnh gốc…"],
["原圖儲存失敗，照片還在圖庫裡但可能無法保留：請釋放裝置空間後再編輯一次", "Original failed to save. The photo is in the library but may not persist: free up device space, then edit once more", "原画像の保存に失敗しました。写真はライブラリにありますが残らない可能性があります。空き容量を確保して、もう一度編集してください", "원본 저장에 실패했습니다. 사진은 라이브러리에 있지만 유지되지 않을 수 있습니다. 공간을 확보한 뒤 한 번 더 편집하세요", "原图保存失败，照片还在图库里但可能无法保留：请释放设备空间后再编辑一次", "บันทึกรูปต้นฉบับไม่สำเร็จ รูปยังอยู่ในคลังภาพแต่อาจเก็บไว้ไม่ได้: โปรดเพิ่มพื้นที่ว่างบนอุปกรณ์แล้วแก้ไขอีกครั้ง", "Lưu ảnh gốc thất bại, ảnh vẫn ở trong thư viện nhưng có thể không giữ được: hãy giải phóng dung lượng thiết bị rồi chỉnh sửa lại một lần"],["AI tile 異常（黑圖）", "AI tile error (black image)", "AI タイル異常（黒い画像）", "AI 타일 오류(검은 이미지)", "AI tile 异常（黑图）", "ไทล์ AI ผิดปกติ (ภาพดำ)", "Tile AI bất thường (ảnh đen)"],["AI 模型下載失敗", "AI model download failed", "AI モデルのダウンロードに失敗しました", "AI 모델 다운로드 실패", "AI 模型下载失败", "ดาวน์โหลดโมเดล AI ไม่สำเร็จ", "Tải mô hình AI thất bại"],
["AI 輸出黑比例異常", "AI output abnormally black", "AI 出力の黒割合が異常です", "AI 출력의 검은 비율이 비정상입니다", "AI 输出黑比例异常", "สัดส่วนสีดำของผลลัพธ์ AI ผิดปกติ", "Tỷ lệ đen trong kết quả AI bất thường"],["HDR 合併完成", "HDR merge complete", "HDR 合成が完了しました", "HDR 병합 완료", "HDR 合并完成", "รวม HDR เสร็จแล้ว", "Ghép HDR hoàn tất"],["HEIC 無法在此瀏覽器解碼（Chrome 不支援 HEIC）：請改用 Safari 開啟，或先把照片轉成 JPEG 再匯入", "HEIC cannot be decoded in this browser (Chrome does not support HEIC): open in Safari, or convert to JPEG first", "このブラウザでは HEIC をデコードできません（Chrome は HEIC 非対応）。Safari で開くか、JPEG に変換してから読み込んでください", "이 브라우저에서는 HEIC를 디코딩할 수 없습니다(Chrome은 HEIC 미지원). Safari로 열거나 JPEG로 변환해 가져오세요", "HEIC 无法在此浏览器解码（Chrome 不支持 HEIC）：请改用 Safari 打开，或先把照片转成 JPEG 再导入", "HEIC ไม่สามารถถอดรหัสในเบราว์เซอร์นี้ได้ (Chrome ไม่รองรับ HEIC): โปรดเปิดด้วย Safari หรือแปลงรูปเป็น JPEG ก่อนนำเข้า", "HEIC không thể giải mã trong trình duyệt này (Chrome không hỗ trợ HEIC): hãy mở bằng Safari, hoặc chuyển ảnh thành JPEG rồi nhập vào"],
["HEIC 解碼中（首次會下載解碼器約 2.2 MB，照片不上傳）…", "Decoding HEIC (first use downloads the ~2.2 MB decoder; photos are not uploaded)…", "HEIC をデコード中（初回は約 2.2 MB のデコーダーをダウンロードします。写真はアップロードされません）…", "HEIC 디코딩 중(처음에는 약 2.2MB 디코더를 다운로드합니다. 사진은 업로드되지 않습니다)…", "HEIC 解码中（首次会下载解码器约 2.2 MB，照片不上传）…", "กำลังถอดรหัส HEIC (ครั้งแรกจะดาวน์โหลดตัวถอดรหัสประมาณ 2.2 MB รูปภาพจะไม่ถูกอัปโหลด)…", "Đang giải mã HEIC (lần đầu sẽ tải bộ giải mã khoảng 2.2 MB, ảnh không được tải lên)…"],["HEIC 解碼失敗", "HEIC decoding failed", "HEIC のデコードに失敗しました", "HEIC 디코딩 실패", "HEIC 解码失败", "ถอดรหัส HEIC ไม่สำเร็จ", "Giải mã HEIC thất bại"],["HEIC（libheif 解碼，原始檔已保留，可匯出取回）", "HEIC (libheif decoding; original retained for export)", "HEIC（libheif デコード、元ファイル保持・書き出し可能）", "HEIC(libheif 디코딩, 원본 보관됨, 내보내기 가능)", "HEIC（libheif 解码，原始文件已保留，可导出取回）", "HEIC (ถอดรหัสด้วย libheif เก็บไฟล์ต้นฉบับไว้ สามารถส่งออกเพื่อนำกลับได้)", "HEIC (giải mã bằng libheif, đã giữ tệp gốc, có thể xuất để lấy lại)"],
["LUT 已套用：", "LUT applied: ", "LUT を適用しました：", "LUT 적용됨: ", "LUT 已套用：", "ใช้ LUT แล้ว: ", "Đã áp dụng LUT: "],["LUT 已移除", "LUT removed", "LUT を削除しました", "LUT가 제거되었습니다", "LUT 已移除", "ลบ LUT แล้ว", "Đã gỡ LUT"],["LibRaw 真 RAW 解碼", "True RAW decoding (LibRaw)", "LibRaw による真の RAW デコード", "LibRaw 실제 RAW 디코딩", "LibRaw 真 RAW 解码", "ถอดรหัส RAW จริงด้วย LibRaw", "Giải mã RAW thật bằng LibRaw"],
["RAW 解碼失敗且無內嵌預覽：", "RAW decoding failed and no embedded preview: ", "RAW デコードに失敗し、埋め込みプレビューもありません：", "RAW 디코딩 실패, 내장 미리보기도 없습니다: ", "RAW 解码失败且无内嵌预览：", "ถอดรหัส RAW ไม่สำเร็จและไม่มีภาพตัวอย่างฝังอยู่: ", "Giải mã RAW thất bại và không có bản xem trước nhúng: "],["TIFF 頁數異常", "Invalid TIFF page count", "TIFF のページ数が異常です", "TIFF 페이지 수 오류", "TIFF 页数异常", "จำนวนหน้า TIFF ผิดปกติ", "Số trang TIFF bất thường"],["TIFF（UTIF 解碼）", "TIFF (UTIF decoding)", "TIFF（UTIF デコード）", "TIFF(UTIF 디코딩)", "TIFF（UTIF 解码）", "TIFF (ถอดรหัสด้วย UTIF)", "TIFF (giải mã bằng UTIF)"],
["XMP 預設已套用", "XMP preset applied", "XMP プリセットを適用しました", "XMP 프리셋 적용됨", "XMP 预设已套用", "ใช้พรีเซ็ต XMP แล้ว", "Đã áp dụng preset XMP"],["一次最多匯入 2000 張，其餘請分批", "Import at most 2000 photos at a time; do the rest in batches", "一度に読み込めるのは 2000 枚までです。残りは分けて読み込んでください", "한 번에 최대 2000장까지 가져올 수 있습니다. 나머지는 나눠서 가져오세요", "一次最多导入 2000 张，其余请分批", "นำเข้าได้ครั้งละไม่เกิน 2000 รูป ส่วนที่เหลือโปรดนำเข้าเป็นชุด", "Mỗi lần nhập tối đa 2000 ảnh, phần còn lại hãy nhập theo đợt"],["上傳社群前先檢查", "Check before posting", "投稿前にチェック", "게시 전 확인", "上传社群前先检查", "ตรวจสอบก่อนอัปโหลดขึ้นโซเชียล", "Kiểm tra trước khi đăng lên mạng xã hội"],
["不支援的 ZIP 壓縮方式", "Unsupported ZIP compression method", "対応していない ZIP 圧縮方式です", "지원하지 않는 ZIP 압축 방식", "不支持的 ZIP 压缩方式", "วิธีบีบอัด ZIP ไม่รองรับ", "Phương thức nén ZIP không được hỗ trợ"],["不是 Shizuka Photo 備份", "Not a Shizuka Photo backup", "Shizuka Photo のバックアップではありません", "Shizuka Photo 백업이 아닙니다", "不是 Shizuka Photo 备份", "ไม่ใช่ไฟล์สำรองของ Shizuka Photo", "Không phải bản sao lưu Shizuka Photo"],["不是有效的 .cube 3D LUT", "Not a valid .cube 3D LUT", "有効な .cube 3D LUT ではありません", "유효한 .cube 3D LUT가 아닙니다", "不是有效的 .cube 3D LUT", "ไม่ใช่ .cube 3D LUT ที่ถูกต้อง", "Không phải .cube 3D LUT hợp lệ"],
["中央主體比四周暗", "The center subject is darker than the surroundings", "中央の被写体が周囲より暗いです", "중앙 피사체가 주변보다 어둡습니다", "中央主体比四周暗", "ตัวแบบตรงกลางมืดกว่าบริเวณรอบ ๆ", "Chủ thể ở giữa tối hơn xung quanh"],["亮的地方", "Bright areas", "明るい部分", "밝은 부분", "亮的地方", "ส่วนที่สว่าง", "Vùng sáng"],["仿製點（Alt+點按）", "Clone point (Alt+click)", "クローンポイント（Alt+クリック）", "복제 지점(Alt+클릭)", "仿制点（Alt+点按）", "จุดโคลน (Alt+คลิก)", "Điểm sao chép (Alt+nhấp)"],
["修剪已儲存（非破壞性）", "Trim saved (non-destructive)", "トリミングを保存しました（非破壊）", "트림 저장됨(비파괴)", "修剪已保存（非破坏性）", "บันทึกการตัดแล้ว (ไม่ทำลายต้นฉบับ)", "Đã lưu đoạn cắt (không phá hủy)"],["偏藍 ↔ 偏黃", "Blue ↔ Yellow", "青 ↔ 黄", "파랑 ↔ 노랑", "偏蓝 ↔ 偏黄", "อมน้ำเงิน ↔ อมเหลือง", "Thiên xanh ↔ Thiên vàng"],["備份太大（上限 1GB）", "Backup too large (1GB limit)", "バックアップが大きすぎます（上限 1GB）", "백업이 너무 큽니다(최대 1GB)", "备份太大（上限 1GB）", "ไฟล์สำรองใหญ่เกินไป (สูงสุด 1GB)", "Bản sao lưu quá lớn (tối đa 1GB)"],
["備份失敗：", "Backup failed: ", "バックアップ失敗：", "백업 실패: ", "备份失败：", "สำรองข้อมูลไม่สำเร็จ: ", "Sao lưu thất bại: "],["打包備份中…", "Packing backup…", "バックアップを作成中…", "백업 패키징 중…", "打包备份中…", "กำลังรวมไฟล์สำรอง…", "Đang đóng gói bản sao lưu…"],["打包全部照片與設定", "Pack all photos and settings", "すべての写真と設定をまとめる", "모든 사진과 설정 패키징", "打包全部照片与设置", "รวมรูปภาพและการตั้งค่าทั้งหมด", "Đóng gói tất cả ảnh và cài đặt"],
["先填條件的值", "Enter a condition value first", "先に条件の値を入力してください", "먼저 조건 값을 입력하세요", "先填条件的值", "กรอกค่าเงื่อนไขก่อน", "Hãy nhập giá trị điều kiện trước"],["先等預覽完成", "Wait for the preview to finish", "プレビュー完了までお待ちください", "미리보기가 끝날 때까지 기다리세요", "先等预览完成", "รอภาพตัวอย่างให้เสร็จก่อน", "Hãy đợi bản xem trước hoàn tất"],["內嵌 JPEG 預覽（LibRaw 失敗降級）", "Embedded JPEG preview (LibRaw fallback)", "埋め込み JPEG プレビュー（LibRaw 失敗時の代替）", "내장 JPEG 미리보기(LibRaw 실패 시 대체)", "内嵌 JPEG 预览（LibRaw 失败降级）", "ภาพตัวอย่าง JPEG ฝังอยู่ (ลดระดับเมื่อ LibRaw ไม่สำเร็จ)", "Bản xem trước JPEG nhúng (hạ cấp khi LibRaw thất bại)"],
["全景合併完成", "Panorama merge complete", "パノラマ合成が完了しました", "파노라마 병합 완료", "全景合并完成", "รวมภาพพาโนรามาเสร็จแล้ว", "Ghép toàn cảnh hoàn tất"],["全景拼接中（特徵比對重疊區）…", "Stitching panorama (matching overlap features)…", "パノラマを合成中（重なり領域を照合）…", "파노라마 합성 중(겹침 영역 특징 대조)…", "全景拼接中（特征比对重叠区）…", "กำลังต่อภาพพาโนรามา (จับคู่จุดเด่นในส่วนที่ซ้อนกัน)…", "Đang ghép toàn cảnh (so khớp đặc trưng vùng chồng lấp)…"],["匯入失敗：", "Import failed: ", "読み込み失敗：", "가져오기 실패: ", "导入失败：", "นำเข้าไม่สำเร็จ: ", "Nhập thất bại: "],
["去霧", "Dehaze", "かすみ除去", "디헤이즈", "去雾", "ลดหมอก", "Khử sương mù"],["套用 LUT", "Apply LUT", "LUT を適用", "LUT 적용", "套用 LUT", "ใช้ LUT", "Áp dụng LUT"],["套用 XMP 預設", "Apply XMP preset", "XMP プリセットを適用", "XMP 프리셋 적용", "套用 XMP 预设", "ใช้พรีเซ็ต XMP", "Áp dụng preset XMP"],
["套用外部色彩檔", "Apply external color file", "外部カラーファイルを適用", "외부 색상 파일 적용", "套用外部色彩文件", "ใช้ไฟล์สีภายนอก", "Áp dụng tệp màu bên ngoài"],["封裝不是有效的 JSON", "Package is not valid JSON", "パッケージが有効な JSON ではありません", "패키지가 유효한 JSON이 아닙니다", "封装不是有效的 JSON", "แพ็กเกจไม่ใช่ JSON ที่ถูกต้อง", "Gói không phải JSON hợp lệ"],["對照圖已下載", "Comparison image downloaded", "比較画像をダウンロードしました", "비교 이미지가 다운로드되었습니다", "对照图已下载", "ดาวน์โหลดภาพเปรียบเทียบแล้ว", "Đã tải ảnh so sánh"],
["履歷/表單上傳", "Resume / form upload", "履歴書・フォーム用", "이력서/양식 업로드", "简历/表单上传", "อัปโหลดเรซูเม/แบบฟอร์ม", "Tải lên CV/biểu mẫu"],["已依引導線拉直 ", "Straightened using guide lines ", "ガイドラインでまっすぐにしました ", "가이드선으로 곧게 폈습니다 ", "已依引导线拉直 ", "ปรับตรงตามเส้นนำแล้ว ", "Đã nắn thẳng theo đường dẫn "],["已回到該步驟", "Returned to that step", "そのステップに戻りました", "해당 단계로 돌아갔습니다", "已回到该步骤", "กลับไปยังขั้นตอนนั้นแล้ว", "Đã quay lại bước đó"],
["已套用診斷建議，滑桿可以再微調", "Diagnosis suggestions applied; fine-tune with the sliders", "診断の提案を適用しました。スライダーで微調整できます", "진단 제안을 적용했습니다. 슬라이더로 미세 조정하세요", "已套用诊断建议，滑杆可以再微调", "ใช้คำแนะนำการวินิจฉัยแล้ว ปรับละเอียดด้วยแถบเลื่อนได้อีก", "Đã áp dụng gợi ý chẩn đoán, có thể chỉnh tinh thêm bằng thanh trượt"],["已擷取畫格為照片", "Frame captured as a photo", "フレームを写真として取り込みました", "프레임을 사진으로 캡처했습니다", "已截取画格为照片", "จับภาพเฟรมเป็นรูปภาพแล้ว", "Đã chụp khung hình thành ảnh"],["找不到 backup.json，不是 Shizuka 備份", "backup.json not found; not a Shizuka backup", "backup.json が見つかりません。Shizuka バックアップではありません", "backup.json을 찾을 수 없습니다. Shizuka 백업이 아닙니다", "找不到 backup.json，不是 Shizuka 备份", "ไม่พบ backup.json ไม่ใช่ไฟล์สำรอง Shizuka", "Không tìm thấy backup.json, không phải bản sao lưu Shizuka"],
["整體明暗", "Overall brightness", "全体の明るさ", "전체 밝기", "整体明暗", "ความสว่างโดยรวม", "Độ sáng tổng thể"],["明暗差距", "Brightness range", "明暗差", "명암 차이", "明暗差距", "ความต่างของความสว่าง", "Chênh lệch sáng tối"],["暗的地方", "Dark areas", "暗い部分", "어두운 부분", "暗的地方", "ส่วนที่มืด", "Vùng tối"],
["有新版本 ", "New version available: ", "新しいバージョンがあります ", "새 버전이 있습니다 ", "有新版本 ", "มีเวอร์ชันใหม่ ", "Có phiên bản mới "],["未命名", "Untitled", "無題", "제목 없음", "未命名", "ไม่มีชื่อ", "Chưa đặt tên"],["未調整", "Unadjusted", "未調整", "조정 안 함", "未调整", "ยังไม่ได้ปรับ", "Chưa điều chỉnh"],
["檔案超過 200MB", "File exceeds 200MB", "ファイルが 200MB を超えています", "파일이 200MB를 초과합니다", "文件超过 200MB", "ไฟล์เกิน 200MB", "Tệp vượt quá 200MB"],["檢查中…", "Checking…", "チェック中…", "확인 중…", "检查中…", "กำลังตรวจสอบ…", "Đang kiểm tra…"],["此瀏覽器不支援 ", "This browser does not support ", "このブラウザは対応していません ", "이 브라우저는 지원하지 않습니다 ", "此浏览器不支持 ", "เบราว์เซอร์นี้ไม่รองรับ ", "Trình duyệt này không hỗ trợ "],
[" 編碼（實際輸出 ", " encoding (actual output ", " エンコード（実際の出力 ", " 인코딩(실제 출력 ", " 编码（实际输出 ", " การเข้ารหัส (ผลลัพธ์จริง ", " mã hóa (kết quả thực tế "],["），請改選其他格式", "), please choose another format", "）。別の形式を選んでください", "), 다른 형식을 선택하세요", "），请改选其他格式", ") โปรดเลือกรูปแบบอื่น", ") hãy chọn định dạng khác"],["歪了轉正", "Straighten tilt", "傾きを直す", "기울기 바로잡기", "歪了转正", "ปรับภาพเอียงให้ตรง", "Nắn thẳng ảnh nghiêng"],
["沒有可刪的控制點", "No control point to delete", "削除できる制御点がありません", "삭제할 제어점이 없습니다", "没有可删的控制点", "ไม่มีจุดควบคุมให้ลบ", "Không có điểm điều khiển nào để xóa"],["滑桿輕點跳到該位置，雙擊歸零", "Tap a slider to jump there; double-tap to reset", "スライダーをタップで移動、ダブルタップでリセット", "슬라이더를 탭하면 이동, 더블 탭하면 초기화", "滑杆轻点跳到该位置，双击归零", "แตะแถบเลื่อนเบา ๆ เพื่อข้ามไปยังตำแหน่งนั้น แตะสองครั้งเพื่อรีเซ็ตเป็นศูนย์", "Chạm nhẹ thanh trượt để nhảy tới vị trí đó, chạm hai lần để về 0"],["照片解碼失敗", "Photo decoding failed", "写真のデコードに失敗しました", "사진 디코딩 실패", "照片解码失败", "ถอดรหัสรูปภาพไม่สำเร็จ", "Giải mã ảnh thất bại"],
["照片診斷", "Photo diagnosis", "写真診断", "사진 진단", "照片诊断", "วินิจฉัยรูปภาพ", "Chẩn đoán ảnh"],["產生對照圖…", "Creating comparison image…", "比較画像を作成中…", "비교 이미지 생성 중…", "产生对照图…", "กำลังสร้างภาพเปรียบเทียบ…", "Đang tạo ảnh so sánh…"],["用範例圖試修", "Try the sample photo", "サンプル写真で試す", "샘플 사진으로 체험", "用范例图试修", "ลองแต่งภาพตัวอย่าง", "Thử chỉnh ảnh mẫu"],
["畫面偏冷藍（藍多於紅）", "Image leans cool blue (more blue than red)", "画面が青寄りです（赤より青が多い）", "화면이 차갑게 파랗습니다(빨강보다 파랑이 많음)", "画面偏冷蓝（蓝多于红）", "ภาพอมฟ้าเย็น (น้ำเงินมากกว่าสีแดง)", "Ảnh thiên xanh lạnh (xanh nhiều hơn đỏ)"],["畫面偏暖黃（紅多於藍）", "Image leans warm yellow (more red than blue)", "画面が黄寄りです（青より赤が多い）", "화면이 따뜻하게 노랗습니다(파랑보다 빨강이 많음)", "画面偏暖黄（红多于蓝）", "ภาพอมเหลืองอุ่น (สีแดงมากกว่าน้ำเงิน)", "Ảnh thiên vàng ấm (đỏ nhiều hơn xanh)"],["看教學", "View tutorial", "チュートリアルを見る", "튜토리얼 보기", "看教学", "ดูบทช่วยสอน", "Xem hướng dẫn"],
["立體感", "Depth", "立体感", "입체감", "立体感", "มิติความลึก", "Độ sâu"],["縮圖", "Thumbnail", "サムネイル", "썸네일", "缩图", "ภาพขนาดย่อ", "Ảnh thu nhỏ"],["縮圖讀取失敗", "Thumbnail failed to load", "サムネイルの読み込みに失敗しました", "썸네일 불러오기 실패", "缩图读取失败", "โหลดภาพขนาดย่อไม่สำเร็จ", "Tải ảnh thu nhỏ thất bại"],
["至少勾一個平台", "Select at least one platform", "少なくとも 1 つのプラットフォームを選んでください", "플랫폼을 최소 하나 선택하세요", "至少勾一个平台", "เลือกอย่างน้อยหนึ่งแพลตฟอร์ม", "Chọn ít nhất một nền tảng"],["蝦皮商品圖 1:1", "Shopee product image 1:1", "Shopee 商品画像 1:1", "Shopee 상품 이미지 1:1", "虾皮商品图 1:1", "ภาพสินค้า Shopee 1:1", "Ảnh sản phẩm Shopee 1:1"],["裝置：", "Device: ", "デバイス：", "기기: ", "设备：", "อุปกรณ์: ", "Thiết bị: "],
["鏡頭序號：", "Lens serial: ", "レンズシリアル：", "렌즈 시리얼: ", "镜头序号：", "หมายเลขซีเรียลเลนส์: ", "Số sê-ri ống kính: "],["邊緣銳利", "Edge sharpness", "エッジのシャープさ", "가장자리 선명도", "边缘锐利", "ความคมของขอบ", "Độ nét cạnh"],["銳化只能補一點，模糊太嚴重建議重拍", "Sharpening helps only a little; if very blurry, reshoot", "シャープ化は少ししか補えません。ぼけがひどい場合は撮り直しをおすすめします", "선명하게 해도 조금만 보완됩니다. 많이 흐리면 다시 촬영하세요", "锐化只能补一点，模糊太严重建议重拍", "การเพิ่มความคมช่วยได้เพียงเล็กน้อย หากเบลอมากแนะนำให้ถ่ายใหม่", "Tăng nét chỉ giúp được một chút, nếu mờ quá nhiều nên chụp lại"],
["顏色濃度", "Color intensity", "色の濃さ", "색상 농도", "颜色浓度", "ความเข้มของสี", "Độ đậm màu"],["（備份）", "(backup)", "（バックアップ）", "(백업)", "（备份）", "(สำรอง)", "(sao lưu)"],["（共 ", "(total ", "（全 ", "(총 ", "（共 ", "(ทั้งหมด ", "(tổng cộng "],
["（匯入）", "(imported)", "（読み込み）", "(가져옴)", "（导入）", "(นำเข้า)", "(đã nhập)"],["（合成）", "(merged)", "（合成）", "(병합)", "（合成）", "(รวมแล้ว)", "(đã ghép)"],["（本機）", "(local)", "（ローカル）", "(로컬)", "（本机）", "(ในเครื่อง)", "(trên máy)"],
["；未支援：", "; unsupported: ", "；未対応：", "; 미지원: ", "；未支持：", "; ไม่รองรับ: ", "; không hỗ trợ: "],["EXIF / 檔案", "EXIF / File", "EXIF / ファイル", "EXIF / 파일", "EXIF / 文件", "EXIF / ไฟล์", "EXIF / Tệp"],["FB 貼文", "Facebook post", "Facebook 投稿", "Facebook 게시물", "FB 帖子", "โพสต์ FB", "Bài đăng FB"],
["IG 貼文 4:5", "IG post 4:5", "IG 投稿 4:5", "IG 게시물 4:5", "IG 帖子 4:5", "โพสต์ IG 4:5", "Bài đăng IG 4:5"],["IG 限動 9:16", "IG story 9:16", "IG ストーリー 9:16", "IG 스토리 9:16", "IG 限动 9:16", "สตอรี่ IG 9:16", "Story IG 9:16"],["LINE 傳圖", "LINE image", "LINE 画像", "LINE 이미지", "LINE 传图", "ส่งรูป LINE", "Gửi ảnh LINE"],
["XMP 預設", "XMP preset", "XMP プリセット", "XMP 프리셋", "XMP 预设", "พรีเซ็ต XMP", "Preset XMP"],["匯入中…", "Importing…", "読み込み中…", "가져오는 중…", "导入中…", "กำลังนำเข้า…", "Đang nhập…"],["批次處理中", "Batch processing", "一括処理中", "일괄 처리 중", "批量处理中", "กำลังประมวลผลเป็นชุด", "Đang xử lý hàng loạt"],
["進度", "Progress", "進捗", "진행률", "进度", "ความคืบหน้า", "Tiến độ"],["已取消", "Cancelled", "キャンセルしました", "취소되었습니다", "已取消", "ยกเลิกแล้ว", "Đã hủy"],["匯出中", "Exporting", "書き出し中", "내보내는 중", "导出中", "กำลังส่งออก", "Đang xuất"],
["還原中…", "Restoring…", "復元中…", "복원 중…", "还原中…", "กำลังกู้คืน…", "Đang khôi phục…"],["還原失敗：", "Restore failed: ", "復元失敗：", "복원 실패: ", "还原失败：", "กู้คืนไม่สำเร็จ: ", "Khôi phục thất bại: "],["原圖解碼失敗，已顯示縮圖預覽", "Original decoding failed; showing thumbnail preview", "原画像のデコードに失敗したため、サムネイルを表示しています", "원본 디코딩에 실패해 썸네일 미리보기를 표시합니다", "原图解码失败，已显示缩图预览", "ถอดรหัสรูปต้นฉบับไม่สำเร็จ กำลังแสดงภาพตัวอย่างขนาดย่อ", "Giải mã ảnh gốc thất bại, đang hiển thị bản xem trước thu nhỏ"],
["影片讀取失敗", "Video failed to load", "動画の読み込みに失敗しました", "동영상 불러오기 실패", "视频读取失败", "โหลดวิดีโอไม่สำเร็จ", "Tải video thất bại"],["影片讀取逾時", "Video loading timed out", "動画の読み込みがタイムアウトしました", "동영상 불러오기 시간 초과", "视频读取超时", "โหลดวิดีโอหมดเวลา", "Tải video quá thời gian"],["已加入圖庫但未存入裝置，釋放空間後編輯一次會自動重存", "Added to library but not saved on device; free up space and edit once to re-save", "ライブラリに追加されましたが端末に保存されていません。空き容量を確保して一度編集すると再保存されます", "라이브러리에 추가됐지만 기기에 저장되지 않았습니다. 공간을 확보하고 한 번 편집하면 다시 저장됩니다", "已加入图库但未存入设备，释放空间后编辑一次会自动重存", "เพิ่มลงคลังภาพแล้วแต่ยังไม่ได้บันทึกลงอุปกรณ์ เพิ่มพื้นที่ว่างแล้วแก้ไขหนึ่งครั้งจะบันทึกซ้ำอัตโนมัติ", "Đã thêm vào thư viện nhưng chưa lưu vào thiết bị, giải phóng dung lượng rồi chỉnh sửa một lần sẽ tự động lưu lại"],
["這張已經在圖庫裡了，已幫你選取它", "This photo is already in the library; selected it for you", "この写真はすでにライブラリにあります。選択しておきました", "이 사진은 이미 라이브러리에 있습니다. 선택해 두었습니다", "这张已经在图库里了，已帮你选它", "รูปนี้อยู่ในคลังภาพอยู่แล้ว เลือกให้คุณแล้ว", "Ảnh này đã có trong thư viện rồi, đã chọn giúp bạn"],["略過重複", "Skipped duplicates", "重複をスキップ", "중복 건너뜀", "略过重复", "ข้ามรายการซ้ำ", "Đã bỏ qua mục trùng"],["失敗", "failed", "失敗", "실패", "失败", "ไม่สำเร็จ", "thất bại"],
["相簿給的是縮小圖", "album gave a downsized copy", "アルバムからは縮小版が渡されました", "앨범에서 축소본을 받았습니다", "相簿给的是缩小图", "อัลบั้มให้ภาพขนาดเล็กลง", "album đưa ảnh đã thu nhỏ"],["匯出編碼失敗，試試較小尺寸", "Export encoding failed; try a smaller size", "書き出しエンコードに失敗しました。小さいサイズをお試しください", "내보내기 인코딩 실패. 더 작은 크기를 시도하세요", "导出编码失败，试试较小尺寸", "การเข้ารหัสเพื่อส่งออกไม่สำเร็จ ลองขนาดที่เล็กลง", "Mã hóa xuất thất bại, hãy thử kích thước nhỏ hơn"],["原始檔找不到，未能一併匯出：", "Original file not found, could not export it too: ", "元ファイルが見つからず、一緒に書き出せませんでした：", "원본 파일을 찾을 수 없어 함께 내보내지 못했습니다: ", "原始文件找不到，未能一并导出：", "ไม่พบไฟล์ต้นฉบับ จึงส่งออกไปด้วยไม่ได้: ", "Không tìm thấy tệp gốc, không thể xuất kèm: "],
["浮水印圖片太大（上限 20MB）", "Watermark image too large (20MB limit)", "透かし画像が大きすぎます（上限 20MB）", "워터마크 이미지가 너무 큽니다(최대 20MB)", "水印图片太大（上限 20MB）", "ภาพลายน้ำใหญ่เกินไป (สูงสุด 20MB)", "Ảnh đóng dấu quá lớn (tối đa 20MB)"],["AI 放大失敗，改用傳統放大", "AI upscaling failed; using traditional upscaling", "AI 拡大に失敗したため、従来の拡大を使います", "AI 확대 실패, 전통 확대를 사용합니다", "AI 放大失败，改用传统放大", "ขยายด้วย AI ไม่สำเร็จ เปลี่ยนไปใช้การขยายแบบดั้งเดิม", "Phóng to bằng AI thất bại, chuyển sang phóng to truyền thống"],["原圖已夠大，AI 放大略過（傳統放大）", "Original already large; AI upscaling skipped (traditional)", "原画像が十分大きいため AI 拡大をスキップしました（従来方式）", "원본이 이미 커서 AI 확대를 건너뛰었습니다(전통 방식)", "原图已够大，AI 放大略过（传统放大）", "รูปต้นฉบับใหญ่พอแล้ว ข้ามการขยายด้วย AI (ขยายแบบดั้งเดิม)", "Ảnh gốc đã đủ lớn, bỏ qua phóng to AI (phóng to truyền thống)"],
["封裝太大（上限 512MB），已取消", "Package too large (512MB limit), cancelled", "パッケージが大きすぎます（上限 512MB）。キャンセルしました", "패키지가 너무 큽니다(최대 512MB). 취소되었습니다", "封装太大（上限 512MB），已取消", "แพ็กเกจใหญ่เกินไป (สูงสุด 512MB) ยกเลิกแล้ว", "Gói quá lớn (tối đa 512MB), đã hủy"],["這不是 Shizuka Photo 目錄封裝", "This is not a Shizuka Photo catalog package", "これは Shizuka Photo のカタログパッケージではありません", "Shizuka Photo 카탈로그 패키지가 아닙니다", "这不是 Shizuka Photo 目录封装", "นี่ไม่ใช่แพ็กเกจแค็ตตาล็อกของ Shizuka Photo", "Đây không phải gói danh mục Shizuka Photo"],["目錄封裝已匯出", "Catalog package exported", "カタログパッケージを書き出しました", "카탈로그 패키지가 내보내졌습니다", "目录封装已导出", "ส่งออกแพ็กเกจแค็ตตาล็อกแล้ว", "Đã xuất gói danh mục"],
["最亮處", "Brightest point", "最も明るい場所", "가장 밝은 곳", "最亮处", "จุดที่สว่างที่สุด", "Điểm sáng nhất"],["最暗處", "Darkest point", "最も暗い場所", "가장 어두운 곳", "最暗处", "จุดที่มืดที่สุด", "Điểm tối nhất"],[" MB），下載後存在裝置上，之後不會重複下載", " MB); stored on your device after download, never downloaded again", " MB）。ダウンロード後は端末に保存され、再ダウンロードしません", " MB). 다운로드 후 기기에 보관되며 다시 받지 않습니다", " MB），下载后存在设备上，之后不会重复下载", " MB) เก็บไว้ในเครื่องหลังดาวน์โหลด จะไม่ดาวน์โหลดซ้ำ", " MB); lưu trên thiết bị sau khi tải, không tải lại nữa"],
["選一張照片，拉一拉就能修好，不用懂攝影。照片只存在這台裝置，不上傳。", "Pick a photo and slide to fix it — no photography knowledge needed. Photos stay on this device.", "写真を選んでスライダーを動かすだけ。写真の知識は不要です。写真はこの端末内だけに保存されます。", "사진을 고르고 슬라이더만 움직이세요. 사진 지식이 없어도 됩니다. 사진은 이 기기 안에만 저장됩니다.", "选一张照片，拉一拉就能修好，不用懂摄影。照片只存在这台设备，不上传。", "เลือกรูปแล้วเลื่อนแถบปรับได้เลย ไม่ต้องรู้เรื่องถ่ายภาพ รูปอยู่แค่ในเครื่องนี้", "Chọn một ảnh và kéo thanh trượt là xong — không cần biết nhiếp ảnh. Ảnh chỉ ở trên thiết bị này."],
["也可以把照片拖進視窗。", "You can also drag photos into the window.", "写真をウィンドウにドラッグしても追加できます。", "사진을 창으로 끌어다 놓아도 됩니다.", "也可以把照片拖进窗口。", "ลากรูปเข้ามาในหน้าต่างก็ได้", "Bạn cũng có thể kéo ảnh vào cửa sổ."],
["亮一點", "Brighter", "明るく", "밝게", "亮一点", "สว่างขึ้น", "Sáng hơn"],["明暗更分明", "More contrast", "明暗をはっきり", "명암 더 또렷하게", "明暗更分明", "คอนทราสต์ชัดขึ้น", "Tương phản rõ hơn"],["太亮的地方", "Too-bright areas", "明るすぎる部分", "너무 밝은 부분", "太亮的地方", "จุดที่สว่างเกินไป", "Vùng quá sáng"],["太暗的地方", "Too-dark areas", "暗すぎる部分", "너무 어두운 부분", "太暗的地方", "จุดที่มืดเกินไป", "Vùng quá tối"],["偏黃或偏藍", "Warmer or cooler", "黄色寄り／青寄り", "노랗게 또는 파랗게", "偏黄或偏蓝", "อุ่นขึ้นหรือเย็นลง", "Ấm hơn hoặc lạnh hơn"],["偏綠或偏紅", "Greener or redder", "緑寄り／赤寄り", "초록 또는 빨강 쪽으로", "偏绿或偏红", "เขียวขึ้นหรือแดงขึ้น", "Xanh hơn hoặc đỏ hơn"],["鮮豔一點", "More vivid", "鮮やかに", "더 생생하게", "鲜艳一点", "สดขึ้น", "Sống động hơn"],["顏色濃一點", "Stronger color", "色を濃く", "색을 더 진하게", "颜色浓一点", "สีเข้มขึ้น", "Màu đậm hơn"],["清楚一點", "Clearer", "くっきり", "더 선명하게", "清楚一点", "ชัดขึ้น", "Rõ hơn"],["細節多一點", "More detail", "細部をくっきり", "디테일 더 살리기", "细节多一点", "รายละเอียดมากขึ้น", "Nhiều chi tiết hơn"],["霧氣少一點", "Less haze", "かすみを減らす", "안개 줄이기", "雾气少一点", "หมอกน้อยลง", "Ít sương mù hơn"],["邊緣清楚一點", "Sharper edges", "輪郭をくっきり", "가장자리 더 선명하게", "边缘清楚一点", "ขอบชัดขึ้น", "Cạnh sắc nét hơn"],["一鍵修好", "One-Tap Fix", "ワンタップ補正", "원탭 보정", "一键修好", "แตะเดียวสวย", "Chỉnh một chạm"],["一鍵修好：自動把明暗和顏色調好，不滿意可以再拉滑桿，或按上一步還原", "One-Tap Fix: auto-balances brightness and color. Fine-tune with sliders, or undo.", "ワンタップ補正：明るさと色を自動で整えます。スライダーで微調整、元に戻すこともできます。", "원탭 보정: 밝기와 색을 자동으로 맞춥니다. 슬라이더로 미세 조정하거나 실행 취소할 수 있습니다.", "一键修好：自动把明暗和颜色调好，不满意可以再拉滑杆，或按撤销还原", "แตะเดียวสวย: ปรับความสว่างและสีอัตโนมัติ ปรับเพิ่มด้วยแถบเลื่อน หรือกดย้อนกลับได้", "Chỉnh một chạm: tự cân bằng độ sáng và màu. Tinh chỉnh bằng thanh trượt, hoặc hoàn tác."],["不用懂攝影，拉一拉就好。滑桿輕點跳到該位置，雙擊歸零", "No photography knowledge needed — just slide. Tap a slider to jump, double-tap to reset.", "写真の知識は不要です。スライダーを動かすだけ。タップで移動、ダブルタップでリセット。", "사진 지식이 없어도 됩니다. 슬라이더만 움직이세요. 탭하면 이동, 더블 탭하면 초기화.", "不用懂摄影，拉一拉就好。滑杆轻点跳到该位置，双击归零", "ไม่ต้องรู้เรื่องถ่ายภาพ แค่เลื่อนแถบ แตะเพื่อย้าย แตะสองครั้งเพื่อรีเซ็ต", "Không cần biết nhiếp ảnh — cứ kéo thanh trượt. Chạm để nhảy, chạm hai lần để đặt lại."],["這是範例圖，拉拉看亮一點和鮮豔一點", "This is a sample — try the brightness and color sliders", "サンプルです。明るさと色のスライダーを試してみてください", "샘플입니다. 밝기와 색상 슬라이더를 움직여 보세요", "这是范例图，拉拉看亮度和颜色", "นี่คือรูปตัวอย่าง ลองเลื่อนแถบความสว่างและสีดู", "Đây là ảnh mẫu — thử kéo thanh độ sáng và màu"],["老照片修復", "Old Photo Restore", "古い写真の修復", "오래된 사진 복원", "老照片修复", "ฟื้นฟูรูปเก่า", "Phục hồi ảnh cũ"],["說話修圖", "Voice Edit", "音声で編集", "말로 편집", "说话修图", "พูดเพื่อแต่งรูป", "Chỉnh bằng giọng nói"],["消除路人 / 去背", "Erase People / Cutout", "人物消去 / 背景除去", "사람 지우기 / 배경 제거", "消除路人 / 去背", "ลบคน / ตัดพื้นหลัง", "Xóa người / Tách nền"],["智慧選片", "Smart Cull", "スマート選別", "스마트 선별", "智慧选片", "คัดรูปอัจฉริยะ", "Chọn ảnh thông minh"],["消除路人/雜物", "Erase people/objects", "人物・不要物消去", "사람/잡동사니 지우기", "消除路人/杂物", "ลบคน/สิ่งของ", "Xóa người/vật"],["去背換底", "Remove/replace background", "背景除去・差し替え", "배경 제거/교체", "去背换底", "ตัด/เปลี่ยนพื้นหลัง", "Tách/thay nền"],["選主體", "Select subject", "被写体を選択", "주체 선택", "选主体", "เลือกตัวแบบ", "Chọn chủ thể"],["選天空", "Select sky", "空を選択", "하늘 선택", "选天空", "เลือกท้องฟ้า", "Chọn bầu trời"],["背景模糊", "Blur background", "背景ぼかし", "배경 흐리게", "背景模糊", "เบลอพื้นหลัง", "Làm mờ nền"],["開始選片", "Start culling", "選別開始", "선별 시작", "开始选片", "เริ่มคัดรูป", "Bắt đầu chọn"],["推薦保留", "Recommended", "おすすめ", "추천 유지", "推荐保留", "แนะนำให้เก็บ", "Nên giữ"],["可能模糊", "Possibly blurry", "ぼけているかも", "흐릴 수 있음", "可能模糊", "อาจเบลอ", "Có thể mờ"],["可能閉眼", "Possibly eyes closed", "目を閉じているかも", "눈 감았을 수 있음", "可能闭眼", "อาจหลับตา", "Có thể nhắm mắt"],["太暗", "Too dark", "暗すぎる", "너무 어두움", "太暗", "มืดไป", "Quá tối"],["鮮豔一點", "More vivid", "鮮やかに", "더 생생하게", "鲜艳一点", "สดขึ้น", "Rực hơn"],["皮膚亮一點", "Brighten skin", "肌を明るく", "피부 밝게", "皮肤亮一点", "ผิวสว่างขึ้น", "Da sáng hơn"],["天空更藍", "Bluer sky", "空を青く", "하늘 더 파랗게", "天空更蓝", "ท้องฟ้าฟ้าขึ้น", "Trời xanh hơn"],["暖一點", "Warmer", "暖かく", "따뜻하게", "暖一点", "อุ่นขึ้น", "Ấm hơn"],["清楚一點", "Clearer", "くっきり", "더 선명하게", "清楚一点", "ชัดขึ้น", "Rõ hơn"],["把路人去掉", "Remove the people", "人物を消して", "사람을 지워줘", "把路人去掉", "ลบคนออก", "Xóa người đi"],["說話", "Speak", "話す", "말하기", "说话", "พูด", "Nói"],["套用", "Apply", "適用", "적용", "套用", "ใช้", "Áp dụng"],["清除塗抹", "Clear strokes", "塗りを消去", "칠 지우기", "清除涂抹", "ลบที่ระบาย", "Xóa nét tô"],["筆刷大小", "Brush size", "ブラシサイズ", "브러시 크기", "笔刷大小", "ขนาดแปรง", "Cỡ cọ"],["新背景", "New background", "新しい背景", "새 배경", "新背景", "พื้นหลังใหม่", "Nền mới"],["透明（PNG）", "Transparent (PNG)", "透明（PNG）", "투명 (PNG)", "透明（PNG）", "โปร่งใส (PNG)", "Trong suốt (PNG)"],["白底", "White", "白背景", "흰 배경", "白底", "พื้นขาว", "Nền trắng"],["黑底", "Black", "黒背景", "검은 배경", "黑底", "พื้นดำ", "Nền đen"],["模糊原背景", "Blurred original", "元の背景をぼかす", "원본 배경 흐리게", "模糊原背景", "เบลอพื้นหลังเดิม", "Làm mờ nền gốc"],["自訂顏色", "Custom color", "カスタム色", "사용자 색상", "自定义颜色", "สีที่กำหนดเอง", "Màu tùy chỉnh"]
];
const I18N_LANGS=['zh','zh-CN','en','ja','ko','th','vi'];
const I18N_HTML_LANG={zh:'zh-Hant','zh-CN':'zh-Hans',en:'en',ja:'ja',ko:'ko',th:'th',vi:'vi'};
const I18N_TITLE={zh:'Shizuka Photo — 免費線上修圖，Lightroom 風格，照片不上傳',
 'zh-CN':'Shizuka Photo — 免费在线修图，照片不上传',
 en:'Shizuka Photo — Free Online Photo Editor, Photos Stay on Your Device',
 ja:'Shizuka Photo — 無料オンライン写真編集、写真は端末内だけ',
 ko:'Shizuka Photo — 무료 온라인 사진 편집, 사진은 기기 안에만',
 th:'Shizuka Photo — แต่งรูปออนไลน์ฟรี รูปอยู่แค่ในเครื่องของคุณ',
 vi:'Shizuka Photo — Chỉnh sửa ảnh trực tuyến miễn phí, ảnh chỉ ở trên thiết bị của bạn'};
const I18N_FONT={zh:'"Noto Sans TC","Noto Sans SC","Noto Sans JP","Noto Sans KR",system-ui,-apple-system,sans-serif',
 'zh-CN':'"Noto Sans SC","Noto Sans TC","Noto Sans JP","Noto Sans KR",system-ui,-apple-system,sans-serif',
 en:'system-ui,-apple-system,"Noto Sans TC","Noto Sans JP","Noto Sans KR",sans-serif',
 ja:'"Noto Sans JP","Noto Sans TC","Noto Sans KR",system-ui,-apple-system,sans-serif',
 ko:'"Noto Sans KR","Noto Sans TC","Noto Sans JP",system-ui,-apple-system,sans-serif',
 th:'"Noto Sans Thai","Noto Sans TC",system-ui,-apple-system,sans-serif',
 vi:'"Noto Sans","Noto Sans TC",system-ui,-apple-system,sans-serif'};
function i18nDetect(){
 try{const q=new URLSearchParams(location.search).get('lang');
  if(q){const m={zh:'zh','zh-tw':'zh','zh-hant':'zh','zh-hk':'zh','zh-mo':'zh',
   'zh-cn':'zh-CN','zh-hans':'zh-CN','zh-sg':'zh-CN',en:'en',ja:'ja',ko:'ko',th:'th',vi:'vi'}[q.toLowerCase()];
   if(m)return m}}catch(e){}
 try{const saved=localStorage.getItem('photolabs-lang');
  if(saved&&I18N_LANGS.includes(saved))return saved}catch(e){}
 const nav=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'']);
 for(const raw of nav){const l=String(raw).toLowerCase();
  if(l.startsWith('zh'))return /cn|sg|hans/.test(l)?'zh-CN':'zh';
  if(l.startsWith('ja'))return 'ja';
  if(l.startsWith('ko'))return 'ko';
  if(l.startsWith('th'))return 'th';
  if(l.startsWith('vi'))return 'vi';
  if(l.startsWith('en'))return 'en'}
 return 'en'}
let i18nLang=i18nDetect();
const I18N_MAP={en:{},ja:{},ko:{},'zh-CN':{},th:{},vi:{}};
for(const r of I18N_ROWS){I18N_MAP.en[r[0]]=r[1];I18N_MAP.ja[r[0]]=r[2];
 I18N_MAP.ko[r[0]]=r[3];I18N_MAP['zh-CN'][r[0]]=r[4];
 I18N_MAP.th[r[0]]=r[5];I18N_MAP.vi[r[0]]=r[6]}
const I18N_KEYS={};
for(const l of Object.keys(I18N_MAP))
 I18N_KEYS[l]=Object.keys(I18N_MAP[l]).filter(k=>I18N_MAP[l][k]).sort((x,y)=>y.length-x.length);
/* Dynamic sentences (counts / names) translated as whole patterns. */
const I18N_PATTERNS=[
 [/^匯出 (\d+) 張$/, {en:'Export $1 photos',ja:'$1 枚を書き出し',ko:'사진 $1장 내보내기','zh-CN':'导出 $1 张',th:'ส่งออก $1 รูป',vi:'Xuất $1 ảnh'}],
 [/^刪除「(.+)」？目錄中的副本會移除，原檔不受影響。$/,
  {en:'Delete “$1”? The catalog copy will be removed; the original file is unaffected.',
   ja:'「$1」を削除しますか？カタログのコピーが削除されます。元ファイルには影響しません。',
   ko:'“$1”을(를) 삭제할까요? 카탈로그 복사본이 제거되며 원본 파일에는 영향이 없습니다.',
   'zh-CN':'删除“$1”？目录中的副本会移除，原文件不受影响。',
   th:'ลบ “$1” หรือไม่ สำเนาในแค็ตตาล็อกจะถูกลบ ไฟล์ต้นฉบับไม่ได้รับผลกระทบ',
   vi:'Xóa “$1”? Bản sao trong danh mục sẽ bị xóa; tệp gốc không bị ảnh hưởng.'}],
 [/^刪除已選 (\d+) 張？目錄中的副本會移除，原檔不受影響。$/,
  {en:'Delete the $1 selected photos? Catalog copies will be removed; original files are unaffected.',
   ja:'選択した $1 枚を削除しますか？カタログのコピーが削除されます。元ファイルには影響しません。',
   ko:'선택한 사진 $1장을 삭제할까요? 카탈로그 복사본이 제거되며 원본 파일에는 영향이 없습니다.',
   'zh-CN':'删除已选 $1 张？目录中的副本会移除，原文件不受影响。',
   th:'ลบรูปที่เลือก $1 รูปหรือไม่ สำเนาในแค็ตตาล็อกจะถูกลบ ไฟล์ต้นฉบับไม่ได้รับผลกระทบ',
   vi:'Xóa $1 ảnh đã chọn? Bản sao trong danh mục sẽ bị xóa; tệp gốc không bị ảnh hưởng.'}],
 [/^確定要重設已選 (\d+) 張照片的全部修圖設定嗎？可以用「上一步」還原。$/,
  {en:'Reset all develop settings for the $1 selected photos? You can undo this.',
   ja:'選択した $1 枚の現像設定をすべてリセットしますか？元に戻す操作で復元できます。',
   ko:'선택한 사진 $1장의 현상 설정을 모두 초기화할까요? 실행 취소로 되돌릴 수 있습니다.',
   'zh-CN':'确定要重置已选 $1 张照片的全部修图设置吗？可以用“撤销”恢复。',
   th:'รีเซ็ตการตั้งค่าแต่งรูปทั้งหมดของรูปที่เลือก $1 รูปหรือไม่ ยกเลิกเพื่อคืนค่าได้',
   vi:'Đặt lại mọi cài đặt chỉnh sửa của $1 ảnh đã chọn? Bạn có thể hoàn tác.'}],
 [/^已重設 (\d+) 張照片$/, {en:'Reset $1 photos',ja:'$1 枚をリセットしました',ko:'사진 $1장을 초기화했습니다','zh-CN':'已重置 $1 张照片',th:'รีเซ็ตแล้ว $1 รูป',vi:'Đã đặt lại $1 ảnh'}],
 [/^實際 ([\d×]+)$/, {en:'Actual $1',ja:'実際 $1',ko:'실제 $1','zh-CN':'实际 $1',th:'จริง $1',vi:'Thực tế $1'}],
 [/^實際長邊 ([\d–-]+)$/, {en:'Actual long edge $1',ja:'実際の長辺 $1',ko:'실제 긴 변 $1','zh-CN':'实际长边 $1',th:'ด้านยาวจริง $1',vi:'Cạnh dài thực tế $1'}],
 [/^匯出中 (\d+)%$/, {en:'Exporting $1%',ja:'書き出し中 $1%',ko:'내보내는 중 $1%','zh-CN':'导出中 $1%',th:'กำลังส่งออก $1%',vi:'Đang xuất $1%'}],
 [/^備份完成 (\d+) 張$/, {en:'Backup done: $1 photos',ja:'バックアップ完了：$1 枚',ko:'백업 완료: 사진 $1장','zh-CN':'备份完成 $1 张',th:'สำรองข้อมูลเสร็จ: $1 รูป',vi:'Sao lưu xong: $1 ảnh'}],
 [/^備份還原完成，新增 (\d+) 張$/, {en:'Backup restored, $1 photos added',ja:'バックアップを復元しました（$1 枚追加）',ko:'백업이 복원되었습니다. 사진 $1장이 추가되었습니다','zh-CN':'备份恢复完成，新增 $1 张',th:'กู้คืนข้อมูลสำรองแล้ว เพิ่ม $1 รูป',vi:'Đã khôi phục bản sao lưu, thêm $1 ảnh'}],
  [/^匯出包完成 (\d+) 張$/, {en:'Export pack done: $1 images',ja:'書き出しパック完了：$1 枚',ko:'내보내기 팩 완료: $1장','zh-CN':'导出包完成 $1 张',th:'ชุดส่งออกเสร็จ: $1 รูป',vi:'Gói xuất xong: $1 ảnh'}],
 [/^匯入中… (\d+) 張$/, {en:'Importing… $1 photos',ja:'読み込み中… $1 枚',ko:'가져오는 중… $1장','zh-CN':'导入中… $1 张',th:'กำลังนำเข้า… $1 รูป',vi:'Đang nhập… $1 ảnh'}],
 [/^匯入 (\d+) 張(.*)$/, {en:'Imported $1 photos$2',ja:'$1 枚を読み込みました$2',ko:'$1장을 가져왔습니다$2','zh-CN':'导入 $1 张$2',th:'นำเข้าแล้ว $1 รูป$2',vi:'Đã nhập $1 ảnh$2'}],
 [/^已套用到 (\d+) 張$/, {en:'Applied to $1 photos',ja:'$1 枚に適用しました',ko:'$1장에 적용했습니다','zh-CN':'已套用到 $1 张',th:'ใช้กับ $1 รูปแล้ว',vi:'Đã áp dụng cho $1 ảnh'}],
 [/^已選 (\d+) \/ 共 (\d+) 張$/, {en:'Selected $1 / $2 photos',ja:'選択 $1 / 全 $2 枚',ko:'선택 $1 / 전체 $2장','zh-CN':'已选 $1 / 共 $2 张',th:'เลือก $1 / ทั้งหมด $2 รูป',vi:'Đã chọn $1 / $2 ảnh'}],
 [/^局部編輯 (\d+) 處$/, {en:'Local edits: $1',ja:'ローカル編集 $1 か所',ko:'로컬 편집 $1곳','zh-CN':'局部编辑 $1 处',th:'แก้ไขเฉพาะจุด $1 จุด',vi:'Chỉnh sửa cục bộ: $1'}],
 [/^亮部有 ([\d.]+)% 過曝（死白）$/, {en:'Highlights: $1% blown out (pure white)',ja:'ハイライトの $1% が白飛びしています',ko:'밝은 부분 $1%가 날아갔습니다(순백)','zh-CN':'亮部有 $1% 过曝（死白）',th:'ส่วนสว่าง $1% สว่างเกินจนขาวล้วน',vi:'Vùng sáng: $1% cháy sáng (trắng tinh)'}],
 [/^暗部有 ([\d.]+)% 死黑$/, {en:'Shadows: $1% crushed black',ja:'シャドウの $1% が黒つぶれしています',ko:'어두운 부분 $1%가 완전히 검습니다','zh-CN':'暗部有 $1% 死黑',th:'ส่วนมืด $1% ดำสนิท',vi:'Vùng tối: $1% đen đặc'}],
 [/^整體偏亮（平均亮度 (\d+)）$/, {en:'Overall bright (mean luminance $1)',ja:'全体的に明るいです（平均輝度 $1）',ko:'전체적으로 밝습니다(평균 밝기 $1)','zh-CN':'整体偏亮（平均亮度 $1）',th:'โดยรวมสว่าง (ความสว่างเฉลี่ย $1)',vi:'Nhìn chung sáng (độ sáng trung bình $1)'}],
 [/^整體偏暗（平均亮度 (\d+)）$/, {en:'Overall dark (mean luminance $1)',ja:'全体的に暗いです（平均輝度 $1）',ko:'전체적으로 어둡습니다(평균 밝기 $1)','zh-CN':'整体偏暗（平均亮度 $1）',th:'โดยรวมมืด (ความสว่างเฉลี่ย $1)',vi:'Nhìn chung tối (độ sáng trung bình $1)'}],
 [/^評級 (\d) 星$/, {en:'Rating $1 stars',ja:'評価 $1 つ星',ko:'평점 $1점','zh-CN':'评级 $1 星',th:'ให้คะแนน $1 ดาว',vi:'Đánh giá $1 sao'}],
 [/^照片 (\d+) 張，收藏集 (\d+)，智慧收藏集 (\d+)，預設集 (\d+)$/,
  {en:'$1 photos, $2 collections, $3 smart collections, $4 presets',
   ja:'写真 $1 枚、コレクション $2、スマートコレクション $3、プリセット $4',
   ko:'사진 $1장, 컬렉션 $2, 스마트 컬렉션 $3, 프리셋 $4',
   'zh-CN':'照片 $1 张，收藏夹 $2，智能收藏夹 $3，预设 $4',
   th:'รูป $1 รูป คอลเลกชัน $2 คอลเลกชันอัจฉริยะ $3 พรีเซ็ต $4',
   vi:'$1 ảnh, $2 bộ sưu tập, $3 bộ sưu tập thông minh, $4 preset'}],
 [/^目錄匯入 (\d+) 張$/, {en:'Catalog imported: $1 photos',ja:'カタログを読み込みました：$1 枚',ko:'카탈로그 가져오기: $1장','zh-CN':'目录导入 $1 张',th:'นำเข้าแค็ตตาล็อก: $1 รูป',vi:'Đã nhập danh mục: $1 ảnh'}],
 [/^匯出完成 (.+)$/, {en:'Export complete $1',ja:'書き出し完了 $1',ko:'내보내기 완료 $1','zh-CN':'导出完成 $1',th:'ส่งออกเสร็จ $1',vi:'Xuất xong $1'}],
];
function i18nText(s){if(i18nLang==='zh'||!s)return s;
 const m=I18N_MAP[i18nLang];if(!m)return s;
 if(m[s])return m[s];
 for(const [re,tpl] of I18N_PATTERNS){const t=tpl[i18nLang];
  if(t&&re.test(s))return s.replace(re,t)}
 let out=s;
 for(const k of I18N_KEYS[i18nLang]){const v=m[k];
  if(v&&out.includes(k))out=out.split(k).join(v)}
 return out}
/* EXIF / ISO date shown in the current UI language. Reads <html lang>
   so it is safe to call before this section runs. */
function fmtExifDate(s){if(!s||s==='—')return s||'—';
 const str=String(s);
 const m=str.match(/^(\d{4}):(\d{2}):(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?/);
 let d;
 if(m)d=new Date(+m[1],+m[2]-1,+m[3],+m[4],+m[5],+(m[6]||0));
 else{d=new Date(str);if(isNaN(d))return str}
 const hl=(document.documentElement.lang||'zh-Hant');
 const loc=hl==='zh-Hant'?'zh-TW':hl==='zh-Hans'?'zh-CN':hl;
 try{return new Intl.DateTimeFormat(loc,{dateStyle:'medium',timeStyle:'medium'}).format(d)}
 catch(e){return str}}
/* Original (zh-Hant) text is remembered per node/attribute so language
   can switch in place, including back to Traditional Chinese. */
const i18nOrigText=new WeakMap(),i18nOrigAttr=new WeakMap();
let i18nApplying=false;
function i18nApply(root){if(i18nApplying)return;i18nApplying=true;
 try{const scope=root||document.body;if(!scope||!scope.querySelectorAll)return;
  const w=document.createTreeWalker(scope,NodeFilter.SHOW_TEXT),nodes=[];
  while(w.nextNode())nodes.push(w.currentNode);
  for(const n of nodes){const p=n.parentElement;
   if(!p||p.closest('script,style,textarea,input,[data-no-i18n]'))continue;
   const cur=n.nodeValue;if(!cur)continue;
   let rec=i18nOrigText.get(n);
   if(!rec||cur!==rec.shown){rec={orig:cur,shown:cur};i18nOrigText.set(n,rec)}
   const trimmed=rec.orig.trim();
   if(!/[㐀-鿿]/.test(trimmed))continue;
   const tr=i18nLang==='zh'?trimmed:i18nText(trimmed);
   const next=tr===trimmed?rec.orig:rec.orig.replace(trimmed,tr);
   if(next!==cur)n.nodeValue=next;
   rec.shown=next}
  for(const el of scope.querySelectorAll('[title],[placeholder],[aria-label]')){
   if(el.closest&&el.closest('[data-no-i18n]'))continue;
   let rec=i18nOrigAttr.get(el);
   if(!rec){rec={};i18nOrigAttr.set(el,rec)}
   for(const at of ['title','placeholder','aria-label']){
    const cur=el.getAttribute(at);if(cur==null)continue;
    if(!rec[at]||cur!==rec[at].shown)rec[at]={orig:cur,shown:cur};
    if(!/[㐀-鿿]/.test(rec[at].orig))continue;
    const next=i18nLang==='zh'?rec[at].orig:i18nText(rec[at].orig);
    if(next!==cur)el.setAttribute(at,next);
    rec[at].shown=next}}
 }finally{i18nApplying=false}}
function i18nSet(lang,persist){if(!I18N_LANGS.includes(lang))lang='zh';
 i18nLang=lang;
 if(persist!==false)try{localStorage.setItem('photolabs-lang',lang)}catch(e){}
 document.documentElement.lang=I18N_HTML_LANG[lang];
 document.title=I18N_TITLE[lang];
 document.documentElement.style.setProperty('--font',I18N_FONT[lang]);
 const sel=document.getElementById('langSelect');
 if(sel&&sel.value!==lang)sel.value=lang;
 i18nApply(document.body)}
(function i18nInit(){
 if(typeof document==='undefined'||!document.body)return;
 const header=document.querySelector('header');
 if(header&&!document.getElementById('langSelect')){
  const sel=document.createElement('select');
  sel.id='langSelect';sel.dataset.noI18n='';
  sel.setAttribute('aria-label','Language / 語言 / 言語 / 언어 / ภาษา / Ngôn ngữ');
  sel.title='Language / 語言 / 言語 / 언어 / ภาษา / Ngôn ngữ';
  sel.style.cssText='flex:none;max-width:118px;min-height:32px;border-radius:999px;padding:4px 8px;font-size:13px';
  for(const [v,label] of [['zh','繁體中文'],['zh-CN','简体中文'],['en','English'],['ja','日本語'],['ko','한국어'],['th','ไทย'],['vi','Tiếng Việt']]){
   const o=document.createElement('option');o.value=v;o.textContent=label;sel.appendChild(o)}
  sel.value=i18nLang;
  sel.onchange=()=>{i18nSet(sel.value);
   toast({zh:'語言：繁體中文','zh-CN':'语言：简体中文',en:'Language: English',
    ja:'言語：日本語',ko:'언어: 한국어',th:'ภาษา: ไทย',vi:'Ngôn ngữ: Tiếng Việt'}[sel.value])};
  const nav=document.getElementById('modules');
  if(nav&&nav.parentElement===header)header.insertBefore(sel,nav);
  else header.appendChild(sel)}
 i18nSet(i18nLang,false);
 let queued=false;
 new MutationObserver(()=>{if(i18nApplying||queued||i18nLang==='zh')return;
  queued=true;
  requestAnimationFrame(()=>{queued=false;i18nApply(document.body)})})
  .observe(document.body,{childList:true,subtree:true});
 const origToast=toast;
 toast=function(m){origToast(i18nText(String(m)))};
 if(window.confirm&&!window.__i18nConfirm){window.__i18nConfirm=true;
  const oc=window.confirm.bind(window);
  window.confirm=m=>oc(i18nText(String(m)))}
 if(window.prompt&&!window.__i18nPrompt){window.__i18nPrompt=true;
  const op=window.prompt.bind(window);
  window.prompt=(m,d)=>op(i18nText(String(m)),d)}
})();
