import * as optics from './lab-optics.js';
import * as circuits from './lab-circuits.js';
import * as kinetics from './lab-kinetics.js';

const labs = [optics,circuits,kinetics];
const $ = selector => document.querySelector(selector);
const paths = {
  mail:'M3 5h18v14H3z M3 6l9 7 9-7',
  sound:'M3 9h4l5-4v14l-5-4H3z M16 9q3 3 0 6 M19 5q6 7 0 14',
  mute:'M3 9h4l5-4v14l-5-4H3z M16 9l6 6m0-6l-6 6',
  share:'M9 11l7-4m-7 6 7 4 M9 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M22 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M22 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  scan:'M3 8V4h5m8 0h5v4m0 8v4h-5m-8 0H3v-4 M3 12h18m-12-3h6m-6 6h6',
  game:'M8 6h8q4 0 5 6l1 5q-1 5-6-1H8q-5 6-6 1l1-5q1-6 5-6z M6 11h4m-2-2v4m7-1h.2m2-2h.2',
  diamond:'M12 2l9 10-9 10-9-10z M12 8v5m0 3h.1',
  check:'M4 12l5 5L20 6',
  sliders:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10 M7 4h4v4H7z M13 10h4v4h-4z M7 16h4v4H7z',
  reset:'M4 5v6h6 M4 11a8 8 0 1 1 1 6',
  expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  close:'M5 5l14 14M5 19L19 5',
  move:'M12 2v20m-3-3 3 3 3-3M9 5l3-3 3 3M2 12h20m-3-3 3 3-3 3M5 9l-3 3 3 3',
  angle:'M20 19H3L16 4 M12 19q0-5-3-7',
  bend:'M2 12h20M5 3l7 9 3 9 M12 2v5m0 10v5',
  target:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 12h.1',
  bolt:'M14 2L4 14h7l-1 8 10-13h-7z',
  wave:'M2 12q5-15 10 0t10 0',
  cloud:'M7 19a5 5 0 0 1-1-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1 0 9z M9 13l2 2 4-4',
  download:'M12 3v12m-5-5 5 5 5-5 M4 15v5h16v-5'
};
function icon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[name]+'"/></svg>';
}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));

// Hand-drawn sprites encoded as local SVG data URLs.
const sprites = {
  logo:['.....wwwwww....','.....w....w..g.','......w..w.....','...g..w..w.....','......w..w.....','.....w....w....','.....w....w....','....w..ggggw...','...wgggggttgw..','...wggwggggtw..','..wggggggwtttw.','.wggwgggggttttw','.wgggggtttttttw','.wttttttttttttw','..wwwwwwwwwwww.'],
  Optics:['.......w.......','......wcw......','......wcw......','.....wcbvw.....','.....wcbvw.....','....wccbbvw....','....wcbbvvw....','...wccbbvvvw...','...wcbbvvppw...','..wccbbvvpppw..','..wcbbvvppppw..','.wccbbvvpppppw.','.wwwwwwwwwwwww.'],
  Circuits:['.......yyy...','......yya....','.....yyya....','....yyya.....','...yyyya.....','..yyyyyyyyya.','.yyyyyyyyya..','.....ayyya...','.....ayya....','....ayya.....','....aya......','...ya........','...a.........'],
  Kinetics:['.....ppp.....','....pwwpv....','....pwppv....','....vppvv....','.....vvv.....','....v...v....','...v.....v...','..vv.....vv..','.ppp.....ppp.','pwwpv...pwwpv','pwppv...pwppv','vppvv...vppvv','.vvv.....vvv.'],
  trophy:['..yyyyyyyyy..','yyywyyyyyyaay','y.ywyyyyyya.y','y.ywyyyyyya.y','.yaayyyyyaay.', '..yaayyaaay..','....aaaaa....','.....aya.....','.....aya.....','...yyyyyyy...','..aaaaaaaaa..']
};
function sprite(name,size) {
  const rows=sprites[name], colors={w:'#eefaff',g:'#4effd2',t:'#0abaaf',c:'#6ffaff',b:'#4499ff',v:'#8f5aff',p:'#d29aff',y:'#ffdc5e',a:'#ee911b'};
  let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+rows[0].length+' '+rows.length+'" shape-rendering="crispEdges">';
  for(const [c,color] of Object.entries(colors)){
    let d='';
    rows.forEach((row,y)=>[...row].forEach((pixel,x)=>{if(pixel===c)d+='M'+x+' '+y+'h1v1h-1z'}));
    if(d)svg+='<path fill="'+color+'" d="'+d+'"/>';
  }
  const img=new Image(size,size);
  img.alt='';
  img.src='data:image/svg+xml,'+encodeURIComponent(svg+'</svg>');
  return img;
}
$('#logo').append(sprite('logo',39));
$('link[rel=icon]').href=$('#logo img').src;
$('#trophy').append(sprite('trophy',22));

