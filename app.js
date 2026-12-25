// photolabs — original independent photo editor. No AI/ML anywhere: traditional signal processing only.
if(!window.structuredClone)window.structuredClone=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v));
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2600)}
/* Lucide icons (ISC License, lucide-static v1.96.0) — inline SVG paths bundled locally for offline PWA use; full license in vendor/LICENSE-lucide.txt. */
const LUCIDE={"library":"<path d=\"m16 6 4 14\" /> <path d=\"M12 6v14\" /> <path d=\"M8 8v12\" /> <path d=\"M4 4v16\" />","sliders-horizontal":"<path d=\"M10 5H3\" /> <path d=\"M12 19H3\" /> <path d=\"M14 3v4\" /> <path d=\"M16 17v4\" /> <path d=\"M21 12h-9\" /> <path d=\"M21 19h-5\" /> <path d=\"M21 5h-7\" /> <path d=\"M8 10v4\" /> <path d=\"M8 12H3\" />","map":"<path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\" /> <path d=\"M15 5.764v15\" /> <path d=\"M9 3.236v15\" />","book-open":"<path d=\"M12 5v16\" /> <path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" />","monitor-play":"<path d=\"M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z\" /> <path d=\"M12 17v4\" /> <path d=\"M8 21h8\" /> <rect x=\"2\" y=\"3\" width=\"20\" height=\"14\" rx=\"2\" />","printer":"<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\" /> <path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\" /> <rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\" />","globe":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /> <path d=\"M2 12h20\" />","image-plus":"<path d=\"M16 5h6\" /> <path d=\"M19 2v6\" /> <path d=\"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5\" /> <path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\" /> <circle cx=\"9\" cy=\"9\" r=\"2\" />","folder-open":"<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\" />","download":"<path d=\"M12 15V3\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <path d=\"m7 10 5 5 5-5\" />","database":"<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\" /> <path d=\"M3 5v14a9 3 0 0 0 18 0V5\" /> <path d=\"M3 12a9 3 0 0 0 18 0\" />","layout-grid":"<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" />","zoom-in":"<circle cx=\"11\" cy=\"11\" r=\"8\" /> <line x1=\"21\" x2=\"16.65\" y1=\"21\" y2=\"16.65\" /> <line x1=\"11\" x2=\"11\" y1=\"8\" y2=\"14\" /> <line x1=\"8\" x2=\"14\" y1=\"11\" y2=\"11\" />","columns-2":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"M12 3v18\" />","layout-dashboard":"<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\" /> <rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\" />","search":"<path d=\"m21 21-4.34-4.34\" /> <circle cx=\"11\" cy=\"11\" r=\"8\" />","star":"<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />","flag":"<path d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\" />","x":"<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />","plus":"<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />","trash-2":"<path d=\"M10 11v6\" /> <path d=\"M14 11v6\" /> <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" /> <path d=\"M3 6h18\" /> <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />","copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" /> <path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" />","layers":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" /> <path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" /> <path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />","gallery-horizontal":"<path d=\"M2 3v18\" /> <rect width=\"12\" height=\"18\" x=\"6\" y=\"3\" rx=\"2\" /> <path d=\"M22 3v18\" />","folder":"<path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\" />","folder-heart":"<path d=\"M10.638 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v3.417\" /> <path d=\"M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z\" />","settings-2":"<path d=\"M14 17H5\" /> <path d=\"M19 7h-9\" /> <circle cx=\"17\" cy=\"17\" r=\"3\" /> <circle cx=\"7\" cy=\"7\" r=\"3\" />","tags":"<path d=\"M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z\" /> <path d=\"M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193\" /> <circle cx=\"10.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\" />","tag":"<path d=\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\" /> <circle cx=\"7.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />","video":"<path d=\"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\" /> <rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\" />","scissors":"<circle cx=\"6\" cy=\"6\" r=\"3\" /> <path d=\"M8.12 8.12 12 12\" /> <path d=\"M20 4 8.12 15.88\" /> <circle cx=\"6\" cy=\"18\" r=\"3\" /> <path d=\"M14.8 14.8 20 20\" />","camera":"<path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\" /> <circle cx=\"12\" cy=\"13\" r=\"3\" />","file-json":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1\" /> <path d=\"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1\" />","upload":"<path d=\"M12 3v12\" /> <path d=\"m17 8-5-5-5 5\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" />","compass":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\" />","palette":"<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\" /> <circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />","bookmark":"<path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\" />","bookmark-plus":"<path d=\"M12 7v6\" /> <path d=\"M15 10H9\" /> <path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\" />","history":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /> <path d=\"M3 3v5h5\" /> <path d=\"M12 7v5l4 2\" />","undo-2":"<path d=\"M9 14 4 9l5-5\" /> <path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11\" />","redo-2":"<path d=\"m15 14 5-5-5-5\" /> <path d=\"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13\" />","clipboard-copy":"<path d=\"m15 11-3 3 3 3\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v4\" /> <path d=\"M20 14h-8\" /> <path d=\"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2\" /> <rect x=\"8\" y=\"2\" width=\"8\" height=\"4\" rx=\"1\" />","clipboard-paste":"<path d=\"M12 14h8\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v2.37\" /> <path d=\"m17 17 3-3-3-3\" /> <path d=\"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.37\" /> <rect x=\"8\" y=\"2\" width=\"8\" height=\"4\" rx=\"1\" />","rotate-ccw":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /> <path d=\"M3 3v5h5\" />","eye":"<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />","crop":"<path d=\"M6 2v14a2 2 0 0 0 2 2h14\" /> <path d=\"M18 22V8a2 2 0 0 0-2-2H2\" />","brush":"<path d=\"m11 10 3 3\" /> <path d=\"M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z\" /> <path d=\"M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031\" />","square-split-horizontal":"<path d=\"M12 2v20\" /> <path d=\"M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3\" /> <path d=\"M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3\" />","circle-dot":"<circle cx=\"12\" cy=\"12\" r=\"1\" /> <circle cx=\"12\" cy=\"12\" r=\"10\" />","bandage":"<path d=\"M10 10.01h.01\" /> <path d=\"M10 14.01h.01\" /> <path d=\"M14 10.01h.01\" /> <path d=\"M14 14.01h.01\" /> <path d=\"M18 6v12\" /> <path d=\"M6 6v12\" /> <rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"2\" />","scan-eye":"<path d=\"M3 7V5a2 2 0 0 1 2-2h2\" /> <path d=\"M17 3h2a2 2 0 0 1 2 2v2\" /> <path d=\"M21 17v2a2 2 0 0 1-2 2h-2\" /> <path d=\"M7 21H5a2 2 0 0 1-2-2v-2\" /> <circle cx=\"12\" cy=\"12\" r=\"1\" /> <path d=\"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0\" />","ruler":"<path d=\"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z\" /> <path d=\"m14.5 12.5 2-2\" /> <path d=\"m11.5 9.5 2-2\" /> <path d=\"m8.5 6.5 2-2\" /> <path d=\"m17.5 15.5 2-2\" />","minus":"<path d=\"M5 12h14\" />","chart-column":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /> <path d=\"M18 17V9\" /> <path d=\"M13 17V5\" /> <path d=\"M8 17v-3\" />","spline":"<circle cx=\"19\" cy=\"5\" r=\"2\" /> <circle cx=\"5\" cy=\"19\" r=\"2\" /> <path d=\"M5 17A12 12 0 0 1 17 5\" />","blend":"<circle cx=\"15\" cy=\"9\" r=\"7\" /> <circle cx=\"9\" cy=\"15\" r=\"7\" />","scan":"<path d=\"M3 7V5a2 2 0 0 1 2-2h2\" /> <path d=\"M17 3h2a2 2 0 0 1 2 2v2\" /> <path d=\"M21 17v2a2 2 0 0 1-2 2h-2\" /> <path d=\"M7 21H5a2 2 0 0 1-2-2v-2\" />","aperture":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m14.31 8 5.74 9.94\" /> <path d=\"M9.69 8h11.48\" /> <path d=\"m7.38 12 5.74-9.94\" /> <path d=\"M9.69 16 3.95 6.06\" /> <path d=\"M14.31 16H2.83\" /> <path d=\"m16.62 12-5.74 9.94\" />","move":"<path d=\"M12 2v20\" /> <path d=\"m15 19-3 3-3-3\" /> <path d=\"m19 9 3 3-3 3\" /> <path d=\"M2 12h20\" /> <path d=\"m5 9-3 3 3 3\" /> <path d=\"m9 5 3-3 3 3\" />","circle":"<circle cx=\"12\" cy=\"12\" r=\"10\" />","pencil":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /> <path d=\"m15 5 4 4\" />","contrast":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 18a6 6 0 0 0 0-12z\" />","flip-horizontal-2":"<path d=\"M10 12H8\" /> <path d=\"M16 12h-2\" /> <path d=\"M22 12h-2\" /> <path d=\"M4 12H2\" /> <path d=\"M7.298 20.288A1 1 0 0 0 8 22h8a1 1 0 0 0 .703-1.712l-3.991-3.99a1 1 0 0 0-1.424-.001z\" /> <path d=\"M7.298 3.712A1 1 0 0 1 8 2h8a1 1 0 0 1 .703 1.712l-3.991 3.99a1 1 0 0 1-1.424.001z\" />","flip-vertical-2":"<path d=\"M12 14v2\" /> <path d=\"M12 20v2\" /> <path d=\"M12 2v2\" /> <path d=\"M12 8v2\" /> <path d=\"M20.288 16.703A1 1 0 0 0 22 16V8a1 1 0 0 0-1.712-.703l-3.99 3.991a1 1 0 0 0-.001 1.424z\" /> <path d=\"M3.712 16.703A1 1 0 0 1 2 16V8a1 1 0 0 1 1.712-.703l3.99 3.991a1 1 0 0 1 .001 1.424z\" />","map-pin":"<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /> <circle cx=\"12\" cy=\"10\" r=\"3\" />","external-link":"<path d=\"M15 3h6v6\" /> <path d=\"M10 14 21 3\" /> <path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\" />","file-down":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"M12 18v-6\" /> <path d=\"m9 15 3 3 3-3\" />","play":"<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" />","square":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />","share-2":"<circle cx=\"18\" cy=\"5\" r=\"3\" /> <circle cx=\"6\" cy=\"12\" r=\"3\" /> <circle cx=\"18\" cy=\"19\" r=\"3\" /> <line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\" /> <line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\" />","archive":"<rect width=\"20\" height=\"5\" x=\"2\" y=\"3\" rx=\"1\" /> <path d=\"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8\" /> <path d=\"M10 12h4\" />","chart-bar":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /> <path d=\"M7 16h8\" /> <path d=\"M7 11h12\" /> <path d=\"M7 6h3\" />","panel-left":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"M9 3v18\" />","panel-right":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"M15 3v18\" />","chevron-down":"<path d=\"m6 9 6 6 6-6\" />","chevron-right":"<path d=\"m9 18 6-6-6-6\" />","check":"<path d=\"M20 6 9 17l-5-5\" />","square-check":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"m16 9-5.5 5.5L8 12\" />","info":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 16v-4\" /> <path d=\"M12 8h.01\" />","triangle-alert":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /> <path d=\"M12 9v4\" /> <path d=\"M12 17h.01\" />","refresh-cw":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\" /> <path d=\"M21 3v5h-5\" /> <path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\" /> <path d=\"M8 16H3v5\" />","focus":"<circle cx=\"12\" cy=\"12\" r=\"3\" /> <path d=\"M3 7V5a2 2 0 0 1 2-2h2\" /> <path d=\"M17 3h2a2 2 0 0 1 2 2v2\" /> <path d=\"M21 17v2a2 2 0 0 1-2 2h-2\" /> <path d=\"M7 21H5a2 2 0 0 1-2-2v-2\" />","frame":"<line x1=\"22\" x2=\"2\" y1=\"6\" y2=\"6\" /> <line x1=\"22\" x2=\"2\" y1=\"18\" y2=\"18\" /> <line x1=\"6\" x2=\"6\" y1=\"2\" y2=\"22\" /> <line x1=\"18\" x2=\"18\" y1=\"2\" y2=\"22\" />","folder-plus":"<path d=\"M12 10v6\" /> <path d=\"M9 13h6\" /> <path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\" />","image":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" /> <circle cx=\"9\" cy=\"9\" r=\"2\" /> <path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\" />","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 2v2\" /> <path d=\"M12 20v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"m17.66 17.66 1.41 1.41\" /> <path d=\"M2 12h2\" /> <path d=\"M20 12h2\" /> <path d=\"m6.34 17.66-1.41 1.41\" /> <path d=\"m19.07 4.93-1.41 1.41\" />","thermometer":"<path d=\"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0\" />","droplets":"<path d=\"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05\" /> <path d=\"M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97\" />","wand":"<path d=\"M15 4V2\" /> <path d=\"M15 16v-2\" /> <path d=\"M8 9h2\" /> <path d=\"M20 9h2\" /> <path d=\"M17.8 11.8 19 13\" /> <path d=\"M15 9h.01\" /> <path d=\"M17.8 6.2 19 5\" /> <path d=\"m3 21 9-9\" /> <path d=\"M12.2 6.2 11 5\" />"};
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
 grade:{shadows:{h:220,s:0,l:0},midtones:{h:40,s:0,l:0},highlights:{h:45,s:0,l:0},balance:0},
 detail:{sharpen:40,radius:1,detail:25,masking:0,nrLum:0,nrColor:0},
 lens:{distortion:0,vignette:0,caR:0,caB:0},
 transform:{vertical:0,horizontal:0,rotate:0,scale:100,aspect:0,x:0,y:0},
 effects:{vignette:0,midpoint:50,roundness:0,feather:50,grain:0,grainSize:25,roughness:50},
 calib:{shadowTint:0,redH:0,redS:0,greenH:0,greenS:0,blueH:0,blueS:0},
 crop:{x:0,y:0,w:1,h:1,angle:0,flipH:false,flipV:false,aspect:'free'},
 spots:[],redeyes:[],masks:[],softProof:false,proofPaper:0,proofGamut:0}}
