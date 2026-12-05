'use strict';
let binaryState=null;
function binaryModel(){
 const id=current.id;
 if(['2.1-5','2.1-6'].includes(id))return {mode:'weight',n:current.words[0].length,title:'Contar el peso de una palabra'};
 if(['2.1-7','2.1-8'].includes(id))return {mode:'parity',n:current.words[0].length,title:'Calcular la paridad de una palabra'};
 if(['2.1-9','2.1-10'].includes(id))return {mode:'received',n:current.words[0].length,title:'Verificar la palabra recibida'};
 if(id==='2.1-11')return {mode:'encode',n:2,title:'Código de paridad (2,3)',matrix:[[1,0],[0,1],[1,1]]};
 if(id==='2.1-T1')return {mode:'count',n:2,title:'Contar palabras de B² por peso'};
 if(id==='2.1-T2')return {mode:'count',n:3,title:'Contar palabras de B³ por peso'};
 if(id==='2.1-T3')return {mode:'count',n:binaryState?.dimension||4,title:'Contar palabras por peso en Bⁿ'};
 if(id==='2.1-T4')return {mode:'encode',n:binaryState?.code==='parity'?2:1,title:'Comprobar cierre bajo suma',matrix:binaryState?.code==='parity'?[[1,0],[0,1],[1,1]]:[[1],[1],[1]]};
 if(current.nonlinear)return {mode:'encode',n:2,title:'Estudiar e(b₁,b₂)=(b₁,b₂,b₁b₂)',nonlinear:true};
 return {mode:'encode',n:current.matrix?.[0]?.length||4,title:'Calcular la codificación del ejercicio',matrix:current.matrix||null};
}
function binaryOutput(model){
 if(model.nonlinear)return [...bits,bits[0]*bits[1]];
 if(model.matrix)return model.matrix.map(row=>row.reduce((sum,v,i)=>sum+v*bits[i],0)%2);
 return [...bits,bits.reduce((sum,v)=>sum+v,0)%2];
}
function transmittedWords(m){
 return Array.from({length:2**m.n},(_,i)=>{let word=Array.from({length:m.n},(_,j)=>(i>>(m.n-j-1))&1);let out=m.nonlinear?[...word,word[0]*word[1]]:m.matrix?m.matrix.map(row=>row.reduce((v,a,j)=>v+a*word[j],0)%2):[...word,word.reduce((a,b)=>a+b,0)%2];return {word,out};});
}
function binaryTimeline(m,out){
 let timeline=[];
 if(m.mode==='encode'){
  timeline.push({title:'Leer la entrada',body:`La entrada es ${bits.join('')}. Cada coordenada de salida se calcula con la regla del ejercicio.`});
  if(m.nonlinear){timeline.push({title:'Conservar b₁',body:`b₁ = ${bits[0]}.`},{title:'Conservar b₂',body:`b₂ = ${bits[1]}.`},{title:'Calcular el producto',body:`b₁ × b₂ = ${bits[0]} × ${bits[1]} = ${bits[0]*bits[1]}.`});}
  else{
   let rows=m.matrix||[...Array.from({length:bits.length},(_,i)=>bits.map((_,j)=>+(i===j))),bits.map(()=>1)];
   rows.forEach((row,i)=>{let acc=0;row.forEach((a,j)=>{let term=a*bits[j],old=acc;acc=(acc+term)%2;timeline.push({title:`Salida ${i+1} · término ${j+1}`,body:`a${i+1}${j+1} × b${j+1} = ${a} × ${bits[j]} = ${term}. Acumulado: (${old} + ${term}) mod 2 = ${acc}.`});});timeline.push({title:`Terminar la coordenada ${i+1}`,body:`Salida ${i+1} = ${acc}.`});});
  }
  timeline.push({title:'Reunir la palabra codificada',body:`e(${bits.join('')}) = ${out.join('')}.`});
 }else{
  const word=m.mode==='received'?received:bits;let sum=0;
  timeline.push({title:'Leer la palabra',body:`La palabra es ${word.join('')}.`});
  word.forEach((v,i)=>{let old=sum;sum+=v;timeline.push({title:`Leer el bit ${i+1}`,body:`Bit ${i+1} = ${v}. Cantidad de unos acumulada: ${old} + ${v} = ${sum}.`});});
  timeline.push({title:'Peso',body:`Hay ${sum} unos: w(${word.join('')}) = ${sum}.`});
  if(m.mode!=='weight'&&m.mode!=='count')timeline.push({title:'Paridad',body:`${sum} mod 2 = ${sum%2}. La paridad es ${sum%2===0?'par':'impar'}.`});
  if(m.mode==='received')timeline.push({title:'Verificar el código de paridad par',body:sum%2?'Se detecta un error: la palabra recibida tiene paridad impar.':'No se detecta error. La paridad par no permite descartar un número par de alteraciones.'});
 }
 return timeline;
}
binary=function(){
 if(!binaryState||binaryState.id!==current.id){binaryState={id:current.id,index:0,selected:current.id==='2.1-11'?-1:0,feedback:'',code:'repeat'};let model=binaryModel();bits=Array(model.n).fill(0);received=[];if(current.words&&model.mode!=='encode'){bits=[...current.words[0]].map(Number);if(model.mode==='received')received=[...bits];}}
 const m=binaryModel();if(bits.length!==m.n)bits=Array(m.n).fill(0);
 let out=binaryOutput(m);
 if(m.mode==='encode'&&received.length!==out.length)received=[...out];
 if(m.mode==='received'&&received.length!==m.n)received=[...bits];
 const hasTransmission=m.mode==='encode'||m.mode==='received';
 const activeWord=m.mode==='received'?received:bits;
 let weight=activeWord.reduce((sum,b)=>sum+b,0),parity=weight%2;
 const bitButtons=(values,attr)=>values.map((b,i)=>`<button type="button" class="bit ${b?'one':''}" ${attr}="${i}" aria-label="${attr==='data-bit'?'Entrada':'Recibido'}: bit ${i+1}, valor ${b}">${b}</button>`).join('');
 let models=current.id==='2.1-T4'?'<label>Código <select id="binary-code"><option value="repeat">Repetición: {000,111}</option><option value="parity">Paridad (2,3)</option></select></label>':'';
 if(current.id==='2.1-T3')models+='<label>Dimensión n <select id="binary-dimension">'+Array.from({length:8},(_,i)=>`<option value="${i+1}">n = ${i+1}</option>`).join('')+'</select></label>';
 let cases=current.words?'<label>Palabra del enunciado <select id="binary-case">'+(current.id==='2.1-11'?'<option value="-1">Usar la palabra codificada de arriba</option>':'')+current.words.map((w,i)=>`<option value="${i}">(${String.fromCharCode(97+i)}) ${w}</option>`).join('')+'</select></label>':'';
 let introduction=m.mode==='encode'?'1. Cambia los bits de entrada. 2. Recorre el cálculo con Siguiente. 3. Altera la palabra recibida para simular errores.':m.mode==='received'?'Elige una palabra del enunciado y recorre su peso y paridad. Puedes cambiar los bits recibidos para probar otras palabras.':'Elige una palabra o cambia sus bits; luego pulsa Siguiente para contar los unos paso a paso.';
 const title=current.id==='2.1-1'?'e(b₁,b₂,b₃)=(b₁,b₂,b₃,b₁+b₃ mod 2)':current.id==='2.1-2'?'e(b₁,b₂,b₃)=(b₁,b₂,b₃,0)':current.id==='2.1-3'?'e(b₁,b₂,b₃)=(b₁,b₂)':m.title;
 let ui=`<h3>${title}</h3><p class="binary-help">${introduction}</p><div class="binary-case-controls">${models}${cases}</div>`;
 if(m.mode!=='received')ui+=`<div class="binary-label">ENTRADA · CADA CLIC CAMBIA 0 ↔ 1</div><div class="bit-row">${bitButtons(bits,'data-bit')}</div><div class="binary-answer">Peso = <b>${weight}</b> · Paridad = <b>${parity}</b>${m.mode==='encode'?`<br><span id="binary-encoding">${bits.join('')} → ${out.join('')}</span>`:''}</div>`;
 if(hasTransmission){
  const base=m.mode==='encode'?out:[...current.words[binaryState.selected]].map(Number);
  const errors=received.reduce((sum,b,i)=>sum+(b!==base[i]),0);
  let valid=m.mode==='encode'?transmittedWords(m).some(x=>x.out.join('')===received.join('')):received.reduce((sum,b)=>sum+b,0)%2===0;
  let rule=m.mode==='received'||(m.mode==='encode'&&!m.matrix&&!m.nonlinear)||current.id==='2.1-11'||(current.id==='2.1-T4'&&binaryState.code==='parity')?'paridad par':'pertenencia al conjunto de palabras código de esta función';
  ui+=`<div class="binary-output"><div class="binary-label">PALABRA RECIBIDA · HAZ CLIC PARA ALTERAR UN BIT</div><div class="bit-row">${bitButtons(received,'data-received')}</div><div id="error-status" role="status"><b>Bits alterados en la simulación: ${errors}.</b><br>Regla comprobada: ${rule}.<br>${valid?'La palabra recibida es válida para el código; el código no detecta un error. Esto no garantiza que sea igual a la enviada.':'La palabra recibida no es válida para el código: se detecta error.'}</div><p class="binary-help">«Restaurar transmisión» recupera <b>${base.join('')}</b>${m.mode==='encode'?' y conserva la entrada '+bits.join(''):''}.</p><div class="binary-actions"><button type="button" id="restore-bits">Restaurar transmisión</button><button type="button" id="binary-reset-all">Reiniciar todo</button></div><p id="restore-feedback" class="binary-feedback" role="status" aria-live="polite">${esc(binaryState.feedback)}</p></div>`;
 }else ui+='<div class="binary-actions"><button type="button" id="binary-reset-all">Reiniciar todo</button></div><p id="restore-feedback" class="binary-feedback" role="status" aria-live="polite">'+esc(binaryState.feedback)+'</p>';
 const timeline=binaryTimeline(m,out);binaryState.index=Math.min(binaryState.index,timeline.length-1);
 ui+=`<section class="lab-walk binary-walk"><h4>Desarrollo iterativo · ${m.mode==='encode'?'regla del ejercicio':m.mode==='weight'||m.mode==='count'?'conteo de unos':'peso y paridad'}</h4><label>Ir al paso del laboratorio <select id="binary-step">${timeline.map((s,i)=>`<option value="${i}">${i+1}. ${esc(s.title)}</option>`).join('')}</select></label><div class="step-navigation"><button type="button" id="bit-prev">← Anterior</button><span id="bit-count"></span><button type="button" id="bit-next">Siguiente →</button></div><div id="bit-operation" aria-live="polite"></div><button type="button" id="bit-reset">Reiniciar recorrido</button></section>`;
 if(m.mode==='count'||current.id==='2.1-T4'||current.id==='2.1-ML1'||current.id==='2.1-11'){
  const words=transmittedWords(m);const counts=Array.from({length:m.n+1},(_,k)=>words.filter(x=>x.word.reduce((a,b)=>a+b,0)===k).length);
  if(m.mode==='count')ui+=`<h4>Comprobar el conteo en B${m.n}</h4><p>${counts.map((v,k)=>`Peso ${k}: ${v} palabra(s)`).join(' · ')}. Total: ${2**m.n}.</p><p>En general: peso 1 → n palabras; peso 2 → n(n−1)/2 palabras.</p>`;
  ui+='<details><summary>'+ (m.mode==='count'?'Ver todas las palabras':'Ver todas las palabras código')+'</summary><table><thead><tr><th>Entrada</th><th>'+(m.mode==='count'?'Peso':'Salida')+'</th></tr></thead><tbody>'+words.map(x=>'<tr><td>'+x.word.join('')+'</td><td>'+(m.mode==='count'?x.word.reduce((a,b)=>a+b,0):x.out.join(''))+'</td></tr>').join('')+'</tbody></table></details>';
 }
 $('#binary-lab').innerHTML=ui;
 if($('#binary-case')){$('#binary-case').value=String(binaryState.selected);$('#binary-case').onchange=()=>{binaryState.selected=Number($('#binary-case').value);binaryState.index=0;binaryState.feedback='';if(current.id==='2.1-11'&&binaryState.selected===-1)received=binaryOutput(m);else{let word=[...current.words[binaryState.selected]].map(Number);if(m.mode==='received'||current.id==='2.1-11')received=word;else bits=word;}binary();};}
 if($('#binary-dimension')){$('#binary-dimension').value=String(m.n);$('#binary-dimension').onchange=()=>{binaryState.dimension=Number($('#binary-dimension').value);bits=[];received=[];binaryState.index=0;binary();};}
 if($('#binary-code')){$('#binary-code').value=binaryState.code;$('#binary-code').onchange=()=>{binaryState.code=$('#binary-code').value;bits=[];received=[];binaryState.index=0;binary();};}
 $$('[data-bit]').forEach(button=>button.onclick=()=>{bits[Number(button.dataset.bit)]^=1;if(current.id==='2.1-11')binaryState.selected=-1;received=[];binaryState.index=0;binaryState.feedback='';binary();});
 $$('[data-received]').forEach(button=>button.onclick=()=>{received[Number(button.dataset.received)]^=1;binaryState.index=0;binaryState.feedback='';binary();});
 if($('#restore-bits'))$('#restore-bits').onclick=()=>{let original=m.mode==='encode'?binaryOutput(m):[...current.words[binaryState.selected]].map(Number);received=[...original];if(current.id==='2.1-11')binaryState.selected=-1;binaryState.index=0;binaryState.feedback=`Transmisión restaurada: ${received.join('')}. Bits alterados: 0.`;binary();$('#restore-feedback').scrollIntoView({block:'nearest'});};
 $('#binary-reset-all').onclick=()=>{binaryState=null;binary();binaryState.feedback='Laboratorio reiniciado. Se recuperó el estado inicial.';binary();};
 function show(){let ix=binaryState.index;$('#bit-prev').disabled=ix===0;$('#bit-next').disabled=ix===timeline.length-1;$('#bit-count').textContent=`${ix+1} / ${timeline.length}`;$('#binary-step').value=String(ix);$('#bit-operation').textContent=timeline[ix].title+': '+timeline[ix].body;reportHeight();}
 $('#bit-prev').onclick=()=>{binaryState.index=Math.max(0,binaryState.index-1);show();};$('#bit-next').onclick=()=>{binaryState.index=Math.min(timeline.length-1,binaryState.index+1);show();};$('#bit-reset').onclick=()=>{binaryState.index=0;show();};$('#binary-step').onchange=()=>{binaryState.index=Number($('#binary-step').value);show();};show();
};
const beforeBinaryReset=$('#reset').onclick;
$('#reset').onclick=()=>{binaryState=null;camera={yaw:0,pitch:0,zoom:1};variants=0;$('#power').value='2';beforeBinaryReset();$$('[data-variant]').forEach((b,i)=>b.classList.toggle('active',i===0));};
if(current.lab==='binary'){binaryState=null;binary();}