// A low-resolution landscape keeps every star, ridge and ring on the same pixel grid.
function nightSky(){
  const sky=$('#sky'), c=sky.getContext('2d');
  const w=sky.width=Math.ceil(innerWidth/2), h=sky.height=Math.ceil(innerHeight/2);
  let seed=187;
  const rnd=()=> (seed=seed*16807%2147483647)/2147483647;
  const gradient=c.createLinearGradient(0,0,0,h);
  ['#090e21','#172049','#3c367c','#7553a2','#342b66','#10152c','#090d19'].forEach((col,i)=>gradient.addColorStop([0,.23,.43,.58,.68,.84,1][i],col));
  c.fillStyle=gradient;c.fillRect(0,0,w,h);
  const pixel=(x,y,col,a=1,b=1)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),a,b)};
  for(let i=0;i<w*h/360;i++){
    const x=rnd()*w,y=rnd()*h, col=['#6b6fba','#a996db','#d2dafe','#646aa7'][i%4];
    if(y<112&&x<w*.37&&i%3)continue;
    pixel(x,y,col);
    if(i%17===0){pixel(x-1,y,col,3);pixel(x,y-1,col,1,3);pixel(x,y,'#fff')}
  }
  const compact=w<=370;
  const px=Math.round(w*(compact ? .84 : Math.min(.575,1-207/w)));
  const py=compact?80:(innerHeight<=835&&w>425?62:73),r=compact?Math.min(15,Math.floor(w/15)):w<480?16:20;
  const halo=c.createRadialGradient(px,py,0,px,py,65);
  halo.addColorStop(0,'#be74f044');halo.addColorStop(1,'#7358dd00');
  c.fillStyle=halo;c.fillRect(px-65,py-65,130,130);
  for(let x=-2*r;x<=2*r;x++)for(let y=-r*1.4;y<=r*1.4;y++){
    const d=Math.hypot(x,y)/r,t=(y+.3*x)/r;
    const ring=Math.hypot((x-.3*y)*.51,t*r*3.8)/r;
    if(d<=1){
      const band=Math.floor((t+.07*Math.sin(x/6)+1.1)*9);
      const stripes='22233322221121111000';
      let shade=Number(stripes[band]||0);
      if(Math.hypot(x+r*.34,y+r*.36)>r*1.08)shade--;
      if(d>.94&&y<0)shade=3;
      pixel(px+x,py+y,['#47358a','#6843b6','#975bdb','#d384ee','#ffc3db'][1+shade]);
    }
    if(ring>.74&&ring<1.04&&(t>0||d>1))pixel(px+x,py+y,ring<.82?'#a06ce2':t>0?'#ffbcda':'#b481d5');
  }
  for(const [a,b] of [[.39,72],[.94,62],[.11,127]]){
    for(let i=0;i<22;i++)pixel(a*w+i,b-i*.43,'rgba(159,185,255,'+(1-i/22)+')');
  }
  for(let layer=0;layer<5;layer++){
    let noise=0;
    for(let x=0;x<w;x++){
      noise=noise*.94+(rnd()-.5)*3;
      const ridge=h*(.48+.083*layer)+Math.sin(x*.034+layer*7)*16+Math.sin(x*.11+layer)*4+noise;
      const color=['#453f87','#31336c','#222657','#151c3e','#090e20'][layer];
      pixel(x,ridge,color,1,h);
      if(layer>1&&rnd()<.21){
        const s=Math.floor((rnd()+.1)*(layer-1)*12);
        for(let j=0;j<s;j++){
          const half=Math.floor((j%5+j*.5)*.32);
          pixel(x-half,ridge-s+j,color,half*2+1,4);
        }
      }
    }
  }
}
nightSky();
window.addEventListener('resize',nightSky);