const PROFILES={color:{name:'photolabs色彩',s:{}},vivid:{name:'鮮豔',s:{vibrance:35,saturation:12,contrast:12,clarity:10}},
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
let S={previewQuality:loadQuality(),photos:[],collections:[],smart:[],presets:[],publishSets:[],sel:new Set(),current:null,module:'library',
 view:'grid',filter:{q:'',rating:0,flag:'all',label:'all',collection:'all',folder:'all',keyword:''},sort:'date',
 history:[],future:[],historyLog:[],copied:null,zoom:1,pan:{x:0,y:0},tool:'none',activeMask:null,compareB:null,
 importOpts:{rename:'',creator:'',copyright:'',keywords:'',preset:'',skipDup:true,mode:'add'}};
const cur=()=>S.photos.find(p=>p.id===S.current);
const selected=()=>S.photos.filter(p=>S.sel.has(p.id));
/* ---------- IndexedDB catalog ---------- */
let db;function openDB(){return new Promise((res,rej)=>{const r=indexedDB.open('photolabs-catalog',1);
 r.onupgradeneeded=()=>{r.result.createObjectStore('photos',{keyPath:'id'});r.result.createObjectStore('kv')};
 r.onsuccess=()=>{db=r.result;res()};r.onerror=()=>rej(r.error)})}
const idb=(store,mode,fn)=>new Promise((res,rej)=>{const tx=db.transaction(store,mode),st=tx.objectStore(store),rq=fn(st);
 rq.onsuccess=()=>res(rq.result);rq.onerror=()=>rej(rq.error)});
const savePhoto=p=>idb('photos','readwrite',st=>st.put(p));
const delPhotoDB=id=>idb('photos','readwrite',st=>st.delete(id));
const saveKV=(k,v)=>idb('kv','readwrite',st=>st.put(v,k));
async function persistMeta(){await saveKV('meta',{collections:S.collections,smart:S.smart,presets:S.presets,publishSets:S.publishSets,importOpts:S.importOpts})}
async function loadCatalog(){await openDB();S.photos=await idb('photos','readonly',st=>st.getAll())||[];
 const m=await idb('kv','readonly',st=>st.get('meta'));if(m)Object.assign(S,{collections:m.collections||[],smart:m.smart||[],presets:m.presets||[],publishSets:m.publishSets||[],importOpts:{...S.importOpts,...(m.importOpts||{})}});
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
 if(exifOff)readIFD(exifOff,{0x829A:'exposureTime',0x829D:'fNumber',0x8827:'iso',0x920A:'focalLength',0x9003:'dateOriginal',0xA405:'focal35',0x9209:'flash',0xA002:'pixelW',0xA003:'pixelH'});
 if(gpsOff){const g={};const n=g16(gpsOff);for(let i=0;i<n;i++){const e=gpsOff+2+i*12,t=g16(e),ty=g16(e+2),c=g32(e+4);
   if(t===1||t===3)g[t]=val(e,ty,c);if(t===2||t===4){const base=off+g32(e+8),r=[];for(let k=0;k<3;k++){const nn=g32(base+k*8),dd=g32(base+k*8+4);r.push(dd?nn/dd:0)}g[t]=r}}
  if(g[2])out.lat=(g[2][0]+g[2][1]/60+g[2][2]/3600)*(g[1]==='S'?-1:1);
  if(g[4])out.lon=(g[4][0]+g[4][1]/60+g[4][2]/3600)*(g[3]==='W'?-1:1)}
 }catch(e){}return out}
/* ---------- decode: image / TIFF(UTIF) / RAW(LibRaw WASM, fallback embedded preview) / video ---------- */
const RAW_EXT=['cr2','cr3','nef','arw','dng','raf','orf','rw2','pef','srw','nrw','x3f'];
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
   const w=img.width,h=img.height,c=document.createElement('canvas');c.width=w;c.height=h;
   const ctx=c.getContext('2d'),id=ctx.createImageData(w,h),d=img.data,colors=img.colors||3;
   for(let i=0,p=0;i<w*h;i++,p+=colors){id.data[i*4]=d[p];id.data[i*4+1]=colors>1?d[p+1]:d[p];id.data[i*4+2]=colors>2?d[p+2]:d[p];id.data[i*4+3]=255}
   ctx.putImageData(id,0,0);const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.95));
   return{blob,w,h,rawMode:'LibRaw 真 RAW 解碼',meta}}
  finally{raw.dispose()}}
 catch(e){const prev=embeddedPreview(buf);if(!prev)throw new Error('RAW 解碼失敗且無內嵌預覽：'+e.message);
  const bmp=await createImageBitmap(prev);return{blob:prev,w:bmp.width,h:bmp.height,rawMode:'內嵌 JPEG 預覽（LibRaw 失敗降級）',meta:{}}}}
async function decodeTIFF(file){const buf=await file.arrayBuffer();const ifds=UTIF.decode(buf);ifds.forEach(f=>UTIF.decodeImage(buf,f));
 const f=ifds[0],rgba=UTIF.toRGBA8(f),c=document.createElement('canvas');c.width=f.width;c.height=f.height;
 const ctx=c.getContext('2d'),id=ctx.createImageData(f.width,f.height);id.data.set(rgba);ctx.putImageData(id,0,0);
 return{blob:await new Promise(r=>c.toBlob(r,'image/png')),w:f.width,h:f.height,rawMode:'TIFF（UTIF 解碼）'}}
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
 c.width=w;c.height=h;const ctx=c.getContext('2d',{willReadFrequently:true});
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
 const ctx=c.getContext('2d',{willReadFrequently:true});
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
 const w=c.width,h=c.height,ctx=c.getContext('2d',{willReadFrequently:true});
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
async function resizeCanvasPica(src,longEdge){
 const t=exportTargetSize(src.width,src.height,longEdge);
 if(t.w===src.width&&t.h===src.height)return src;
 const pi=picaInst();
 const up=Math.max(t.w,t.h)>Math.max(src.width,src.height);
 const prof=up?upscaleProfile(src):null;
 const filter=prof?prof.params.filter:'lanczos3';
 const oneStep=async(from,tw,th)=>{
  const c=document.createElement('canvas');c.width=tw;c.height=th;
  if(pi){try{await pi.resize(from,c,{filter,unsharpAmount:up?0:45,unsharpRadius:.6,unsharpThreshold:2});
    c._resampler='pica-'+filter;return c}
   catch(e){window.__picaFallback=String(e&&e.message||e)}}
  const ctx=c.getContext('2d',{willReadFrequently:true});
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  ctx.drawImage(from,0,0,tw,th);c._resampler='canvas';return c};
 if(!up)return oneStep(src,t.w,t.h);
 let cur=denoiseBeforeUpscale(src,prof);
 while(Math.max(cur.width,cur.height)*1.5<Math.max(t.w,t.h)){
  const nt=exportTargetSize(cur.width,cur.height,Math.round(Math.max(cur.width,cur.height)*1.5));
  cur=await oneStep(cur,nt.w,nt.h)}
 const out=await oneStep(cur,t.w,t.h);
 return enhanceUpscaled(out,prof)}
window.__photolabsUpscale={analyzeUpscaleData,analyzeUpscaleCanvas,denoiseBeforeUpscale,enhanceUpscaled,resizeCanvasPica};
async function decodeToCanvas(blob,maxDim=2048){
 const drawScaled=async(src,sw,sh)=>{const sc=Math.min(1,maxDim/Math.max(sw,sh));
  const c=document.createElement('canvas');
  c.width=Math.max(1,Math.round(sw*sc));c.height=Math.max(1,Math.round(sh*sc));
  const pi=sc<1?picaInst():null;
  if(pi){try{await pi.resize(src,c,{filter:'lanczos3',unsharpAmount:60,unsharpRadius:.6,unsharpThreshold:2});
    c._resampler='pica-lanczos3';c._fullW=sw;c._fullH=sh;return c}
   catch(e){window.__picaFallback=String(e&&e.message||e)}}
  c.getContext('2d',{willReadFrequently:true}).drawImage(src,0,0,c.width,c.height);
  c._resampler='canvas';c._fullW=sw;c._fullH=sh;return c};
 try{const url=URL.createObjectURL(blob);const img=new Image();
  try{img.src=url;if(img.decode)await img.decode();
   else await new Promise((res,rej)=>{img.onload=res;img.onerror=rej});
   if(!img.naturalWidth)throw new Error('naturalWidth 0');
   return await drawScaled(img,img.naturalWidth,img.naturalHeight)}
  finally{URL.revokeObjectURL(url)}}
 catch(e){let bmp;
  try{bmp=await createImageBitmap(blob,{imageOrientation:'from-image'})}
  catch(e2){bmp=await createImageBitmap(blob)}
  const c=await drawScaled(bmp,bmp.width,bmp.height);if(bmp.close)bmp.close();return c}}
async function makeThumb(blob){const src=blob&&blob.width&&blob.getContext?blob:await decodeToCanvas(blob,640);
 const s=Math.min(1,320/src.width);
 const c=document.createElement('canvas');c.width=Math.round(src.width*s);c.height=Math.round(src.height*s);
 c.getContext('2d').drawImage(src,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.8)}
