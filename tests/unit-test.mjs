import fs from 'fs';import vm from 'vm';
const src=fs.readFileSync(new URL('../app.js',import.meta.url),'utf8');
const el=()=>({style:{},classList:{add(){},remove(){}},addEventListener(){},querySelectorAll:()=>[],querySelector:()=>null});
const sandbox={console,structuredClone,crypto,Blob,URL,TextEncoder,TextDecoder,setTimeout,clearTimeout,setInterval,clearInterval,
 document:{querySelector:()=>el(),querySelectorAll:()=>[],createElement:()=>el()},
 navigator:{},location:{protocol:'file:'},addEventListener(){},indexedDB:{open:()=>({})},
 ImageData:class{},createImageBitmap:async()=>({width:10,height:10}),prompt:()=>'',confirm:()=>true,alert(){}};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(src+';globalThis.__t={applySettings,defaultSettings,curveLUT,maskAlpha,parseEXIF,embeddedPreview,rgb2hsl,hsl2rgb,deepMerge,smartMatch,restoreDeYellowData,restoreDeFadeData,restoreCleanDustData,restoreScratchMask,restoreOldPhotoData,parseVoiceEdit};',sandbox);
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
// old photo restoration: de-yellowing lifts B channel on yellowed gray
const yw=16,yh=16;const ybuf=new Uint8ClampedArray(yw*yh*4);
for(let i=0;i<yw*yh;i++){ybuf[i*4]=180;ybuf[i*4+1]=160;ybuf[i*4+2]=95;ybuf[i*4+3]=255}
const dyRes=t.restoreDeYellowData(ybuf,yw,yh,0.9);
ok('restore de-yellow lifts blue channel',dyRes.gainB>1.1&&ybuf[2]>95&&ybuf[2]<ybuf[0]+15);
// old photo restoration: de-fading expands compressed luminance range
const fbuf=new Uint8ClampedArray(yw*yh*4);
for(let i=0;i<yw*yh;i++){const v=70+Math.floor(i/(yw*yh)*110);fbuf[i*4]=v;fbuf[i*4+1]=v;fbuf[i*4+2]=v;fbuf[i*4+3]=255}
const dfRes=t.restoreDeFadeData(fbuf,yw,yh,0.9);
ok('restore de-fade stretches contrast',dfRes.newLow<dfRes.low&&dfRes.newHigh>dfRes.high&&fbuf[0]<70&&fbuf[(yw*yh-1)*4]>180);
// old photo restoration: dust speck removal fixes isolated bright dot
const dbuf=new Uint8ClampedArray(12*12*4);
for(let i=0;i<12*12;i++){dbuf[i*4]=100;dbuf[i*4+1]=100;dbuf[i*4+2]=100;dbuf[i*4+3]=255}
const speckIdx=(6*12+6)*4;dbuf[speckIdx]=250;dbuf[speckIdx+1]=250;dbuf[speckIdx+2]=250;
const dmRes=t.restoreCleanDustData(dbuf,12,12,0.6);
ok('restore dust removes isolated speck',dmRes.dust>=1&&dbuf[speckIdx]<120);
// old photo restoration: scratch detection + Telea inpaint repairs vertical bright scratch
const sw=40,sh=40,sbuf=new Uint8ClampedArray(sw*sh*4);
for(let i=0;i<sw*sh;i++){sbuf[i*4]=90;sbuf[i*4+1]=90;sbuf[i*4+2]=90;sbuf[i*4+3]=255}
for(let y=8;y<32;y++){const k=(y*sw+20)*4;sbuf[k]=240;sbuf[k+1]=240;sbuf[k+2]=240}
const rRes=t.restoreOldPhotoData(sbuf,sw,sh,{deYellow:0,deFade:0,dust:0,scratches:0.6});
ok('restore scratch detects and inpaints',rRes.scratches>0&&sbuf[(20*sw+20)*4]<130);
// voice edit trigger for old photo restoration
const vr=t.parseVoiceEdit('幫我修復這張老照片去泛黃');
ok('voice edit triggers restore action',vr.actions.includes('restore'));
console.log(`\n${pass} passed, ${fail} failed`);process.exit(fail?1:0);
