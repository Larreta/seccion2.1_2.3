'use strict';
// Extend the interactive laboratory while keeping it isolated from the lesson UI.
const labHost=document.querySelector('.lab');
const labExtra=document.createElement('div');labExtra.className='lab-extra';
labExtra.innerHTML='<div class="view-controls"><button id="lab-final">Ver figura final</button><button id="lab-restart">Reiniciar laboratorio</button></div>';
document.querySelector('#lab-walk').after(labExtra);labExtra.hidden=current.lab==='binary';
const primitiveWalk=labWalk;
function operationTimeline(){
 if(current.lab==='transform'){
  let list=[];
  points.forEach(([x,y],i)=>{
   let a=A[0][0],b=A[0][1],c=A[1][0],d=A[1][1];let x1=a*x,x2=b*y,y1=c*x,y2=d*y;
   const prefix=`V${i+1} = (${round(x)}, ${round(y)})`;
   const stages=[['Leer el vértice',`${prefix}. La primera fila calcula x′ y la segunda calcula y′.`],['Primer producto de x′',`(${round(a)}) × (${round(x)}) = ${round(x1)}`],['Segundo producto de x′',`(${round(b)}) × (${round(y)}) = ${round(x2)}`],['Sumar para obtener x′',`${round(x1)} + (${round(x2)}) = ${round(x1+x2)}`],['Primer producto de y′',`(${round(c)}) × (${round(x)}) = ${round(y1)}`],['Segundo producto de y′',`(${round(d)}) × (${round(y)}) = ${round(y2)}`],['Sumar para obtener y′',`${round(y1)} + (${round(y2)}) = ${round(y1+y2)}`],['Ubicar el vértice transformado',`V${i+1}′ = (${round(x1+x2)}, ${round(y1+y2)}). Se agrega este punto a la imagen.`]];
   stages.forEach(([title,body],phase)=>list.push({title,body,vertex:i,phase}));
  });
  return list;
 }
 return [];
}
labWalk=function(){
 if(current.lab!=='transform'){primitiveWalk();return;}
 let list=operationTimeline();labStep=Math.max(0,Math.min(list.length-1,labStep));let item=list[labStep];
 document.querySelector('#lab-counter').textContent=`Operación ${labStep+1} / ${list.length}`;
 document.querySelector('#lab-prev').disabled=labStep===0;document.querySelector('#lab-next').disabled=labStep===list.length-1;
 document.querySelector('#lab-calculation').innerHTML=`<b>Vértice ${item.vertex+1} · ${item.title}</b><br>${item.body}`;
};
document.querySelector('#lab-final').onclick=()=>{if(current.lab==='transform')labStep=operationTimeline().length-1;else if(current.lab==='graph')labStep=graphA.length*graphA.length-1;labWalk();draw();};
document.querySelector('#lab-restart').onclick=()=>{document.querySelector('#reset').click();labWalk();draw();};
// Binary arithmetic now has its own backwards/forwards traversal.
const previousBinary=binary;
binary=function(){previousBinary();let panel=document.createElement('div');panel.className='lab-walk';let sum=0;let stages=bits.map((b,i)=>{let old=sum;sum=(sum+b)%2;return `Bit ${i+1}: ${old} + ${b} = ${sum} (módulo 2). Unos leídos: ${bits.slice(0,i+1).reduce((x,y)=>x+y,0)}.`;});let ix=0;
 panel.innerHTML='<b>Recorrido iterativo de la paridad</b><div class="step-navigation"><button id="bit-prev">← Anterior</button><span id="bit-count"></span><button id="bit-next">Siguiente →</button></div><div id="bit-operation"></div><button id="bit-reset">Reiniciar recorrido</button>';
 document.querySelector('#binary-lab').append(panel);
 function show(){panel.querySelector('#bit-prev').disabled=ix===0;panel.querySelector('#bit-next').disabled=ix===stages.length-1;panel.querySelector('#bit-count').textContent=`${ix+1} / ${stages.length}`;panel.querySelector('#bit-operation').textContent=stages[ix]+(ix===stages.length-1?` Paridad de la entrada: ${sum}.`:'');reportHeight();}
 panel.querySelector('#bit-prev').onclick=()=>{ix--;show();};panel.querySelector('#bit-next').onclick=()=>{ix++;show();};panel.querySelector('#bit-reset').onclick=()=>{ix=0;show();};show();
};
function reportHeight(){parent.postMessage({type:'kolman-height',height:Math.ceil(labHost.getBoundingClientRect().height)+10},'*');}
window.addEventListener('message',event=>{
 if(event.source!==parent)return;
 if(event.data?.type==='kolman-reset'){document.querySelector('#reset').click();labWalk();draw();}
 if(event.data?.type==='kolman-step'){
  if(event.data.theme)document.body.dataset.theme=event.data.theme;
 }
 reportHeight();
});
new ResizeObserver(reportHeight).observe(labHost);
if(current.id==='2.1-T1')bits=[0,0];if(current.id==='2.1-T2')bits=[0,0,0];if(current.lab==='binary')binary();else labWalk();
reportHeight();
// Keep unreached output coordinates hidden until their arithmetic is complete.
const chapterWalk=labWalk;
labWalk=function(){chapterWalk();if(current.lab!=='transform'||points.length>12)return;let complete=Math.floor((labStep+1)/8);document.querySelectorAll('#vertex-table tbody tr').forEach((row,i)=>{let cell=row.cells[2];if(i<complete){let [x,y]=points[i];cell.textContent=`(${round(A[0][0]*x+A[0][1]*y)}, ${round(A[1][0]*x+A[1][1]*y)})`;}else cell.textContent=i===Math.floor(labStep/8)?'En desarrollo':'—';});};
const animateButton=document.querySelector('#animate-transform');const originalAnimate=animateButton.onclick;
animateButton.onclick=()=>{labStep=operationTimeline().length-1;labWalk();originalAnimate();};
labWalk();
// Select any arithmetic operation without losing the accumulated construction.
const operationSelector=document.createElement('label');operationSelector.className='operation-selector';operationSelector.innerHTML='Ir a operación del laboratorio <select id="lab-operation"></select>';
document.querySelector('#lab-walk').prepend(operationSelector);
const beforeOperationSelect=labWalk;
labWalk=function(){beforeOperationSelect();if(current.lab!=='transform'){operationSelector.hidden=true;return;}operationSelector.hidden=false;const list=operationTimeline();const select=operationSelector.querySelector('select');if(select.options.length!==list.length||select.dataset.key!==JSON.stringify(A)){select.innerHTML=list.map((item,i)=>`<option value="${i}">${i+1}. V${item.vertex+1}: ${item.title}</option>`).join('');select.dataset.key=JSON.stringify(A);}select.value=String(labStep);select.onchange=()=>{labStep=Number(select.value);labWalk();draw();};};
labWalk();