function canvasSampleMax(c){try{const d=c.getContext('2d',{willReadFrequently:true})
  .getImageData(0,0,c.width,c.height).data;let mx=0;
  for(let i=0;i<d.length;i+=1600){mx=Math.max(mx,d[i],d[i+1],d[i+2]);if(mx>24)return mx}
  return mx}catch(e){return -1}}
async function sha256(buf){const h=await crypto.subtle.digest('SHA-256',buf);
 return[...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('')}
let importSeq=0;
async function importFiles(files){let added=0,skipped=0,failed=[],lastDims='';
 for(const file of files){try{const ext=extOf(file.name),isVideo=file.type.startsWith('video/');
  const buf=await file.arrayBuffer(),hash=await sha256(buf);
  if(S.importOpts.skipDup&&S.photos.some(p=>p.hash===hash)){skipped++;continue}
  let blob=file,w=0,h=0,rawMode='',meta={},previewBlob=null;
  if(RAW_EXT.includes(ext)){const r=await decodeRAW(file);blob=r.blob;w=r.w;h=r.h;rawMode=r.rawMode;meta=r.meta||{}}
  else if(ext==='tif'||ext==='tiff'){const r=await decodeTIFF(file);blob=r.blob;w=r.w;h=r.h;rawMode=r.rawMode}
  else if(isVideo){blob=file}
  else{const pc=await decodeToCanvas(file,2048);w=pc._fullW||pc.width;h=pc._fullH||pc.height;
   // oriented full dims from EXIF pixel size when larger than proxy
   previewBlob=await new Promise(r=>pc.toBlob(r,'image/jpeg',.88))}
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
   thumb:isVideo?'':await makeThumb(previewBlob||blob),
   rating:0,flag:0,label:'',keywords:S.importOpts.keywords?S.importOpts.keywords.split(/[,，]/).map(s=>s.trim()).filter(Boolean):[],
   collections:[],title:'',caption:exif.description||'',creator:S.importOpts.creator||exif.artist||'',
   copyright:S.importOpts.copyright||exif.copyright||'',exif,rawMode,settings,snapshots:[],history:[],
   added:Date.now(),taken:exif.dateOriginal||exif.datetime||new Date(file.lastModified).toISOString(),
   lat:exif.lat??null,lon:exif.lon??null,virtualOf:null,trim:{start:0,end:0},pickerDownsized};
  if(isVideo){const v=document.createElement('video');v.src=URL.createObjectURL(file);await new Promise(r=>v.onloadedmetadata=r);
   p.w=v.videoWidth;p.h=v.videoHeight;p.duration=v.duration;p.trim.end=v.duration;URL.revokeObjectURL(v.src)}
  S.photos.push(p);await savePhoto(p);added++;lastDims=w&&h?`原圖 ${w}×${h}${pickerDownsized?'（相簿給的是縮小圖）':''}`:''}
 catch(e){failed.push(file.name+'：'+e.message)}}
 if(added){S.current=S.photos[S.photos.length-1].id;S.sel=new Set([S.current])}
 toast(`匯入 ${added} 張${added===1&&lastDims?'，'+lastDims:''}${skipped?`，略過重複 ${skipped}`:''}${failed.length?'，失敗 '+failed.length+'：'+failed[0]:''}`);
 render()}
function deepMerge(t,s){for(const k in s){if(s[k]&&typeof s[k]==='object'&&!Array.isArray(s[k])&&t[k])deepMerge(t[k],s[k]);else t[k]=s[k]}return t}

/* ---------- image pipeline (traditional signal processing, no AI) ---------- */
const bmpCache=new Map();
async function getBitmap(p,needFull=false,maxDim=0,preferOriginal=false){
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
 const sources=(preferOriginal||cap>2048)?[[p.blob,'原檔'],[p.preview,'預覽']]:[[p.preview,'預覽'],[p.blob,'原檔']];
 for(const [src,srcName] of sources){if(!src)continue;
  try{const c=await decodeToCanvas(src,cap);
   if(canvasSampleMax(c)>2){c._source=srcName;
    if(!best||Math.max(c.width,c.height)>Math.max(best.width,best.height))best=c;
    if(Math.max(best.width,best.height)>=want-1)break}}
  catch(e){lastErr=e}}
 if(!best&&p.thumb){try{const r=await fetch(p.thumb);best=await decodeToCanvas(await r.blob(),640);
   best._source='縮圖';p._fallbackNote='原圖解碼失敗，已顯示縮圖預覽'}catch(e){lastErr=e}}
 if(!best)throw lastErr||new Error('照片解碼失敗');
 // keep cache small: full-res bitmaps are heavy on iOS
 if(bmpCache.size>6)bmpCache.clear();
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
const _curveCache=new Map();
function applySettings(data,w,h,st,localOnly,fast=false){
 const prof=PROFILES[st.profile]?.s||{};const eff=fast?{...st}:structuredClone(st);
 if(!localOnly)for(const k of['temp','tint','exposure','contrast','highlights','shadows','whites','blacks','texture','clarity','dehaze','vibrance','saturation'])
  eff[k]=(eff[k]||0)+(prof[k]||0);
 const fade=prof.fade||0;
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
 const toneLUT=new Float32Array(1024);
 for(let i=0;i<1024;i++){const ln=i/1023;
  toneLUT[i]=1+(eff.highlights/100)*.45*ln*ln+(eff.shadows/100)*.55*(1-ln)*(1-ln)
   +(eff.whites/100)*.3*ln*ln*ln*ln-(eff.blacks/100)*.3*(1-ln)*(1-ln)*(1-ln)*(1-ln)
   +(eff.dehaze/100)*.18*(ln-.5)}
 const paramLUT=new Uint8ClampedArray(256);
 for(let i=0;i<256;i++)paramLUT[i]=paramCurve(i,eff.curve.param);
 const finalR=new Uint8ClampedArray(256),finalG=new Uint8ClampedArray(256),finalB=new Uint8ClampedArray(256);
 for(let i=0;i<256;i++){const q=paramLUT[i];finalR[i]=lutR[lutRGB[q]];finalG[i]=lutG[lutRGB[q]];finalB[i]=lutB[lutRGB[q]]}
 const bal=eff.grade.balance/100;
 const zoneDefs=[[eff.grade.shadows,0],[eff.grade.midtones,1],[eff.grade.highlights,2]]
  .filter(([z])=>z.s||z.l)
  .map(([z,kind])=>({z,kind,rgb:hsl2rgb(z.h,clamp(z.s/100,0,1),.5),
    aScale:clamp(Math.abs(z.s)/100,0,1)*.5,lScale:z.l/100*.3}));
 const hslActive=HSL8.filter(n=>{const m=eff.hsl[n];return m.h||m.s||m.l})
  .map(n=>({m:eff.hsl[n],center:HUE_CENTERS[n]}));
 const calActive=cal.redH||cal.redS||cal.greenH||cal.greenS||cal.blueH||cal.blueS;
 const calShifts=[[0,cal.redH,cal.redS],[120,cal.greenH,cal.greenS],[240,cal.blueH,cal.blueS]];
 const needHSL=calActive||hslActive.length||eff.vibrance||eff.saturation;
 // Pure per-channel LUT path: exposure/temp/tint/contrast/curve only.
 // This is the common slider-drag case and runs as a table lookup.
 if(!needHSL&&!zoneDefs.length&&!cal.shadowTint&&!eff.highlights&&!eff.shadows&&
    !eff.whites&&!eff.blacks&&!eff.dehaze&&!eff.softProof){
  const mk=(t,fin)=>{const L=new Uint8ClampedArray(256);
   for(let i=0;i<256;i++){let v=i*t*exp;v=(v-128)*con+128;v=softClip(v,extremeK);if(fade)v=v*.86+34;
    L[i]=fin[v<0?0:v>255?255:Math.round(v)]}return L};
  const LR=mk(tR,finalR),LG=mk(tG,finalG),LB=mk(tB,finalB);
  for(let i=0;i<data.length;i+=4){data[i]=LR[data[i]];data[i+1]=LG[data[i+1]];data[i+2]=LB[data[i+2]]}
  const sa=eff.clarity/100*.8+eff.texture/100*.5+eff.detail.sharpen/100*.9;
  if(sa!==0&&!fast)unsharp(data,w,h,sa,eff.detail.masking/100);
  if((eff.detail.nrLum>0||eff.detail.nrColor>0)&&!fast)denoise(data,w,h,eff.detail.nrLum/100,eff.detail.nrColor/100);
  return}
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
  if(zoneDefs.length||cal.shadowTint){
   const ln2=clamp((.2126*r+.7152*g+.0722*b)/255,0,1);
   for(const{kind,rgb,aScale,lScale}of zoneDefs){
    const wgt=kind===0?(1-ln2)*(1-ln2)*(1-bal*.5):kind===1?1-Math.abs(ln2-.5)*2:ln2*ln2*(1+bal*.5);
    const a=wgt*aScale;
    r=lerp(r,rgb[0],a*(r/255+.3));g=lerp(g,rgb[1],a*(g/255+.3));b=lerp(b,rgb[2],a*(b/255+.3));
    const lf=1+lScale*wgt;r*=lf;g*=lf;b*=lf}
   if(cal.shadowTint){const a=(1-ln2)*(1-ln2)*cal.shadowTint/100*.25;r+=a*60;b-=a*60}}
  data[i]=finalR[r<0?0:r>255?255:Math.round(r)];
  data[i+1]=finalG[g<0?0:g>255?255:Math.round(g)];
  data[i+2]=finalB[b<0?0:b>255?255:Math.round(b)]}
 // clarity/texture: unsharp on luminance (traditional)
 const sharpAmt=eff.clarity/100*.8+eff.texture/100*.5+eff.detail.sharpen/100*.9;
 if(sharpAmt!==0&&!fast)unsharp(data,w,h,sharpAmt,eff.detail.masking/100);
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
function unsharp(data,w,h,amt,masking){amt=Math.sign(amt)*1.25*Math.tanh(Math.abs(amt)/1.25);const blur=blurCopy(data,w,h,2);
 for(let i=0;i<data.length;i+=4)for(let c=0;c<3;c++){const diff=data[i+c]-blur[i+c];
  const gate=masking?clamp(Math.abs(diff)/40,0,1)*(1-masking)+ (Math.abs(diff)>masking*30?masking:0):1;
  data[i+c]=clamp(data[i+c]+clamp(diff*amt*gate,-42,42),0,255)}}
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
  tmp.getContext('2d').drawImage(ctx.canvas,0,0);const k=st.lens.distortion/100*.35;
  const src=tmp.getContext('2d').getImageData(0,0,w,h),dst=ctx.createImageData(w,h);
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
function maskAlpha(mask,w,h,baseData){const a=new Float32Array(w*h);
 const combine=(arr,mode)=>{for(let i=0;i<a.length;i++){if(mode==='add')a[i]=Math.max(a[i],arr[i]);
  else if(mode==='subtract')a[i]*=(1-arr[i]);else if(mode==='intersect')a[i]*=arr[i]}};
 for(const comp of mask.components){const arr=new Float32Array(w*h);
  if(comp.type==='brush'){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
   x.lineCap='round';x.lineJoin='round';
   for(const s of comp.strokes){x.strokeStyle=`rgba(255,255,255,${s.flow})`;x.lineWidth=s.size*Math.min(w,h);
    x.shadowColor='rgba(255,255,255,.9)';x.shadowBlur=s.feather*Math.min(w,h);
    x.beginPath();s.pts.forEach((p,i)=>i?x.lineTo(p[0]*w,p[1]*h):x.moveTo(p[0]*w,p[1]*h));x.stroke()}
   const d=x.getImageData(0,0,w,h).data;for(let i=0;i<a.length;i++)arr[i]=d[i*4+3]/255}
  else if(comp.type==='linear'){for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const t=(((x+.5)/w-comp.x0)*(comp.x1-comp.x0) +((y+.5)/h-comp.y0)*(comp.y1-comp.y0))/
      ((comp.x1-comp.x0)**2+(comp.y1-comp.y0)**2||1);
    arr[y*w+x]=clamp(t,0,1)}}
  else if(comp.type==='radial'){for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const dx=(x/w-comp.cx)/comp.rx,dy=(y/h-comp.cy)/comp.ry,d=Math.hypot(dx,dy);
    arr[y*w+x]=clamp((1-d)/Math.max(.05,comp.feather)+.5,0,1)}}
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
  const ctx=c.getContext('2d',{willReadFrequently:true});
  ctx.fillStyle='#000';ctx.fillRect(0,0,w,h);drawTransformed(ctx,bmp,w,h,st);
  if(canvasSampleMax(c)<=2){ctx.fillStyle='#000';ctx.fillRect(0,0,w,h);ctx.drawImage(bmp,0,0,w,h)}
  const base=new Uint8ClampedArray(ctx.getImageData(0,0,w,h).data);
  _dragBase={key,w,h,base,canvas:c,ctx,out:ctx.createImageData(w,h)}}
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
 const ctx=c.getContext('2d',{willReadFrequently:true});
 ctx.fillStyle='#000';ctx.fillRect(0,0,w,h);
 // upscaling a small source: denoise first so night noise is not magnified
 const srcBmp=(s>1&&!before)?denoisedSource(bmp):bmp;
 if(s>1&&!before)c._upscaleProfile=upscaleProfile(bmp);
 drawTransformed(ctx,srcBmp,w,h,before?defaultSettings():st);
 if(canvasSampleMax(c)<=2){ // source drew black/transparent: draw directly, never ship black
  ctx.fillStyle='#000';ctx.fillRect(0,0,w,h);ctx.drawImage(bmp,0,0,w,h);
  if(canvasSampleMax(c)<=2&&p.thumb){try{const r=await fetch(p.thumb);
    const tc=await decodeToCanvas(await r.blob(),1600);
    ctx.drawImage(tc,0,0,w,h);p._fallbackNote='預覽渲染異常，已顯示原圖預覽'}catch(e){}}}
 if(before)return c;
 const id=ctx.getImageData(0,0,w,h);applySettings(id.data,w,h,st,false,fast);ctx.putImageData(id,0,0);
 // masks: local adjustments composited
 for(const mask of st.masks){if(!mask.components.length)continue;
  const base=ctx.getImageData(0,0,w,h);
  const alpha=maskAlpha(mask,w,h,base.data);
  const adj=new Uint8ClampedArray(base.data);
  const localSt=structuredClone(st);Object.assign(localSt,mask.adj);
  localSt.masks=[];localSt.spots=[];localSt.redeyes=[];
  applySettings(adj,w,h,{...defaultSettings(),...mask.adj,curve:st.curve,hsl:st.hsl,grade:st.grade,
    detail:st.detail,effects:defaultSettings().effects,calib:st.calib},true,fast);
  const out=ctx.createImageData(w,h);
  for(let i=0;i<w*h;i++){const a=alpha[i];
   for(let ch=0;ch<3;ch++)out.data[i*4+ch]=lerp(base.data[i*4+ch],adj[i*4+ch],a);
   out.data[i*4+3]=255}
  ctx.putImageData(out,0,0)}
 // spot heal/clone + red-eye (traditional)
 for(const sp of st.spots){const cx=sp.x*w,cy=sp.y*h,r=Math.max(2,sp.r*Math.min(w,h));
  if(sp.mode==='clone'&&sp.src){ctx.save();ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.clip();
   ctx.drawImage(c,(sp.src[0]-sp.x)*w,(sp.src[1]-sp.y)*h);ctx.restore()}
  else{const id2=ctx.getImageData(0,0,w,h),blur=blurCopy(id2.data,w,h,Math.max(2,r/2));
   for(let y=Math.max(0,cy-r);y<Math.min(h,cy+r);y++)for(let x=Math.max(0,cx-r);x<Math.min(w,cx+r);x++){
    const d=Math.hypot(x-cx,y-cy)/r;if(d>1)continue;const a=(1-d)*.92,i=(Math.round(y)*w+Math.round(x))*4;
    for(let ch=0;ch<3;ch++)id2.data[i+ch]=lerp(id2.data[i+ch],blur[i+ch],a)}
   ctx.putImageData(id2,0,0)}}
 for(const re of st.redeyes){const cx=re.x*w,cy=re.y*h,r=Math.max(2,re.r*Math.min(w,h));
  const id2=ctx.getImageData(0,0,w,h);
  for(let y=Math.max(0,cy-r);y<Math.min(h,cy+r);y++)for(let x=Math.max(0,cx-r);x<Math.min(w,cx+r);x++){
   const i=(Math.round(y)*w+Math.round(x))*4,R=id2.data[i],G=id2.data[i+1],B=id2.data[i+2];
   if(R>G*1.25&&R>B*1.25){const v=(G+B)/2;id2.data[i]=v*.75;id2.data[i+1]=v*.8;id2.data[i+2]=v*.8}}
  ctx.putImageData(id2,0,0)}
 return c}