const badgeInfo=[
  ['Chain Reaction','Light the optical sensor.'],
  ['Safety Inspector','Trip the thermal fuse.'],
  ['Molecule Maker','Make a product molecule.'],
  ['First Hypothesis','Test a prediction.'],
  ['Lab Explorer','Solve a mystery at each station.'],
  ['Master Scientist','Investigate all nine mysteries.']
];
let progress={badges:[],solved:[],sound:true,lens:false};
try {
  const saved=JSON.parse(localStorage.getItem('pocketlab-v1'));
  function ids(values,min,max){
    if(!Array.isArray(values))return [];
    return [...new Set(values.filter(id=>Number.isInteger(id)&&id>=min&&id<=max))];
  }
  progress.badges=ids(saved?.badges,0,badgeInfo.length-1);
  progress.solved=ids(saved?.solved,1,9);
  for(const key of ['sound','lens','read']){
    if(typeof saved?.[key]==='boolean')progress[key]=saved[key];
  }
} catch {}
function save(){try{localStorage.setItem('pocketlab-v1',JSON.stringify(progress))}catch{}}
let timer;
function notify(message){
  $('#toast').textContent=message;
  clearTimeout(timer);
  timer=setTimeout(()=>$('#toast').textContent='',3100);
}
function award(...ids){
  const fresh=ids.filter(id=>!progress.badges.includes(id));
  if(!fresh.length)return;
  progress.badges.push(...fresh);
  save();
  $('#count').textContent=progress.badges.length+'/6';
  notify('Badge earned! '+fresh.map(i=>badgeInfo[i][0]).join(' · '));
}
$('#count').textContent=progress.badges.length+'/6';
let audio;
function tone(notes,duration=.12,type='sine'){
  if(!progress.sound||!audio)return;
  notes.forEach((hz,i)=>{
    const osc=audio.createOscillator(), gain=audio.createGain(), t=audio.currentTime+.045*i;
    osc.type=type;osc.frequency.value=hz;
    gain.gain.setValueAtTime(.0001,t);
    gain.gain.exponentialRampToValueAtTime(.055,t+.01);
    gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);osc.stop(t+duration);
  });
}
function unlockAudio(){
  if(!window.AudioContext)return;
  try{audio??=new AudioContext()}catch{return}
  if(audio.state==='suspended')audio.resume().catch(()=>{});
}
for(const event of ['pointerdown','keydown'])document.addEventListener(event,unlockAudio,{capture:true});
document.addEventListener('click',e=>{if(e.target.closest('button'))tone([610],.07)});
function preferences(){
  $('#sound').innerHTML=icon(progress.sound?'sound':'mute');
  $('#sound').setAttribute('aria-label',progress.sound?'Mute sound':'Enable sound');
  $('#lens').setAttribute('aria-checked',String(progress.lens));
  $('#lens').title='X-Ray Math: '+(progress.lens?'ON':'OFF');
  $('#note').classList.toggle('unread',!progress.read);
  save();
}
preferences();
$('#sound').onclick=()=>{progress.sound=!progress.sound;preferences()};
$('#lens').onclick=()=>{progress.lens=!progress.lens;preferences()};
function modal(title,html){
  $('#modalTitle').textContent=title;
  $('#content').innerHTML=html;
  $('dialog').showModal();
}
$('#close').onclick=()=>$('dialog').close();
$('dialog').onclick=e=>{if(e.target===$('dialog'))e.target.close()};
$('#note').onclick=()=>{
  progress.read=true;preferences();
  modal("Brother’s Lab Note",`<p>Hey, Chief Explorer!</p><p>I made you a lab you can’t break. Go ahead and blow the virtual fuse. I put the reset button right there for a reason.</p><p>Here’s my challenge. Can you hit the gold sensor with the laser without moving the prism? Once you’ve got it, switch the prism to diamond and see where the light goes.</p><p>Try your own wild guesses, too. After the first visit, you can take the whole lab offline.</p><strong>Love,<br>Your brother</strong>`);
};
$('#badges').onclick=()=>modal('Discovery Badges',badgeInfo.map(([title,hint],i)=>
  '<div class="row">'+(progress.badges.includes(i)?sprite('trophy',26).outerHTML:icon('diamond'))+'<div>'+title+'<small>'+hint+'</small></div>'+(progress.badges.includes(i)?'Earned':'Locked')+'</div>').join('')+'<strong>'+progress.solved.length+' of 9 mysteries explored</strong>');

