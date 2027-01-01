import React from 'https://cdn.jsdelivr.net/npm/react@19.3.1/+esm';
import {createRoot} from 'https://cdn.jsdelivr.net/npm/react-dom@19.3.1/client/+esm';
import {GlassButton} from 'https://cdn.jsdelivr.net/npm/@zakisheriff/liquid-glass@5.0.1/+esm';
const B=(id,label,props={})=>React.createElement(GlassButton,{id,key:id,size:'sm',variant:props.variant||'glass',disabled:props.disabled,title:props.title,'aria-label':props.aria||label,className:props.className},label);
function Header(){
 return React.createElement(React.Fragment,null,
  B('btnUndo','上一步',{disabled:true,title:'上一步 (Ctrl/Cmd+Z)'}),
  B('btnRedo','下一步',{disabled:true,title:'下一步 (Shift+Ctrl/Cmd+Z)'}),
  B('btnReset','重設',{title:'重設全部修圖設定'}),
  B('btnImport','加入照片'),B('btnImportFile','加入檔案'),B('btnImportFolder','匯入資料夾'),
  B('btnExport','匯出',{variant:'filled',className:'primary'}),
  B('btnCatalog','目錄'),
  B('btnUpdate','更新',{className:'hidden',title:'有新版本'}),
  B('btnSound','音效',{title:'音效開關'}),
  B('btnTheme','淺色',{title:'淺色/深色'}),
  B('btnAbout','關於'))}
createRoot(document.getElementById('headBtns')).render(React.createElement(Header));
window.__shellReady=true;