const histBins=[new Float32Array(256),new Float32Array(256),new Float32Array(256)];
let lastHistAt=0;
function drawHistogram(canvas,imgCanvas,force=false){
 const now=performance.now();if(!force&&now-lastHistAt<280)return;lastHistAt=now;
 const ctx=canvas.getContext('2d'),w=canvas.width=canvas.clientWidth*2,h=canvas.height=180;
 ctx.fillStyle='#1c1c1c';ctx.fillRect(0,0,w,h);if(!imgCanvas)return;
 const d=imgCanvas.getContext('2d').getImageData(0,0,imgCanvas.width,imgCanvas.height).data;
 const bins=histBins;bins.forEach(b=>b.fill(0));let clipLo=0,clipHi=0,sampled=0;
 const stride=Math.max(4,Math.floor(d.length/4/24000)*4);
 for(let i=0;i<d.length;i+=stride){for(let c=0;c<3;c++)bins[c][d[i+c]]++;sampled++;
  if(d[i]<3&&d[i+1]<3&&d[i+2]<3)clipLo++;if(d[i]>252&&d[i+1]>252&&d[i+2]>252)clipHi++}
 const max=Math.max(...bins.map(b=>Math.max(...b)));
 ['rgba(224,85,85,.75)','rgba(111,206,98,.65)','rgba(91,155,232,.75)'].forEach((col,c)=>{
  ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,h);
  for(let x=0;x<256;x++)ctx.lineTo(x/255*w,h-Math.sqrt(bins[c][x]/max)*(h-14));
  ctx.lineTo(w,h);ctx.fill()});
 ctx.fillStyle='#d6d6d6';ctx.font='20px sans-serif';
 if(clipLo>sampled*.005)ctx.fillText('暗部裁切',8,24);
 if(clipHi>sampled*.005)ctx.fillText('亮部裁切',w-110,24)}
/* ---------- export encoders: TIFF + PDF (own writers) ---------- */
function encodeTIFF(canvas){const w=canvas.width,h=canvas.height;
 const d=canvas.getContext('2d').getImageData(0,0,w,h).data;
 const pix=new Uint8Array(w*h*3);for(let i=0,p=0;i<d.length;i+=4,p+=3){pix[p]=d[i];pix[p+1]=d[i+1];pix[p+2]=d[i+2]}
 const entries=[[256,4,1,w],[257,4,1,h],[258,3,3,0],[259,3,1,1],[262,3,1,2],[273,4,1,0],[277,3,1,3],[278,4,1,h],[279,4,1,pix.length],[284,3,1,1]];
 const ifdOff=8,bpsOff=ifdOff+2+entries.length*12+4,pixOff=bpsOff+6;
 const buf=new ArrayBuffer(pixOff+pix.length),v=new DataView(buf),u=new Uint8Array(buf);
 v.setUint16(0,0x4949,true);v.setUint16(2,42,true);v.setUint32(4,ifdOff,true);v.setUint16(ifdOff,entries.length,true);
 entries.forEach((e,i)=>{const o=ifdOff+2+i*12;v.setUint16(o,e[0],true);v.setUint16(o+2,e[1],true);v.setUint32(o+4,e[2],true);
  let val=e[3];if(e[0]===258)val=bpsOff;if(e[0]===273)val=pixOff;
  if(e[1]===3&&e[2]===1)v.setUint16(o+8,val,true);else v.setUint32(o+8,val,true)});
 v.setUint16(bpsOff,8,true);v.setUint16(bpsOff+2,8,true);v.setUint16(bpsOff+4,8,true);
 u.set(pix,pixOff);return new Blob([buf],{type:'image/tiff'})}