const scene=$('#scene'),ctx=scene.getContext('2d');
let station,lab,state,sim,mode,prediction,locked,drag,scale,offsetX,offsetY;
const sessions=[];
const sandboxes=[];
const portable=document.documentElement.hasAttribute('data-portable');
const api={award,tone,notify, reduced:matchMedia('(prefers-reduced-motion: reduce)').matches};
function defaults(module){
  return Object.fromEntries(Object.entries(module.fields).map(([key,f])=>[key,f[2]]));
}
function switchLab(index,setup){
  if(lab)$('#toast').textContent='';
  if(lab)sessions[station]={mode,state,sim,prediction,locked};
  station=index;lab=labs[index];
  document.documentElement.style.setProperty('--accent',lab.color);
  document.body.dataset.lab=lab.name.toLowerCase();
  $('#deck-title').textContent=lab.deck;
  $('#num').textContent='0'+(index+1);
  $('h1').textContent=lab.title;
  document.querySelectorAll('nav button').forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
  if(!setup&&sessions[index]){
    ({mode,state,sim,prediction,locked}=sessions[index]);
    renderStation();
  }else start(0,setup);
}
labs.forEach(({name},i)=>{
  const b=document.createElement('button');
  b.append(sprite(name,27),name);
  b.onclick=()=>switchLab(i);
  $('nav').append(b);
});
function chooseMode(n){
  if(n===mode)return;
  $('#toast').textContent='';
  if(!mode)sandboxes[station]={state,sim};
  if(!n&&sandboxes[station]){
    ({state,sim}=sandboxes[station]);
    mode=0;locked=false;prediction=null;
    renderStation();
  }else start(n);
}
function start(n,setup){
  mode=n;prediction=null;locked=n>0;
  state={...defaults(lab),...(setup||lab.mysteries[n-1]?.setup)};
  sim=lab.create(state);
  renderStation();
}
function renderStation(){
  previousStill=null;drag=null;
  $('.live span').textContent=locked?'Predict':'Live';
  $('#view').scrollLeft=0;
  $('#modes').innerHTML=['Free Play',...lab.mysteries.map(m=>m.name)].map((label,i)=>
    '<button aria-pressed="'+(i===mode)+'" title="'+(i?'Mystery '+i+' · '+label:'Free Play')+'">'+
    (!i?icon('game'):progress.solved.includes(station*3+i)?icon('check'):'<span class="number">0'+i+'</span>')+label+'</button>').join('');
  [...$('#modes').children].forEach((btn,i)=>btn.onclick=()=>{
    chooseMode(i);
    $('#modes').children[i].focus({preventScroll:true});
  });
  $('#pause').hidden=lab!==kinetics||locked;
  updatePause();
  $('#help').innerHTML=locked?'Pick a prediction above to start.':icon(lab.hintIcon)+lab.hint;
  scene.setAttribute('aria-label',lab.title+'. '+lab.keys);
  scene.title=lab.keys;
  $('#metrics').innerHTML=lab.metrics.map(([label,glyph,color])=>
    '<div class="metric" style="color:'+color+'"><span>'+icon(glyph)+'</span><div><small>'+label+'</small><strong></strong></div></div>').join('');
  metrics=[...document.querySelectorAll('.metric strong')];
  hypothesis();
  controls();
}
function hypothesis(){
  const area=$('#hypothesis'),m=lab.mysteries[mode-1];
  area.hidden=!mode;
  if(!mode)return;
  if(!locked){
    const [result,reason]=sim.observation;
    area.innerHTML='<b>'+(prediction===result?'Prediction confirmed.':'You picked “'+m.answers[prediction]+'”.')+'</b> '+reason;
    return;
  }
  area.innerHTML='<b>Predict</b> · '+m.question+'<div class="choice">'+m.answers.map((a,i)=>'<button aria-pressed="'+(prediction===i)+'">'+a+'</button>').join('')+'<button class="primary" '+(prediction===null?'disabled':'')+'>Run test</button></div>';
  const buttons=area.querySelectorAll('button');
  buttons.forEach((button,i)=>button.onclick=()=>{
    if(i<m.answers.length){
      prediction=i;hypothesis();area.querySelector('button:last-child').focus();return;
    }
    locked=false;
    m.run?.(state,sim,api);
    lab.update(state,sim,0,api);
    sim.observation=m.observe(state,sim);
    const id=station*3+mode;
    if(!progress.solved.includes(id))progress.solved.push(id);
    const ids=[3];
    if([0,1,2].every(j=>progress.solved.some(k=>Math.floor((k-1)/3)===j)))ids.push(4);
    if(progress.solved.length===9)ids.push(5);
    award(...ids);save();
    renderStation();scene.focus({preventScroll:true});
  });
  if(prediction!==null){
    area.querySelector('b').textContent='Hypothesis locked';
    buttons.forEach((button,i)=>{if(i<m.answers.length)button.disabled=true});
  }
}
function updatePause(){
  if(lab!==kinetics)return;
  $('#pause').textContent=sim.paused?'Resume':'Pause';
  $('.live span').textContent=locked?'Predict':sim.paused?'Paused':'Live';
}
$('#pause').onclick=()=>{sim.paused=!sim.paused;updatePause()};
$('#reset').onclick=()=>start(mode);
function expand(){
  const on=document.body.classList.toggle('focus');
  sizeView();
  $('#expand').innerHTML=icon(on?'close':'expand');
  $('#expand').title=on?'Exit expanded view':'Expand experiment';
  $('#expand').setAttribute('aria-label',$('#expand').title);
}
$('#expand').onclick=expand;
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&document.body.classList.contains('focus')&&!$('dialog').open)expand();
});

