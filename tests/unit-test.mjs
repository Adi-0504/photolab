import fs from 'fs';import vm from 'vm';
const src=fs.readFileSync(new URL('../app.js',import.meta.url),'utf8');
const el=()=>({style:{},classList:{add(){},remove(){}},addEventListener(){},querySelectorAll:()=>[],querySelector:()=>null});
const sandbox={console,structuredClone,crypto,Blob,URL,TextEncoder,TextDecoder,setTimeout,clearTimeout,setInterval,clearInterval,
 document:{querySelector:()=>el(),querySelectorAll:()=>[],createElement:()=>el()},
 navigator:{},location:{protocol:'file:'},addEventListener(){},indexedDB:{open:()=>({})},
 ImageData:class{},createImageBitmap:async()=>({width:10,height:10}),prompt:()=>'',confirm:()=>true,alert(){}};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(src+';globalThis.__t={applySettings,defaultSettings,curveLUT,maskAlpha,parseEXIF,embeddedPreview,rgb2hsl,hsl2rgb,deepMerge,smartMatch};',sandbox);
const t=sandbox.__t;let pass=0,fail=0;const ok=(n,c)=>{c?pass++:fail++;console.log((c?'PASS':'FAIL')+' '+n)};
// exposure +1 doubles
let d=new Uint8ClampedArray([100,50,25,255]);let st=t.defaultSettings();st.exposure=1;
t.applySettings(d,1,1,st,false);console.log('exposure result',[...d]);ok('exposure +1EV brightens',d[0]>150);
// saturation -100 -> gray
d=new Uint8ClampedArray([200,50,50,255]);st=t.defaultSettings();st.saturation=-100;
t.applySettings(d,1,1,st,false);ok('saturation -100 grayscale',Math.abs(d[0]-d[1])<3&&Math.abs(d[1]-d[2])<3);
// temp warm increases R/B ratio
d=new Uint8ClampedArray([128,128,128,255]);st=t.defaultSettings();st.temp=80;
t.applySettings(d,1,1,st,false);ok('temp warm R>B',d[0]>d[2]+20);
// curve LUT
const lut=t.curveLUT([[0,0],[128,200],[255,255]]);ok('curve midpoint lifted',lut[128]===200&&lut[0]===0&&lut[255]===255);
// HSL red shift
d=new Uint8ClampedArray([220,40,40,255]);st=t.defaultSettings();st.hsl.red.h=60;
t.applySettings(d,1,1,st,false);ok('HSL red hue shift changes color',d[1]>70);
// masks
const lin=t.maskAlpha({components:[{type:'linear',x0:0,y0:0,x1:1,y1:0,mode:'add'}],invert:false},10,1,null);
ok('linear mask gradient',lin[0]<0.06&&lin[9]>0.9);
const rad=t.maskAlpha({components:[{type:'radial',cx:.5,cy:.5,rx:.3,ry:.3,feather:.3,mode:'add'}],invert:false},21,21,null);
ok('radial mask center>corner',rad[10*21+10]>0.9&&rad[0]<0.1);
const lum=t.maskAlpha({components:[{type:'luminance',center:1,range:.3,mode:'add'}],invert:false},2,1,new Uint8ClampedArray([255,255,255,255,0,0,0,255]));
ok('luminance range mask',lum[0]>0.9&&lum[1]<0.1);
const sub=t.maskAlpha({components:[{type:'linear',x0:0,y0:0,x1:1,y1:0,mode:'add'},{type:'linear',x0:0,y0:0,x1:1,y1:0,mode:'subtract'}],invert:false},10,1,null);
ok('mask subtract combine reduces',sub[9]<0.06&&sub[9]<lin[9]);
// smart collection
ok('smartMatch rating',t.smartMatch({rating:5,flag:0,label:'',keywords:[],name:'a'},{rules:[{field:'rating',value:4}]}));
// embedded preview extraction
const jpg=new Uint8Array(30000);jpg[0]=0xFF;jpg[1]=0xD8;jpg[2]=0xFF;jpg[29998]=0xFF;jpg[29999]=0xD9;
const prev=t.embeddedPreview(jpg.buffer);ok('embedded preview found',prev&&prev.size===30000);
console.log(`\n${pass} passed, ${fail} failed`);process.exit(fail?1:0);