async function makePDF(pages){ // pages: [{w,h,draw(ctx)}] points at 72dpi, JPEG embedded
 const objs=[];const add=o=>{objs.push(o);return objs.length};
 const catalog=add(''),pagesId=add('');const pageIds=[];
 for(const pg of pages){const scale=2,c=document.createElement('canvas');
  c.width=pg.w*scale;c.height=pg.h*scale;const ctx=c.getContext('2d');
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
function slider(label,get,set,min,max,step=1,fmt=v=>Math.round(v)){const id='s'+uid();
 return`<div class="row"><label>${label}</label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${get()}">
 <span class="val" id="${id}v">${fmt(get())}</span></div>
 <script>document.getElementById('${id}').oninput=e=>{const v=parseFloat(e.target.value);
 document.getElementById('${id}v').textContent=(${fmt.toString()})(v);(${set.toString()})(v)}<\/script>`}
// sliders built via DOM instead (scripts in innerHTML don't run):
let saveTimer=null,pendingSave=null;
function savePhotoDebounced(p){pendingSave=p;clearTimeout(saveTimer);
 saveTimer=setTimeout(()=>{if(pendingSave)savePhoto(pendingSave);pendingSave=null},700)}
function flushSave(){clearTimeout(saveTimer);if(pendingSave){savePhoto(pendingSave);pendingSave=null}}
addEventListener('visibilitychange',()=>{if(document.hidden)flushSave()});
addEventListener('pointerup',()=>{if(S.dragging){S.dragging=false;flushSave();const p=cur();if(p)savePhoto(p);scheduleRender()}});
addEventListener('pointercancel',()=>{if(S.dragging){S.dragging=false;flushSave();scheduleRender()}});
/* Custom slider: thumb follows the finger 1:1 via transform, decoupled
   from photo rendering (rAF, latest value only, stale frames dropped).
   Native input[type=range] on iOS Safari lags behind the touch when the
   main thread is busy rendering, so we drive it with pointer events. */
function csliderHTML(attrs,value){
 return `<div class="cslider" tabindex="0" role="slider" ${attrs} data-value="${value}" aria-valuenow="${value}">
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
 el._startDrag=e=>{dragging=true;S.dragging=true;el.classList.add('drag');set(fromEvent(e))};
 requestAnimationFrame(()=>{width=el.clientWidth;layout()});
 const fromEvent=e=>{const r=el.getBoundingClientRect();width=r.width;
  return min+clamp((e.clientX-r.left)/Math.max(1,r.width),0,1)*(max-min)};
 el.addEventListener('pointerdown',e=>{e.preventDefault();dragging=true;S.dragging=true;
  try{el.setPointerCapture(e.pointerId)}catch(_){}
  el.classList.add('drag');set(fromEvent(e))},{passive:false});
 el.addEventListener('pointermove',e=>{if(!dragging)return;e.preventDefault();
  const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];
  set(fromEvent(evs[evs.length-1]||e))},{passive:false});
 const end=e=>{if(!dragging)return;dragging=false;S.dragging=false;el.classList.remove('drag');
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
  e.preventDefault();el._startDrag(e)},{passive:false});
 const val=el.parentElement.querySelector('.val'),path=el.dataset.bind.split('.');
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
function S_(label,path,min,max,step=1,fmt=''){let o=cur().settings;const parts=path.split('.');
 for(let i=0;i<parts.length-1;i++)o=o[parts[i]];const v=o[parts[parts.length-1]];
 return`<div class="row"><label>${label}</label>${csliderHTML(`data-bind="${path}" data-label="${label}" data-fmt="${fmt}" data-min="${min}" data-max="${max}" data-step="${step}" aria-label="${label}"`,v)}<input class="val" type="number" step="${step}"
  value="${fmt==='f2'?v.toFixed(2):Math.round(v)}" aria-label="${label}數值"></div>`}
let histTimer=null;
function historyEntry(photos){const p=cur();const batch={};
 (photos||[p]).filter(Boolean).forEach(ph=>batch[ph.id]=structuredClone(ph.settings));
 return JSON.stringify({current:p?p.id:null,batch})}
function applyHistoryEntry(json){const p=cur();if(!p)return;let e;
 try{e=JSON.parse(json)}catch(_){return}
 if(e&&e.batch){Object.entries(e.batch).forEach(([id,st])=>{const ph=S.photos.find(x=>x.id===id);
   if(ph){ph.settings=structuredClone(st);savePhoto(ph)}})}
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
function scheduleRender(){if(renderInFlight){renderPending=true;return}
 if(renderQueued)return;renderQueued=true;
 requestAnimationFrame(()=>{renderQueued=false;renderDevelopCanvas()})}
let devSeq=0;
function previewMaxDim(p){return qualityPx()}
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
  if(lastCanvas)cv.getContext('2d').drawImage(lastCanvas,0,0,cv.width,cv.height);
 }
}
function paintFrame(cv,c){
 fitViewCanvas(cv,c);
 cv.getContext('2d').drawImage(c,0,0,cv.width,cv.height);
 cv.style.transform=`scale(${S.zoom}) translate(${S.pan.x}px,${S.pan.y}px)`;
}
async function renderDevelopCanvas(before=false){const p=cur();const cv=$('#view');if(!p||!cv)return;
 if(renderInFlight){renderPending=true;return}
 // repaint last good frame immediately if this is a fresh canvas element
 if(lastCanvas&&lastCanvasPhoto===p.id&&!cv.dataset.painted){paintFrame(cv,lastCanvas);cv.dataset.painted='1'}
 else if(!cv.dataset.painted&&p.thumb){ // never leave default 300x150 black canvas
  const ph=document.createElement('canvas');
  const asp=(p.w&&p.h)?p.w/p.h:0.75;ph.width=600;ph.height=Math.round(600/asp);
  const im=new Image();im.onload=()=>{if(cur()!==p)return;
   ph.getContext('2d').drawImage(im,0,0,ph.width,ph.height);
   const live=$('#view');if(live&&!live.dataset.painted)paintFrame(live,ph)};
  im.src=p.thumb}
 renderInFlight=true;
 const seq=++devSeq;
 try{
  const fast=!!S.dragging&&!before;
  let c;
  try{c=fast?await renderDragFast(p,previewMaxDim(p)):null;
   if(!c)c=await renderPhoto(p,previewMaxDim(p),null,before,fast,false,true)}
  catch(e){bmpCache.clear();_dragBase=null; // iOS may purge decoded bitmaps; re-decode once
   c=await renderPhoto(p,previewMaxDim(p),null,before,fast,false,true)}
  if(seq!==devSeq||cur()!==p)return;
  if(!fast&&Math.max(p.w||0,p.h||0)<previewMaxDim(p))enhanceUpscaled(c,c._upscaleProfile);
  lastCanvas=c;lastCanvasPhoto=p.id;
  const live=$('#view');if(!live)return;
  paintFrame(live,c);live.dataset.painted='1';live.dataset.previewW=c.width;live.dataset.previewH=c.height;live.dataset.quality=S.previewQuality;updateStatus();
  if(p._fallbackNote&&!p._fallbackShown){p._fallbackShown=true;toast(p._fallbackNote)}
  if(!fast){const hist=$('#hist');if(hist)drawHistogram(hist,c,true);positionOverlay()}
 }catch(e){
  // keep last good frame on screen; never blank the photo on error
  const live=$('#view');
  if(live&&lastCanvas&&lastCanvasPhoto===p.id)paintFrame(live,lastCanvas);
  else if(live&&p.thumb){const im=new Image();im.onload=()=>{
    const ph=document.createElement('canvas');ph.width=im.naturalWidth;ph.height=im.naturalHeight;
    ph.getContext('2d').drawImage(im,0,0);paintFrame(live,ph);live.dataset.painted='1'};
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
 ${p.label?`<span class="lbl-${p.label}" title="顏色標籤">${icon('circle','filled')}</span>`:''}`}
function filmstripHTML(){const list=filteredPhotos();
 return list.length?list.map(p=>
 `<img src="${p.thumb||''}" data-id="${p.id}" class="${p.id===S.current?'sel':''}" title="${esc(p.name)}" alt="">`).join('')
 :'<span class="filmEmpty">尚無照片 — 匯入後會出現在底片列</span>'}
function updateFilmstrip(){const f=$('#filmstrip');if(!f)return;f.innerHTML=filmstripHTML();bindFilmstrip();
 const sel=f.querySelector('img.sel');if(sel)sel.scrollIntoView({block:'nearest',inline:'nearest'})}
function bindFilmstrip(){$$('#filmstrip img').forEach(im=>im.onclick=()=>{S.current=im.dataset.id;
 S.sel=new Set([S.current]);S.history=[];S.future=[];render()})}
/* ---------- Library ---------- */
function renderLibrary(){$('#panelTools').innerHTML=`
 <h3>目錄</h3><div class="small">全部照片 ${S.photos.length} 張<br>已選 ${S.sel.size} 張</div>
 <h3>資料夾</h3><div class="list"><div data-folder="all" class="${S.filter.folder==='all'?'on':''}">全部</div>
 ${[...new Set(S.photos.map(p=>p.folder))].map(f=>`<div data-folder="${esc(f)}" class="${S.filter.folder===f?'on':''}">${icon('folder')}<span>${esc(f)} (${S.photos.filter(p=>p.folder===f).length})</span></div>`).join('')}</div>
 <h3>收藏集</h3><div class="list"><div data-col="all" class="${S.filter.collection==='all'?'on':''}">${icon('images')}<span>全部照片</span></div>
 ${S.collections.map(c=>`<div data-col="${c.id}" class="${S.filter.collection===c.id?'on':''}">${icon('folder-heart')}<span>${esc(c.name)} (${S.photos.filter(p=>p.collections.includes(c.id)).length})</span></div>`).join('')}
 ${S.smart.map(c=>`<div data-col="${c.id}" class="${S.filter.collection===c.id?'on':''}">${icon('settings-2')}<span>${esc(c.name)} (${S.photos.filter(p=>smartMatch(p,c)).length})</span></div>`).join('')}</div>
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
  <div class="thumb ${S.sel.has(ph.id)?'sel':''}" data-id="${ph.id}">
  ${ph.type==='video'?`<video src="" data-vid="${ph.id}" muted></video>`:`<img src="${ph.thumb}">`}
  <div class="nm">${esc(ph.name)}${ph.virtualOf?' （虛擬副本）':''}</div>
  <div class="meta">${starsHTML(ph)} ${ph.w}×${ph.h}${ph.rawMode?' · '+esc(ph.rawMode):''}</div></div>`).join('')
  ||'<div class="small" style="padding:20px">尚無照片。按「匯入照片」或把檔案拖進視窗。</div>'}</div>`;
 else if(S.view==='loupe')center=`<div id="canvasWrap"><canvas id="view"></canvas><canvas id="overlay"></canvas></div>`;
 else if(S.view==='compare'){const b=S.photos.find(x=>x.id===S.compareB)||list[1]||p;
  center=`<div style="display:flex;flex:1;min-height:0">
   <div style="flex:1;text-align:center"><div class="small">A：${esc(p.name)}</div><img src="${p.thumb}" style="max-width:100%;max-height:88%"></div>
   <div style="flex:1;text-align:center"><div class="small">B：${esc(b.name)}</div><img src="${b.thumb}" style="max-width:100%;max-height:88%"></div></div>`}
 else if(S.view==='survey')center=`<div class="grid">${selected().map(ph=>
  `<div class="thumb sel" data-id="${ph.id}"><img src="${ph.thumb}"><div class="nm">${esc(ph.name)}</div></div>`).join('')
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
  <button id="selAll">${il('square-check','全選')}</button><button id="hdrBtn">${il('layers','HDR 合併已選')}</button><button id="panoBtn">${il('gallery-horizontal','全景合併已選')}</button>
  <button id="vcBtn">${il('copy','虛擬副本')}</button><button id="delBtn">${il('trash-2','刪除已選')}</button></div>
  ${center}`;
 $('#panelAdjust').innerHTML=p?metadataHTML(p):'<div class="small">選一張照片看中繼資料</div>';
 // bindings
 $$('#panelTools [data-folder]').forEach(el=>el.onclick=()=>{S.filter.folder=el.dataset.folder;render()});
 $$('#panelTools [data-col]').forEach(el=>el.onclick=()=>{S.filter.collection=el.dataset.col;render()});
 $$('#panelTools [data-kw]').forEach(el=>el.onclick=()=>{S.filter.keyword=S.filter.keyword===el.dataset.kw?'':el.dataset.kw;render()});
 $('#newCol').onclick=async()=>{const n=prompt('收藏集名稱');if(!n)return;
  S.collections.push({id:uid(),name:n});await persistMeta();render()};
 $('#newSmart').onclick=async()=>{const n=prompt('智慧收藏集名稱');if(!n)return;
  const r=prompt('規則：rating>=4 / flag=1 / label=red / keyword=風景 / name=IMG','rating>=4');if(!r)return;
  const m=r.match(/(\w+)\s*(>=|=)\s*(.+)/);if(!m)return toast('規則格式不對');
  S.smart.push({id:uid(),name:n,rules:[{field:m[1],value:m[1]==='rating'?+m[3]:m[3].trim()}]});await persistMeta();render()};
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
 $('#selAll').onclick=()=>{S.sel=new Set(filteredPhotos().map(x=>x.id));render()};
 $('#delBtn').onclick=async()=>{if(!S.sel.size||!confirm(`刪除已選 ${S.sel.size} 張？目錄中的副本會移除，原檔不受影響。`))return;
  for(const id of S.sel){await delPhotoDB(id);bmpCache.delete(id)}
  S.photos=S.photos.filter(x=>!S.sel.has(x.id));S.sel.clear();S.current=S.photos[0]?.id||null;render()};
 $('#vcBtn').onclick=async()=>{const ph=cur();if(!ph)return;
  const vc=structuredClone({...ph,blob:undefined});vc.id=uid();vc.blob=ph.blob;vc.virtualOf=ph.id;
  vc.name=ph.name.replace(/(\.[^.]+)$/,' 副本$1');S.photos.push(vc);await savePhoto(vc);
  S.current=vc.id;S.sel=new Set([vc.id]);toast('已建立虛擬副本（共用原圖、獨立設定）');render()};
 $('#hdrBtn').onclick=()=>mergeHDR();$('#panoBtn').onclick=()=>mergePano();
 $$('.thumb').forEach(t=>t.onclick=e=>{const id=t.dataset.id;
  if(e.metaKey||e.ctrlKey){S.sel.has(id)?S.sel.delete(id):S.sel.add(id)}
  else if(e.shiftKey&&S.current){const ids=filteredPhotos().map(x=>x.id);
   const a=ids.indexOf(S.current),b=ids.indexOf(id);
   ids.slice(Math.min(a,b),Math.max(a,b)+1).forEach(x=>S.sel.add(x))}
  else S.sel=new Set([id]);
  S.current=id;S.history=[];S.future=[];render()});
 $$('.thumb').forEach(t=>t.ondblclick=()=>{S.view='loupe';render()});
 bindFilmstrip();bindMetadata();
 if(S.view==='loupe')renderDevelopCanvas();
 $$('video[data-vid]').forEach(async v=>{const ph=S.photos.find(x=>x.id===v.dataset.vid);
  if(ph)v.src=URL.createObjectURL(ph.blob)})}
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
 曝光 ${fmtT(e.exposureTime)} · f/${e.fNumber?e.fNumber.toFixed(1):'—'} · ISO ${e.iso||'—'} · 焦距 ${e.focalLength?Math.round(e.focalLength)+'mm':'—'}<br>
 拍攝 ${esc(e.dateOriginal||e.datetime||p.taken||'—')}<br>
 資料夾 ${esc(p.folder)}<br>雜湊 ${p.hash.slice(0,16)}…</div>
`}
function bindMetadata(){const p=cur();if(!p)return;
 $$('[data-rate]').forEach(b=>b.onclick=async()=>{p.rating=+b.dataset.rate;await savePhoto(p);render()});
 $$('[data-flag]').forEach(b=>b.onclick=async()=>{p.flag=+b.dataset.flag;await savePhoto(p);render()});
 $$('[data-label]').forEach(b=>b.onclick=async()=>{p.label=b.dataset.label;await savePhoto(p);render()});
 const bind=(id,fn)=>{const el=$(id);if(el)el.onchange=async()=>{fn(el.value);await savePhoto(p);render()}};
 bind('#mTitle',v=>p.title=v);bind('#mCaption',v=>p.caption=v);
 bind('#mCreator',v=>p.creator=v);bind('#mCopyright',v=>p.copyright=v);
 bind('#mKw',v=>p.keywords=v.split(/[,，]/).map(s=>s.trim()).filter(Boolean));
 if(p.type==='video'){const v=$('#vidPlayer');v.src=URL.createObjectURL(p.blob);
  $('#trimSave').onclick=async()=>{p.trim={start:+$('#trimS').value,end:+$('#trimE').value};
   await savePhoto(p);toast('修剪已儲存（非破壞性）')};
  $('#posterBtn').onclick=async()=>{const c=document.createElement('canvas');
   c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);
   const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.95));
   const np={...structuredClone({...p,blob:undefined}),id:uid(),type:'photo',ext:'jpg',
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
  t.getContext('2d').drawImage(c,0,0,w,h);return t.getContext('2d').getImageData(0,0,w,h).data});
 const out=document.createElement('canvas');out.width=w;out.height=h;
 const ctx=out.getContext('2d'),id=ctx.createImageData(w,h);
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
   const x=t.getContext('2d');x.drawImage(c,0,0,c.width,h);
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
  out.width=best.shift+next.width;out.height=h;const ctx=out.getContext('2d');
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
 ${p&&p.thumb?`<img src="${p.thumb}" alt="">`:'<div class="navEmpty">尚無照片</div>'}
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
 <h3>歷史紀錄</h3><div class="small">${S.historyLog.slice(-14).reverse().map(h=>
  `${h.time} ${esc(h.label)}`).join('<br>')||'尚無編輯'}</div>
 <div class="row"><button id="undoBtn" title="上一步 (Ctrl/Cmd+Z)">${il('undo-2','上一步')}</button><button id="redoBtn" title="下一步 (Shift+Ctrl/Cmd+Z)">${il('redo-2','下一步')}</button><button id="resetBtn" title="重設全部修圖設定">${il('rotate-ccw','重設')}</button></div>
 <div class="row"><button id="copySet">${il('clipboard-copy','複製設定')}</button><button id="pasteSet">${il('clipboard-paste','貼上設定')}</button></div>
 <div class="row"><button id="batchSet">${icon('layers')}<span>套用到已選 ${S.sel.size} 張</span></button></div>
 <div class="row"><button id="resetSet">${il('rotate-ccw','整個重設')}</button></div>`;
 $('#stage').innerHTML=`<div class="toolbar">
  ${[['none','檢視','eye'],['crop','裁切','crop'],['brush','遮色片筆刷','brush'],['linear','線性漸層','square-split-horizontal'],['radial','放射漸層','circle-dot'],
     ['spot','修復/仿製','bandage'],['redeye','紅眼','scan-eye'],['guided','引導直立','ruler']].map(([t,n,ic])=>
   `<button data-tool="${t}" class="${S.tool===t?'on':''}">${il(ic,n)}</button>`).join('')}
  <button id="toolUndo" title="上一步 (Ctrl/Cmd+Z)">${il('undo-2','上一步')}</button>
  <button id="toolRedo" title="下一步 (Shift+Ctrl/Cmd+Z)">${il('redo-2','下一步')}</button>
  <button id="toolReset" title="重設全部修圖設定">${il('rotate-ccw','重設')}</button>
  <button id="beforeBtn">${il('eye','按住看原圖')}</button>
  <button id="zoomOut" class="iconBtn" aria-label="縮小" title="縮小">${icon('minus')}</button><span id="zoomVal">${Math.round(S.zoom*100)}%</span><button id="zoomIn" class="iconBtn" aria-label="放大" title="放大">${icon('plus')}</button>
  <label class="small proofLabel">${icon('printer')}<input type="checkbox" id="proofChk" ${p?.settings.softProof?'checked':''}> 軟打樣模擬</label>
  </div>
  <div id="canvasWrap"><canvas id="view"></canvas><canvas id="overlay"></canvas></div>
  `;
 if(!p){$('#panelAdjust').innerHTML='<div class="small">先匯入並選一張照片</div>';return}
 const st=p.settings;const ex=p.exif||{};
 $('#panelAdjust').innerHTML=`<div class="histWrap"><canvas id="hist"></canvas>
 <div class="row"><label>診斷</label><span id="exDiag" class="small"></span></div>
 <div class="row"><label>原圖</label><span id="exSrc">${list.filter(x=>x.type==='photo').map(p=>`${p.w}×${p.h}${p.size?' · '+(p.size>=1048576?(p.size/1048576).toFixed(1)+' MB':Math.round(p.size/1024)+' KB'):''}`).join('、')}</span></div>
 <div class="qualityRow"><span class="qualityLabel">${icon('scan')}<span>畫質</span></span>
 <div class="qualitySeg" role="group" aria-label="預覽畫質">${QUALITIES.map(([n])=>
  `<button data-quality="${n}" class="${S.previewQuality===n?'on':''}" aria-pressed="${S.previewQuality===n}">${n}</button>`).join('')}</div></div>
 <div class="histMeta"><b>${esc(p.name)}</b><br>${p.w}×${p.h}${ex.iso?' · ISO '+ex.iso:''}${ex.fNumber?' · f/'+ex.fNumber.toFixed(1):''}${ex.exposureTime?' · '+(ex.exposureTime>=1?ex.exposureTime+'s':'1/'+Math.round(1/ex.exposureTime)+'s'):''}${ex.focalLength?' · '+Math.round(ex.focalLength)+'mm':''}</div></div>
 <h3>基本</h3>
 ${S_('色溫','temp',-100,100)}${S_('色調','tint',-100,100)}
 ${S_('曝光','exposure',-5,5,.05,'f2')}${S_('對比','contrast',-100,100)}
 ${S_('亮部','highlights',-100,100)}${S_('陰影','shadows',-100,100)}
 ${S_('白色','whites',-100,100)}${S_('黑色','blacks',-100,100)}
 ${S_('紋理','texture',-100,100)}${S_('清晰度','clarity',-100,100)}${S_('去朦朧','dehaze',-100,100)}
 ${S_('鮮豔度','vibrance',-100,100)}${S_('飽和度','saturation',-100,100)}
 <h3>色調曲線</h3>
 <div class="row">${['rgb','r','g','b'].map(c=>`<button data-curvech="${c}" class="${st.curve.channel===c?'on':''}">${{rgb:'RGB',r:'紅',g:'綠',b:'藍'}[c]}</button>`).join('')}
 <button id="curveReset">${il('rotate-ccw','重設曲線')}</button></div>
 <canvas id="curve"></canvas>
 ${S_('參數亮部','curve.param.highlights',-100,100)}${S_('參數亮調','curve.param.lights',-100,100)}
 ${S_('參數暗調','curve.param.darks',-100,100)}${S_('參數陰影','curve.param.shadows',-100,100)}
 <h3>HSL / 彩色混合器</h3>
 ${HSL8.map(c=>`<div class="small" style="color:#ddd;margin-top:6px">${HSL_ZH[c]}</div>
  ${S_('色相','hsl.'+c+'.h',-100,100)}${S_('飽和','hsl.'+c+'.s',-100,100)}${S_('明度','hsl.'+c+'.l',-100,100)}`).join('')}
 <h3>色彩分級</h3>
 ${[['shadows','陰影'],['midtones','中間調'],['highlights','亮部']].map(([z,n])=>
  `<div class="small" style="color:#ddd;margin-top:6px">${n}</div>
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
 <h3>遮色片（傳統工具）</h3>
 <div id="maskList">${st.masks.map((m,i)=>`<div class="maskItem">
   <div class="row"><b>遮色片 ${i+1}</b><span class="small">${m.components.map(c=>c.type).join('+')}</span>
   <button data-masksel="${i}" class="${S.activeMask===i?'on':''}">${il('pencil','編輯')}</button>
   <button data-maskinv="${i}">${icon('contrast')}<span>${m.invert?'已反轉':'反轉'}</span></button>
   <button data-maskdel="${i}">${il('trash-2','刪除')}</button></div>
   ${S.activeMask===i?maskAdjHTML(m,i):''}</div>`).join('')||'<div class="small">尚無</div>'}</div>
 <div class="row"><button id="lumMask">${il('plus','明度範圍遮色片')}</button><button id="colMask">${il('plus','色彩範圍遮色片')}</button></div>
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
  deepMerge(p.settings,structuredClone(allPresets[+el.dataset.preset].s));
  savePhoto(p);render();toast('已套用預設集')});
 $('#savePreset').onclick=async()=>{const n=prompt('預設集名稱');if(!n)return;
  S.presets.push({name:n,s:structuredClone(p.settings)});await persistMeta();render()};
 $('#expPreset').onclick=()=>download(new Blob([JSON.stringify(
  {app:'photolabs-presets',presets:S.presets},null,2)],{type:'application/json'}),'photolabs預設集.json');
 $('#impPreset').onclick=()=>$('#presetFile').click();
 $('#presetFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;
  const j=JSON.parse(await f.text());S.presets.push(...(j.presets||[]));
  await persistMeta();render();toast('預設集已匯入')};
 $('#newSnap').onclick=async()=>{const n=prompt('快照名稱','快照 '+(p.snapshots.length+1));if(!n)return;
  p.snapshots.push({name:n,settings:structuredClone(p.settings)});await savePhoto(p);render()};
 $$('#panelTools [data-snap]').forEach(el=>el.onclick=()=>{pushHistory('還原快照');
  p.settings=structuredClone(p.snapshots[+el.dataset.snap].settings);savePhoto(p);render()});
 $('#undoBtn').onclick=undo;$('#redoBtn').onclick=redo;$('#resetBtn').onclick=resetAll;syncHistoryButtons();
 $('#copySet').onclick=()=>{S.copied=structuredClone(p.settings);toast('設定已複製')};
 $('#pasteSet').onclick=()=>{if(!S.copied)return toast('尚未複製設定');
  pushHistory('貼上設定');p.settings=structuredClone(S.copied);savePhoto(p);render()};
 $('#batchSet').onclick=async()=>{for(const ph of selected()){ph.settings=structuredClone(p.settings);
  await savePhoto(ph)}toast(`已套用到 ${S.sel.size} 張`)};
 $('#resetSet').onclick=resetAll;
 $$('#panelTools [data-navzoom]').forEach(b=>b.onclick=()=>{S.zoom=+b.dataset.navzoom;
  syncZoomLabel();renderDevelopCanvas()});
 $$('#stage [data-tool]').forEach(b=>b.onclick=()=>{S.tool=b.dataset.tool;render()});
 $('#toolUndo').onclick=undo;$('#toolRedo').onclick=redo;$('#toolReset').onclick=resetAll;syncHistoryButtons();
 const bb=$('#beforeBtn');
 bb.onpointerdown=()=>renderDevelopCanvas(true);bb.onpointerup=bb.onpointerleave=()=>renderDevelopCanvas(false);
 $('#zoomIn').onclick=()=>{S.zoom=clamp(S.zoom*1.25,.25,4);syncZoomLabel();renderDevelopCanvas()};
 $('#zoomOut').onclick=()=>{S.zoom=clamp(S.zoom/1.25,.25,4);syncZoomLabel();renderDevelopCanvas()};
 $('#proofChk').onchange=e=>{p.settings.softProof=e.target.checked;savePhoto(p);scheduleRender()};
 $$('[data-curvech]').forEach(b=>b.onclick=()=>{p.settings.curve.channel=b.dataset.curvech;render()});
 $('#curveReset').onclick=()=>{pushHistory('重設曲線');
  p.settings.curve.points[p.settings.curve.channel]=[[0,0],[255,255]];savePhoto(p);render()};
 drawCurve();bindCurve();bindOverlay();bindFilmstrip();
 $('#cropAspect').onchange=e=>{p.settings.crop.aspect=e.target.value;savePhoto(p)};
 $('#flipH').onclick=()=>{pushHistory('水平翻轉');p.settings.crop.flipH=!p.settings.crop.flipH;savePhoto(p);scheduleRender()};
 $('#flipV').onclick=()=>{pushHistory('垂直翻轉');p.settings.crop.flipV=!p.settings.crop.flipV;savePhoto(p);scheduleRender()};
 $('#cropReset').onclick=()=>{pushHistory('重設裁切');
  p.settings.crop={x:0,y:0,w:1,h:1,angle:0,flipH:false,flipV:false,aspect:'free'};savePhoto(p);render()};
 $$('[data-masksel]').forEach(b=>b.onclick=()=>{S.activeMask=+b.dataset.masksel;render()});
 $$('[data-maskinv]').forEach(b=>b.onclick=()=>{pushHistory('遮色片反轉');const m=p.settings.masks[+b.dataset.maskinv];
  m.invert=!m.invert;savePhoto(p);render()});
 $$('[data-maskdel]').forEach(b=>b.onclick=()=>{pushHistory('刪除遮色片');p.settings.masks.splice(+b.dataset.maskdel,1);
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
  <span class="val">${a[key]||0}</span></div>`;
 return row('曝光','exposure',-3,3,.05)+row('對比','contrast',-100,100)+row('亮部','highlights',-100,100)
  +row('陰影','shadows',-100,100)+row('色溫','temp',-100,100)+row('色調','tint',-100,100)
  +row('飽和度','saturation',-100,100)+row('清晰度','clarity',-100,100)+row('去朦朧','dehaze',-100,100)}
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
function addMaskComponent(comp){const p=cur();pushHistory('遮色片');
 if(S.activeMask===null||!p.settings.masks[S.activeMask]){
  p.settings.masks.push({components:[comp],invert:false,
   adj:{exposure:0,contrast:0,highlights:0,shadows:0,temp:0,tint:0,saturation:0,clarity:0,dehaze:0}});
  S.activeMask=p.settings.masks.length-1}
 else p.settings.masks[S.activeMask].components.push(comp);
 savePhoto(p);render()}
function drawCurve(){const cv=$('#curve');if(!cv)return;const p=cur(),ch=p.settings.curve.channel;
 cv.width=cv.clientWidth*2;cv.height=360;const ctx=cv.getContext('2d'),w=cv.width,h=cv.height;
 ctx.fillStyle='#1c1c1c';ctx.fillRect(0,0,w,h);ctx.strokeStyle='#333';
 for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(w*i/4,0);ctx.lineTo(w*i/4,h);ctx.stroke();
  ctx.beginPath();ctx.moveTo(0,h*i/4);ctx.lineTo(w,h*i/4);ctx.stroke()}
 const lut=curveLUT(p.settings.curve.points[ch]);
 ctx.strokeStyle={rgb:'#d6d6d6',r:'#e05555',g:'#6fce62',b:'#5b9be8'}[ch];ctx.lineWidth=3;ctx.beginPath();
 for(let x=0;x<256;x++){const px=x/255*w,py=h-lut[x]/255*h;x?ctx.lineTo(px,py):ctx.moveTo(px,py)}
 ctx.stroke();ctx.fillStyle='#7fa8c9';
 for(const[px,py]of p.settings.curve.points[ch]){ctx.beginPath();
  ctx.arc(px/255*w,h-py/255*h,9,0,7);ctx.fill()}}