// The stations supply control descriptors. Only trusted labels enter the templates.
let metrics=[],refresh=[];
function setField(key,value){
  if(locked)return;
  const [min,max]=lab.fields[key];
  state[key]=Math.min(max,Math.max(min,value));
  lab.changed?.(state,sim,key,api);
  if(key==='mode'){
    controls();
    $('#field-mode').focus({preventScroll:true});
    return;
  }
  refresh.forEach(f=>f());
}
function controls(){
  const root=$('#controls');
  root.replaceChildren();refresh=[];
  root.inert=locked;
  root.style.opacity=locked ? .55 : 1;
  for(const group of lab.controls(state,sim)){
    const box=document.createElement('div');box.className='group';root.append(box);
    for(const item of group){
      const {key,label,type,options,unit='',format=v=>v+unit}=item;
      const row=document.createElement('div');row.className='row';
      const id='field-'+key;
      box.append(row);
      if(type==='action'){
        const b=document.createElement('button');b.className='soft';row.append(b);
        b.onclick=()=>{item.action(api);refresh.forEach(f=>f())};
        refresh.push(()=>b.textContent=item.text());continue;
      }
      row.innerHTML='<label for="'+id+'">'+label+'</label>';
      if(type==='toggle'){
        const button=document.createElement('button');
        button.id=id;button.setAttribute('role','switch');button.setAttribute('aria-label',label);
        row.append(button);
        button.onclick=()=>setField(key,1-state[key]);
        refresh.push(()=>{
          button.setAttribute('aria-checked',!!state[key]);
          button.innerHTML=(state[key]?'ON':'OFF')+'<i class="toggle"></i>';
        });
      }else if(type==='choice'){
        const list=document.createElement('div');list.className='choice';
        list.setAttribute('role','group');list.setAttribute('aria-label',label);
        options.forEach((option,i)=>{
          const b=document.createElement('button');b.textContent=option;list.append(b);
          b.onclick=()=>{setField(key,i);controls();$('#controls .choice [aria-pressed=true]')?.focus()};
          refresh.push(()=>b.setAttribute('aria-pressed',state[key]===i));
        });
        row.append(list);
      }else if(type==='select'){
        const input=document.createElement('select');input.id=id;
        options.forEach((name,i)=>input.add(new Option(name,i)));
        input.onchange=()=>setField(key,input.selectedIndex);
        box.append(input);
        refresh.push(()=>input.selectedIndex=state[key]);
      }else{
        const [min,max,,step=1]=lab.fields[key];
        const input=document.createElement('input'), out=document.createElement('output');
        Object.assign(input,{id,min,max,step,type:'range',className:item.rainbow?'rainbow':''});
        input.oninput=()=>setField(key,Number(input.value));
        row.append(out);box.append(input);
        if(item.ends){
          const ends=document.createElement('div');ends.className='ends';
          ends.innerHTML='<span>'+item.ends[0]+'</span><span>'+item.ends[1]+'</span>';box.append(ends);
        }
        refresh.push(()=>{
          input.value=state[key];
          input.style.setProperty('--p',(state[key]-min)*100/(max-min)+'%');
          out.textContent=format(state[key]);
          out.style.color=item.color?.(state[key])||'';
          input.setAttribute('aria-valuetext',out.textContent);
        });
      }
    }
  }
  refresh.forEach(f=>f());
}
const phone=matchMedia('(max-width:580px) and (orientation:portrait)');
function rotated(){return phone.matches&&document.body.classList.contains('focus')}
function sizeView(){
  if(!rotated())return;
  scene.style.setProperty('--long',$('#view').clientHeight+'px');
  scene.style.setProperty('--short',$('#view').clientWidth+'px');
}
new ResizeObserver(sizeView).observe($('#view'));
function point(e){
  const rect=scene.getBoundingClientRect();
  const x=rotated()?e.clientY-rect.top:e.clientX-rect.left;
  const y=rotated()?rect.right-e.clientX:e.clientY-rect.top;
  return [(x-offsetX)/scale,(y-offsetY)/scale];
}
scene.onpointerdown=e=>{
  if(locked||drag)return;
  const target=lab.hit?.(state,...point(e));
  if(target){
    scene.setPointerCapture(e.pointerId);
    drag={target,id:e.pointerId,origin:point(e),start:{...state}};
    lab.select?.(state,sim,target,api);
    if(target==='dial')lab.move(state,drag,...point(e));
    controls();
  }
};
scene.onpointermove=e=>{
  if(locked)return;
  if(drag?.id===e.pointerId){
    lab.move?.(state,drag,...point(e));refresh.forEach(f=>f());
  }
  scene.style.cursor=drag?'grabbing':lab.hit?.(state,...point(e))?'grab':'default';
};
scene.onlostpointercapture=()=>{drag=null};
scene.onkeydown=e=>{
  if(!locked&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&lab.key?.(state,sim,e,api)){
    e.preventDefault();controls();
  }
};
let last=0,elapsed=0,grid,previousStill;
function frame(now){
  const seconds=Math.min(.05,(now-last)/1000);
  last=now;
  if(document.hidden){requestAnimationFrame(frame);return}
  if(!locked&&(!$('dialog').open||!sim.initialized)){
    sim.initialized=true;
    elapsed+=seconds;
    const wasTripped=sim.tripped;
    lab.update(state,sim,sim.paused?0:seconds,api);
    if(wasTripped!==sim.tripped)refresh.forEach(f=>f());
  }
  const w=scene.clientWidth,h=scene.clientHeight,dpr=devicePixelRatio||1;
  const stacked=lab===kinetics&&w<=550&&h>=w*.8;
  if(w&&h){
    // Avoid redrawing thousands of identical frames while studying a static diagram.
    const still=locked||(lab===optics&&!sim.pulse);
    const stamp=still?[station,mode,locked,progress.lens,w,h,dpr,...Object.values(state)].join():null;
    if(still&&stamp===previousStill){requestAnimationFrame(frame);return}
    previousStill=stamp;
    const pw=Math.round(w*dpr),ph=Math.round(h*dpr);
    if(!grid||scene.width!==pw||scene.height!==ph){
      scene.width=pw;scene.height=ph;
      grid=document.createElement('canvas');grid.width=pw;grid.height=ph;
      const g=grid.getContext('2d');g.scale(dpr,dpr);
      const step=w<560?16:24;
      for(let i=-Math.ceil(w/step/2);i<=w/step/2;i++)for(let j=-Math.ceil(h/step/2);j<=h/step/2;j++){
        const x=w/2+step*i,y=h/2+step*j;
        g.fillStyle='#334664';g.fillRect(x,y,1.4,1.4);
        if(!(i%4||j%4)){g.fillStyle='#425876';g.fillRect(x-3,y,7,1);g.fillRect(x,y-3,1,7)}
      }
    }
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,pw,ph);ctx.drawImage(grid,0,0);
    const width=stacked?570:800,height=stacked?555:400;
    scale=Math.min(w/width,(h-(stacked?76:26))/height);
    offsetX=(w-width*scale)/2;offsetY=(h-height*scale)/2;
    ctx.setTransform(scale*dpr,0,0,scale*dpr,offsetX*dpr,offsetY*dpr);
    ctx.save();
    const values=lab.draw(ctx,state,sim,progress.lens,locked||api.reduced?0:elapsed,locked,stacked);
    ctx.restore();
    values.forEach((v,i)=>{if(metrics[i].textContent!==v)metrics[i].textContent=v});
  }
  requestAnimationFrame(frame);
}

