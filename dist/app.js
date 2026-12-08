const schedule = [
  {name:'Segunda',full:'Segunda-feira',cross:['05:00','06:00','07:00','08:00','16:00','18:00','19:00','20:00'],ritmos:[]},
  {name:'Terça',full:'Terça-feira',cross:['06:00','07:00','09:00','17:00','18:00','19:00'],ritmos:['08:00']},
  {name:'Quarta',full:'Quarta-feira',cross:['05:00','06:00','07:00','08:00','16:00','18:00','19:00','20:00'],ritmos:[]},
  {name:'Quinta',full:'Quinta-feira',cross:['06:00','07:00','09:00','17:00','18:00','19:00'],ritmos:['08:00']},
  {name:'Sexta',full:'Sexta-feira',cross:['05:00','06:00','07:00','08:00','16:00','18:00','19:00','20:00'],ritmos:[]}
];
let filter='todas';
const daySelect=document.getElementById('day');
const days=document.getElementById('schedule-days');
function renderSchedule(){
  const selected=daySelect.value;
  days.classList.toggle('single',selected!=='todos');
  days.style.gridTemplateColumns=selected==='todos'?'repeat(5,1fr)':'1fr';
  days.innerHTML=schedule.map((day,index)=>{
    if(selected!=='todos'&&Number(selected)!==index)return '';
    const entries=['cross','ritmos'].flatMap(type=>(filter==='todas'||filter===type)?day[type].map(time=>({type,time})):[]).sort((a,b)=>a.time.localeCompare(b.time));
    return `<article class="day"><h3>${day.name.toUpperCase()}<span>${day.full}</span></h3>${entries.length?entries.map(entry=>`<div class="class-slot ${entry.type}"><time>${entry.time}</time><small>${entry.type==='cross'?'CROSS':'RITMOS'}</small></div>`).join(''):'<p class="empty">Sem aula de ritmos neste dia.</p>'}</article>`;
  }).join('');
  days.scrollLeft=0;
}
function setFilter(value){filter=value;document.querySelectorAll('[data-filter]').forEach(button=>{const active=button.dataset.filter===value;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});renderSchedule();}
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>setFilter(button.dataset.filter)));
document.querySelectorAll('[data-modality-link]').forEach(link=>link.addEventListener('click',()=>{daySelect.value='todos';setFilter(link.dataset.modalityLink);}));
daySelect.addEventListener('change',renderSchedule);
const menu=document.querySelector('.menu-toggle');const nav=document.querySelector('.header nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu');}));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu');menu.focus();}});
document.getElementById('year').textContent=new Date().getFullYear();
renderSchedule();