function bindCurve(){const cv=$('#curve');if(!cv)return;const p=cur();let drag=-1;
 const pos=e=>{const r=cv.getBoundingClientRect();
  return[clamp((e.clientX-r.left)/r.width,0,1)*255,clamp(1-(e.clientY-r.top)/r.height,0,1)*255]};
 cv.onpointerdown=e=>{S.dragging=true;pushHistory('曲線');const[x,y]=pos(e),pts=p.settings.curve.points[p.settings.curve.channel];
  drag=pts.findIndex(([px,py])=>Math.hypot(px-x,py-y)<16);
  if(drag<0){pts.push([Math.round(x),Math.round(y)]);pts.sort((a,b)=>a[0]-b[0]);
   drag=pts.findIndex(([px])=>px===Math.round(x))}
  cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(drag<0)return;const[x,y]=pos(e);
  const pts=p.settings.curve.points[p.settings.curve.channel];
  pts[drag]=[drag===0?0:drag===pts.length-1?255:Math.round(x),Math.round(y)];
  drawCurve();scheduleRender();savePhotoDebounced(p)};
 cv.onpointerup=()=>{drag=-1;S.dragging=false;flushSave();savePhoto(p);renderDevelopCanvas()};
 cv.ondblclick=e=>{const[x,y]=pos(e),pts=p.settings.curve.points[p.settings.curve.channel];
  const i=pts.findIndex(([px,py])=>Math.hypot(px-x,py-y)<16);
  if(i>0&&i<pts.length-1){pushHistory('曲線');pts.splice(i,1);drawCurve();scheduleRender();savePhoto(p)}}}