// A field is encoded as a step index in one or two bytes. No free text is accepted.
function encode(){
  const bytes=[1,station];
  for(const [key,[lo,hi,,step=1]] of Object.entries(lab.fields)){
    const n=Math.round((state[key]-lo)/step);
    if((hi-lo)/step>255)bytes.push(n>>8);
    bytes.push(n&255);
  }
  return btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
}
function loadCode(code){
  try{
    if(!/^[\w-]{3,100}$/.test(code))return false;
    const bytes=Array.from(atob(code.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0));
    const [version,index]=bytes;
    if(version!==1||!labs[index])return false;
    const setup={};
    let pos=2;
    for(const [key,[lo,hi,,step=1]] of Object.entries(labs[index].fields)){
      const high=(hi-lo)/step>255?bytes[pos++]*256:0;
      const v=lo+(high+bytes[pos++])*step;
      if(!Number.isFinite(v)||v>hi)return false;
      setup[key]=v;
    }
    if(pos!==bytes.length)return false;
    switchLab(index,setup);
    notify('Puzzle loaded in Free Play');
    return true;
  }catch{return false}
}
$('#share').onclick=()=>{
  const code=encode(),link=location.origin+location.pathname+'#p='+code;
  modal('Share Puzzle',`<p>Send a friend the code to try this setup in Free Play. Your badges stay here.</p>
    <label>Setup code<input class="code" id="code" readonly></label>
    <div class="row"><button class="primary" id="copy">Copy link</button><button class="soft" id="short">Copy code</button></div>
    <label>Open a puzzle<input id="other" class="code" maxlength="100" placeholder="Enter a setup code" autocomplete="off" spellcheck="false"></label>
    <button class="soft" id="load">Load puzzle</button><div role="status" id="feedback"></div>`);
  $('#code').value=code;
  async function copy(text){
    try{await navigator.clipboard.writeText(text);$('#feedback').textContent='Copied!'}
    catch{$('#code').value=text;$('#code').select();$('#feedback').textContent='Select Copy to finish.'}
  }
  $('#copy').hidden=portable||location.protocol==='file:';
  $('#short').classList.toggle('primary',$('#copy').hidden);
  $('#copy').onclick=()=>copy(link);
  $('#short').onclick=()=>copy(code);
  $('#other').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('#load').click()}};
  $('#load').onclick=()=>{
    if(loadCode($('#other').value.trim()))$('dialog').close();
    else $('#feedback').textContent='That code looks incomplete. Check it and try again.';
  };
};
function route(){
  if(location.hash.startsWith('#p=')&&loadCode(location.hash.slice(3)))return;
  if(location.hash){
    if(lab){notify('That puzzle link is incomplete.');return}
    notify('That puzzle link is incomplete.');
  }
  switchLab(0,defaults(optics));
}
window.addEventListener('hashchange',route);
route();
requestAnimationFrame(frame);