function bindOverlay(){const ov=$('#overlay');if(!ov)return;const p=cur();
 let start=null,stroke=null;
 const pos=e=>{const r=ov.getBoundingClientRect();
  return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
 ov.onpointerdown=e=>{const[x,y]=pos(e);start=[x,y];ov.setPointerCapture(e.pointerId);
  if(S.tool==='brush'){stroke={size:.06,feather:.03,flow:.85,pts:[[x,y]]}}
  else if(S.tool==='spot'){const mode=e.altKey?'clone':'heal';pushHistory('修復點');
   p.settings.spots.push({x,y,r:.035,mode,src:mode==='clone'?[clamp(x+.08,0,1),y]:null});savePhoto(p);scheduleRender();toast(mode==='clone'?'仿製點（Alt+點按）':'修復點')}
  else if(S.tool==='redeye'){pushHistory('紅眼修正');p.settings.redeyes.push({x,y,r:.03});savePhoto(p);scheduleRender()}};
 ov.onpointermove=e=>{if(!start)return;const[x,y]=pos(e);
  if(S.tool==='brush'&&stroke)stroke.pts.push([x,y]);
  const ctx=ov.getContext('2d');ctx.clearRect(0,0,ov.width,ov.height);
  ctx.strokeStyle='#7fa8c9';ctx.lineWidth=2;
  if(['crop','linear','radial','guided'].includes(S.tool)){
   if(S.tool==='radial'){ctx.beginPath();
    ctx.ellipse(start[0]*ov.width,start[1]*ov.height,
     Math.abs(x-start[0])*ov.width,Math.abs(y-start[1])*ov.height,0,0,7);ctx.stroke()}
   else{ctx.beginPath();ctx.moveTo(start[0]*ov.width,start[1]*ov.height);
    ctx.lineTo(x*ov.width,y*ov.height);ctx.stroke();
    if(S.tool==='crop')ctx.strokeRect(start[0]*ov.width,start[1]*ov.height,
     (x-start[0])*ov.width,(y-start[1])*ov.height)}}};
 ov.onpointerup=e=>{if(!start)return;const[x,y]=pos(e);const[x0,y0]=start;start=null;
  const mode=$('#maskMode')?.value||'add';
  if(S.tool==='brush'&&stroke&&stroke.pts.length>1)
   addMaskComponent({type:'brush',strokes:[stroke],mode});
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
   <img src="${p.thumb}">${printOpts.caption?`<figcaption class="small" style="color:#555">${esc(p.name)}</figcaption>`:''}
   </figure>`).join('')}</div></div></div>`;
 $('#prCols').onchange=e=>{printOpts.cols=+e.target.value;render()};
 $('#prRows').onchange=e=>{printOpts.rows=+e.target.value;render()};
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
  `<div class="thumb" data-id="${p.id}"><img src="${p.thumb}"><div class="nm">${esc(p.title||p.name)}</div></div>`).join('')}</div>
  `;
 $('#webExport').onclick=async()=>{toast('產生藝廊…');const title=$('#webTitle').value;
  const items=[];
  for(const p of list.filter(x=>x.type==='photo')){const c=await renderPhoto(p,1200);
   items.push(`<figure><img src="${c.toDataURL('image/jpeg',.88)}">
    <figcaption>${esc(p.title||p.name)}${p.caption?' — '+esc(p.caption):''} ${p.rating?'評級 '+p.rating+' / 5':''}</figcaption></figure>`)}
  const html=`<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8">
   <meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title>
   <style>body{background:#1e1e1e;color:#d6d6d6;font-family:system-ui;margin:0;padding:24px}
   h1{text-align:center}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}
   figure{margin:0}img{width:100%;border-radius:6px}figcaption{padding:6px 2px;color:#bbb}</style></head>
   <body><h1>${esc(title)}</h1><div class="g">${items.join('')}</div>
   <p style="text-align:center;color:#777">photolabs</p></body></html>`;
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
 const dlg=$('#dlg');dlg.innerHTML=`<h3>匯出 ${list.length} 張</h3>
 <div class="row"><label>格式</label><select id="exFmt">
  ${['jpeg','png','webp','tiff'].map(f=>`<option ${presetFormat===f?'selected':''}>${f}</option>`).join('')}</select></div>
 <div class="row"><label>品質</label><input type="range" id="exQ" min="10" max="100" value="100"><span class="val">100</span></div>
 <div class="row"><label>診斷</label><span id="exDiag" class="small"></span></div>
 <div class="row"><label>原圖</label><span id="exSrc">${list.filter(x=>x.type==='photo').map(p=>`${p.w}×${p.h}${p.size?' · '+(p.size>=1048576?(p.size/1048576).toFixed(1)+' MB':Math.round(p.size/1024)+' KB'):''}`).join('、')}</span></div>
 <div class="qualityRow"><span class="qualityLabel">${icon('scan')}<span>畫質</span></span>
 <div class="qualitySeg exQualitySeg" role="group" aria-label="匯出畫質">${EXPORT_QUALITIES.map(([n])=>
  `<button data-exquality="${n}" class="${exQuality===n?'on':''}" aria-pressed="${exQuality===n}">${n}</button>`).join('')}
  <button data-exquality="自訂" aria-pressed="false">自訂</button></div></div>
 <div class="row"><label>長邊像素</label><input type="number" id="exSize" min="0" step="1" style="width:110px">
  <span class="small" id="exActual"></span></div>
 <div class="row"><label>輸出銳利化</label><select id="exSharp">
  <option value="0">無</option><option value="0.35">螢幕</option><option value="0.6">列印</option></select></div>
 <div class="row"><label>浮水印文字</label><input id="exWm" placeholder="© Adi" style="flex:1"></div>
 <div class="row"><label>浮水印圖片</label><input type="file" id="exWmImg" accept="image/*"></div>
 <label class="small"><input type="checkbox" id="exShare"> 匯出後分享</label>
 <div class="row" style="margin-top:14px"><button id="exGo">${il('download','開始匯出')}</button>
 <button onclick="document.getElementById('dlg').close()">${il('x','取消')}</button></div>`;
 dlg.showModal();
 const sizeInput=$('#exSize'),actualEl=$('#exActual');
 const syncActual=()=>{const size=Math.max(0,Math.round(+sizeInput.value||0));
  const dims=list.filter(x=>x.type==='photo').map(p=>exportTargetSize(p.w||0,p.h||0,size));
  actualEl.textContent=dims.length===1?`實際 ${dims[0].w}×${dims[0].h}`
   :dims.length?`實際長邊 ${Math.min(...dims.map(d=>Math.max(d.w,d.h)))}–${Math.max(...dims.map(d=>Math.max(d.w,d.h)))}`:'';
  const dg=$('#exDiag'),ph=list.filter(x=>x.type==='photo');
  if(dg&&ph.length===1){const p0=ph[0];
   dg.textContent=`原檔 ${p0.w}×${p0.h} · ${p0.size?(p0.size/1048576).toFixed(2)+' MB':''} · 渲染來源 ${p0._renderSource||'原檔'} · 輸出 ${dims[0].w}×${dims[0].h}${p0.pickerDownsized?' · 相簿給的是縮小圖':''}`}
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
 $('#exGo').onclick=async()=>{const fmt=$('#exFmt').value,q=+$('#exQ').value/100,
   size=Math.max(0,Math.round(+$('#exSize').value||0)),sharp=+$('#exSharp').value,wm=$('#exWm').value,
   wmFile=$('#exWmImg').files[0],share=$('#exShare').checked;
  dlg.close();toast('匯出中…');const shareFiles=[],doneDims=[];
  for(const p of list.filter(x=>x.type==='photo')){
   const full=await renderPhoto(p,Math.max(p.w||0,p.h||0)||8000,null,false,false,true);
   let c=await resizeCanvasPica(full,size);
   doneDims.push(`${c.width}×${c.height}`);
   if(sharp){const id=c.getContext('2d').getImageData(0,0,c.width,c.height);
    unsharp(id.data,c.width,c.height,sharp,0);c.getContext('2d').putImageData(id,0,0)}
   const ctx=c.getContext('2d');
   if(wm){ctx.font=`bold ${Math.max(18,c.width*.028)}px sans-serif`;
    ctx.fillStyle='rgba(255,255,255,.82)';ctx.shadowColor='#000';ctx.shadowBlur=6;
    ctx.textAlign='right';ctx.fillText(wm,c.width-24,c.height-24)}
   if(wmFile){const wb=await createImageBitmap(wmFile),ww=c.width*.18;
    ctx.globalAlpha=.85;ctx.drawImage(wb,c.width-ww-24,c.height-ww*wb.height/wb.width-24,ww,ww*wb.height/wb.width);
    ctx.globalAlpha=1}
   const base=p.name.replace(/\.[^.]+$/,'');
   let blob,ext=fmt==='jpeg'?'jpg':fmt;
   if(fmt==='tiff')blob=encodeTIFF(c);
   else blob=await new Promise(r=>c.toBlob(r,'image/'+fmt,q));
   if(share&&navigator.canShare)shareFiles.push(new File([blob],base+'-photolabs.'+ext,{type:blob.type}));
   else download(blob,base+'-photolabs.'+ext);
   await new Promise(r=>setTimeout(r,250))}
  if(shareFiles.length&&navigator.canShare?.({files:shareFiles}))
   try{await navigator.share({files:shareFiles})}catch(e){}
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
  for(const p of S.photos){const buf=new Uint8Array(await p.blob.arrayBuffer());
   let bin='';for(let i=0;i<buf.length;i+=32768)bin+=String.fromCharCode(...buf.subarray(i,i+32768));
   photos.push({...p,blob:undefined,blobB64:btoa(bin),blobType:p.blob.type})}
  download(new Blob([JSON.stringify({app:'photolabs-catalog',version:1,photos,
   collections:S.collections,smart:S.smart,presets:S.presets,publishSets:S.publishSets})],
   {type:'application/json'}),'photolabs目錄封裝.json');toast('目錄封裝已匯出')};
 $('#catImport').onclick=()=>$('#catFile').click();
 $('#catFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;
  const j=JSON.parse(await f.text());let n=0;
  for(const ph of j.photos||[]){if(S.photos.some(x=>x.hash===ph.hash))continue;
   const bin=atob(ph.blobB64),buf=new Uint8Array(bin.length);
   for(let i=0;i<bin.length;i++)buf[i]=bin.charCodeAt(i);
   ph.blob=new Blob([buf],{type:ph.blobType});delete ph.blobB64;delete ph.blobType;
   S.photos.push(ph);await savePhoto(ph);n++}
  S.collections=j.collections||S.collections;S.smart=j.smart||S.smart;
  S.presets=j.presets||S.presets;S.publishSets=j.publishSets||S.publishSets;
  await persistMeta();dlg.close();toast(`目錄匯入 ${n} 張`);render()}}
/* ---------- shell: collapsible panels, filmstrip, status bar ---------- */
const collapsedPanels=new Set();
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
   const title=key.slice(aside.id.length+1);
   const PANEL_ICONS={'目錄':'database','資料夾':'folder','收藏集':'folder-heart','關鍵字':'tags','匯入設定':'image-plus','中繼資料':'info','影片':'video','EXIF / 檔案':'camera','導覽器':'compass','描述檔（Profile）':'palette','預設集':'bookmark','快照':'camera','歷史紀錄':'history','基本':'sun','色調曲線':'spline','HSL / 彩色混合器':'palette','色彩分級':'blend','細節':'scan','鏡頭校正':'aperture','變形 / 直立':'move','效果':'circle-dot','校準':'sliders-horizontal','裁切':'crop','遮色片（傳統工具）':'layers','修復點':'bandage','軟打樣':'printer','列印':'printer','網頁藝廊':'globe','發佈收藏集':'share-2'};
   h.innerHTML=`<span class="tri">${icon(c?'chevron-right':'chevron-down')}</span>${icon(PANEL_ICONS[title]||'sliders-horizontal')}<span>${esc(title)}</span>`};
  h.classList.add('panel-head');paint();
  h.onclick=()=>{collapsedPanels.has(key)?collapsedPanels.delete(key):collapsedPanels.add(key);paint()}})}
function updateStatus(){const p=cur();
 const name=$('#stName'),sel=$('#stSel'),mod=$('#stModule');if(!name)return;
 name.textContent=p?`${p.name}　${p.w}×${p.h}`:'尚未選取照片';
 sel.textContent=S.photos.length?`已選 ${S.sel.size} / 共 ${S.photos.length} 張`:'';
 const pv=$('#view');
 if(S.module==='develop'&&p)sel.textContent+=`　畫質 ${S.previewQuality}`+
  (pv&&pv.dataset.previewW?` ${pv.dataset.previewW}×${pv.dataset.previewH}`:'');
 const mm=MODULES.find(m=>m[0]===S.module);mod.innerHTML=mm?il(mm[2],mm[1]):''}
function afterRender(){makeCollapsible($('#panelTools'));makeCollapsible($('#panelAdjust'));syncHistoryButtons();
 updateFilmstrip();updateStatus()}
function render(){if(document.body)document.body.dataset.module=S.module;$('#modules').innerHTML=MODULES.map(([m,n,ic])=>
 `<button data-mod="${m}" class="${S.module===m?'on':''}">${il(ic,n)}</button>`).join('');
 $$('#modules [data-mod]').forEach(b=>b.onclick=()=>{S.module=b.dataset.mod;render()});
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
/* static shell icons (Lucide) */
$('header .logo').innerHTML=icon('aperture','logoIcon')+'<span class="logoText">photolabs</span> <span>PHOTO EDITOR</span>';
$('#btnImport').innerHTML=il('image-plus','匯入照片');$('#btnImport').title='匯入照片';$('#btnImportFolder').title='匯入資料夾';$('#btnExport').title='匯出';$('#btnCatalog').title='目錄';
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
$('#btnImport').onclick=()=>$('#fileInput').click();
$('#btnImportFolder').onclick=()=>$('#folderInput').click();
$('#fileInput').onchange=e=>importFiles([...e.target.files]);
$('#folderInput').onchange=e=>importFiles([...e.target.files]);
$('#btnExport').onclick=()=>openExport();
$('#btnCatalog').onclick=openCatalog;
addEventListener('dragover',e=>{e.preventDefault();$('#dropHint').style.display='flex'});
addEventListener('dragleave',e=>{if(!e.relatedTarget)$('#dropHint').style.display='none'});
addEventListener('drop',e=>{e.preventDefault();$('#dropHint').style.display='none';
 importFiles([...e.dataTransfer.files])});
addEventListener('keydown',e=>{const ae=document.activeElement;
 const typing=ae&&(/TEXTAREA|SELECT/.test(ae.tagName)||(ae.tagName==='INPUT'&&ae.type!=='range'&&ae.type!=='checkbox'));
 const p=cur();const k=(e.key||'').toLowerCase();
 if((e.metaKey||e.ctrlKey)&&(k==='z'||k==='y')){if(typing)return;e.preventDefault();
  (k==='y'||e.shiftKey)?redo():undo()}
 else if(typing)return;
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
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))
 navigator.serviceWorker.register('sw.js?v=14',{updateViaCache:'none'}).catch(()=>{});
window.__photolabsTest={applySettings,defaultSettings};
function bootDone(){window.__photolabsBooted=true;const b=$('#boot');if(b){if(b.remove)b.remove();else if(b.style)b.style.display='none'}}
try{render();bootDone()}catch(e){if(window.bootError)bootError(e.message);throw e}
Promise.race([loadCatalog(),new Promise((_,rej)=>setTimeout(()=>rej(new Error('目錄開啟逾時')),5000))])
 .then(()=>{render();bootDone()})
 .catch(e=>{try{render()}catch(_){}bootDone();toast('目錄開啟失敗，先以空目錄開啟：'+e.message)});