let installPrompt;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e});
$('#install').onclick=async()=>{
  if(installPrompt){
    const next=installPrompt;installPrompt=null;
    await next.prompt();return;
  }
  modal('Install Lab App','<p>In Chrome or Edge, open the browser menu and choose <strong>Install PocketLab</strong> or <strong>Add to Home screen</strong>. On iPhone or iPad, open Safari’s Share menu and choose <strong>Add to Home Screen</strong>.</p>Installation needs HTTPS or localhost and a supported browser. Wait for Offline Ready before going offline.');
};
window.addEventListener('appinstalled',()=>$('#install').hidden=true);
if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)$('#install').hidden=true;
async function offline(){
  const status=$('#offline span:last-child');
  if(portable){
    status.textContent='Offline copy';
    $('#offline').classList.add('ready');
    $('#install').hidden=true;
    return;
  }
  try{
    const workers=navigator.serviceWorker;
    const url=new URL('./sw.js',location.href);
    // An existing controller already handles reloads, even while update checks are offline.
    if(workers.controller?.scriptURL!==url.href){
      await workers.register(url);
      await workers.ready;
    }
    const active=workers.controller?.scriptURL===url.href?workers.controller:(await workers.ready).active;
    const channel=new MessageChannel();
    const timeout=setTimeout(()=>{status.textContent='Offline cache unverified'},5000);
    channel.port1.onmessage=e=>{
      clearTimeout(timeout);
      channel.port1.close();
      $('#offline').classList.toggle('ready',!!e.data);
      status.textContent=e.data?'Offline Ready':'Offline cache incomplete';
    };
    active.postMessage('verify',[channel.port2]);
  }catch{status.textContent='Offline unavailable'}
}
offline();
