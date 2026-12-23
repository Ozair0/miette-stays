const brand = "Miette";
const items = [
  [
    "Olive Lawn",
    "Sonoma · $620 per night",
    "45",
    "Sleeps 6 · 3 bedrooms. Wide lawns, an open kitchen and a shaded patio with a long table for everyone."
  ],
  [
    "Juniper Lodge",
    "Big Sur · $480 per night",
    "p1",
    "Sleeps 4 · 2 bedrooms. Wake to the redwoods, then take the private trail down to the creek."
  ],
  [
    "Salt House",
    "Malibu · $850 per night",
    "p0",
    "Sleeps 8 · 4 bedrooms. An infinity pool overlooking the sea, with a sun terrace and a tucked-away reading room."
  ]
];
const cta = "Plan a stay";
const choice = [
  "Guests",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8"
];
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const panel = $('dialog');
const menu = $('.menu');
const nav = $('header nav');
function toggleMenu(open){
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
function display(html){
  $('#content').innerHTML = html;
  panel.setAttribute('aria-label', $('#content h2')?.textContent || brand);
  if(!panel.open)panel.showModal();
  panel.scrollTop=0;
  $('.close').focus({preventScroll:true});
}
$('.close').onclick=()=>panel.close();
panel.onclick=e=>{if(e.target===panel && (e.clientX<panel.getBoundingClientRect().left || e.clientX>panel.getBoundingClientRect().right || e.clientY<panel.getBoundingClientRect().top || e.clientY>panel.getBoundingClientRect().bottom))panel.close()};
const key=document.title+'-saved';
let saved=[];
try{saved=JSON.parse(localStorage.getItem(key)||'[]')}catch{}
function saveLabel(i){return saved.includes(i)?'♥ Saved':'♡ Save'}
function markSaved(){
  for (const tile of $$('.tile[data-item]')) tile.classList.toggle('is-kept',saved.includes(Number(tile.dataset.item)));
  for (const button of $$('[data-saved]')) {
    if (!button.dataset.caption) button.dataset.caption=button.textContent.trim();
    button.setAttribute('aria-label',button.dataset.caption+' ('+saved.length+')');
  }
}
saved=Array.isArray(saved)?saved.filter(i=>Number.isInteger(i)&&items[i]):[];
markSaved();
function detail(i,focus){
  const [name,info,photo,body]=items[i];
  const visible=$$('.tile[data-item]').filter(el=>!el.hidden).map(el=>Number(el.dataset.item));
  const choices=visible.includes(i)?visible:items.map((_,j)=>j);
  const index=choices.indexOf(i);
  display(`<img class="detail" src="assets/${photo}.webp" alt="${name}">
    <div class="inner"><div class="switches" ${choices.length===1?'hidden':''}>
    <button aria-label="Previous property" id="prev-property">←</button>
    <span aria-live="polite">${brand} &nbsp; / &nbsp; ${index+1} of ${choices.length}</span>
    <button aria-label="Next property" id="next-property">→</button></div>
    <h2>${name}</h2><b>${info}</b><p>${body}</p><div class="row">
    <button class="action" data-inquire="${name}">${cta} ↗</button>
    <button class="pill" id="save" aria-pressed="${saved.includes(i)}">${saveLabel(i)}</button></div></div>`);
  panel.setAttribute('aria-label',name);
  const change=(step)=>{
    if(choices.length>1)detail(choices[(index+step+choices.length)%choices.length],step>0?'#next-property':'#prev-property');
  };
  $('#next-property').onclick=()=>change(1);
  $('#prev-property').onclick=()=>change(-1);
  if (focus) $(focus).focus({preventScroll:true});
  const picture=$('dialog .detail');
  if(!motion.matches) picture.animate([{opacity:.35},{opacity:1}],{duration:245});
  let start;
  picture.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
  picture.addEventListener('touchend',e=>{
    if(!start)return;
    const dx=e.changedTouches[0].clientX-start.clientX;
    const dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>55 && Math.abs(dx)>2*Math.abs(dy))change(dx<0?1:-1);
    start=null;
  },{passive:true});
  $('#save').onclick=()=>{
    saved=saved.includes(i)?saved.filter(n=>n!==i):saved.concat(i);
    try{localStorage.setItem(key,JSON.stringify(saved))}catch{}
    $('#save').textContent=saveLabel(i);
    $('#save').setAttribute('aria-pressed',saved.includes(i));
    markSaved();
  };
}
panel.addEventListener('keydown',e=>{
  if(!$('#next-property')||e.altKey||e.metaKey||e.ctrlKey)return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();
    $(e.key==='ArrowLeft'?'#prev-property':'#next-property').click();
  }
});
function shortlist(){
  display(`<div class="inner"><div class="eyebrow">${brand}</div><h2>Saved places</h2>`+
    (saved.length?saved.map(i=>`<button class="saved-line" data-item="${i}"><img alt="" src="assets/${items[i][2]}.webp"><span>${items[i][0]}<small>${items[i][1]}</small></span>↗</button>`).join(''):'<p>Open a property and select Save to keep it here on this device.</p><button class="action" data-item="0">Browse the collection ↗</button>')+'</div>');
}
function inquiry(topic){
  const today=new Date();
  today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
  const min=today.toISOString().slice(0,10);
  display(`<form class="inner" id="request"><div class="eyebrow">${brand}</div><h2>${topic}</h2><p>Prepare a personal request.</p>
    <label>Your name<input required maxlength="80" name="guest" autocomplete="name" placeholder="Full name"></label>
    <div class="row"><label>Preferred date<input type="date" name="date" required min="${min}"></label>
    <label>${choice[0]}<select name="preference">${choice.slice(1).map(t=>'<option>'+t+'</option>').join('')}</select></label></div>
    <label>Notes<textarea name="notes" maxlength="1200" placeholder="What would you like to know?"></textarea></label>
    <button class="action">Prepare request ↗</button><p class="note">Concept site. You can copy or download your draft. Nothing is sent or booked.</p></form>`);
  $('#request').onsubmit=e=>{
    e.preventDefault();
    const data=new FormData(e.target);
    const draft=[brand+' — '+topic,data.get('guest'), 'Preferred date: '+data.get('date'),choice[0]+': '+data.get('preference'),data.get('notes')].join('\n');
    display('<div class="inner"><div class="eyebrow">Private draft</div><h2>Your request</h2><textarea aria-label="Your request" readonly></textarea><p class="note">Save this draft for your records. No request has been sent.</p><div class="row"><a class="action" download="request.txt">Download draft ↓</a><button id="copy" class="pill">Copy text</button></div></div>');
    $('.inner textarea').value=draft;
    $('.inner a').href='data:text/plain;charset=utf-8,'+encodeURIComponent(draft);
    $('#copy').onclick=async()=>{
      try{await navigator.clipboard.writeText(draft);$('#copy').textContent='Copied'}
      catch{$('.inner textarea').select();$('#copy').textContent='Select and copy'}
    };
  };
}
document.addEventListener('click', e=>{
  if(!e.target.closest('.menu'))toggleMenu(false);
  const el=e.target.closest('button,a');
  if(!el)return;
  if(el.hasAttribute('data-item'))detail(+el.dataset.item);
  if(el.dataset.inquire)inquiry(el.dataset.inquire);
  if(el.hasAttribute('data-saved'))shortlist();
});
function planner(i=0){
  display(`<form class="inner" id="trip"><div class="eyebrow">Miette villas</div><h2>Plan a stay</h2>
  <label>Villa<select name="villa">${items.map(([name],j)=>'<option value="'+j+'">'+name+'</option>').join('')}</select></label>
  <div class="row"><label>Arrival<input type="date" name="arrival" required></label><label>Departure<input type="date" name="departure" required></label></div>
  <label>Guests<select name="guests"></select></label><p aria-live="polite" id="estimate"></p>
  <div class="costs" aria-label="Compare villa subtotals" hidden></div><button class="action">Prepare stay request ↗</button><p class="note">Estimate only. Taxes and fees excluded. No reservation or payment.</p></form>`);
  const f=$('#trip'), {villa,arrival,departure,guests}=f.elements;
  villa.selectedIndex=i;
  const today=new Date();
  today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
  arrival.min=today.toISOString().slice(0,10);
  function update(){
    const j=villa.selectedIndex;
    const g=guests.value;
    guests.innerHTML=choice.slice(1,[7,5,9][j]).map(t=>'<option>'+t+'</option>').join('');
    guests.value=Math.min(+g||2,guests.length);
    departure.min=new Date(Date.parse(arrival.value||arrival.min)+86400000).toISOString().slice(0,10);
    const nights=(departure.valueAsNumber-arrival.valueAsNumber)/86400000;
    const rates=[620,480,850], rate=rates[j];
    const cost=$('.costs');
    cost.hidden=!(nights>0);
    cost.replaceChildren();
    if(nights>0){
      items.forEach(([title],index)=>{
        if(Number(guests.value)>[6,4,8][index])return;
        const b=document.createElement('button');
        b.type='button';
        b.setAttribute('aria-pressed',j===index);
        b.innerHTML='<span>'+title+'</span><span>$'+(rates[index]*nights).toLocaleString('en-US')+'</span>';
        b.onclick=()=>{villa.selectedIndex=index;update();cost.querySelector('[aria-pressed=true]').focus({preventScroll:true})};
        cost.append(b);
      });
    }
    $('#estimate').textContent=nights>0?nights+' × $'+rate+' = $'+(rate*nights).toLocaleString('en-US'):'$'+rate+' per night · Select your dates';
  }
  f.onchange=update;update();
  f.onsubmit=e=>{
    e.preventDefault();
    const estimate=$("#estimate").textContent;
    inquiry(items[villa.selectedIndex][0]);
    const fields=$('#request').elements;
    fields.date.value=arrival.value;
    fields.preference.value=guests.value;
    fields.notes.value='Departure '+departure.value+' · '+estimate;
  };
}
$('#plan').onclick=$('#compare').onclick=()=>planner();
panel.addEventListener('click',e=>{
  const btn=e.target.closest('[data-inquire]');
  if(btn){e.stopPropagation();planner(items.findIndex(item=>item[0]===btn.dataset.inquire))}
});

$$('[data-plan]').forEach(button=>button.onclick=()=>planner(+button.dataset.plan));
$$('#villas .tile').forEach((el,i)=>{
  const info=document.createElement('span');
  info.className='villa-info';
  info.textContent=items[i][3].split('. ')[0];
  el.append(info);
});
(() => {
  const diary=$('.diary'), slots=$$('.times button'), photos=$$('.postcard img');
  let active=0,frame=0;
  const entry=[
    ['One more','morning',0],
    ['Stay by','the pool',2],
    ['Into the','redwoods',1]
  ];
  function showScene(i){
    if(i===active)return;
    active=i;
    const [top,script,k]=entry[i];
    slots.forEach((el,j)=>el.setAttribute('aria-pressed',i===j));
    photos.forEach((el,j)=>el.classList.toggle('active',i===j));
    $('.journal small span').textContent=items[k][0];
    $('.journal h2').innerHTML=top+'<br><em>'+script+'</em>';
    $('.see-villa').dataset.item=k;
    $('.see-villa').textContent='Explore '+items[k][0]+' ↗';
    if(!motion.matches) $('.journal h2').animate([{opacity:0,translate:'0 16px'},{opacity:1,translate:'0 0'}],{duration:480,easing:'ease-out'});
  }
  const range=()=>diary.offsetHeight-$('.daybook').offsetHeight;
  function update(){
    frame=0;
    const distance=range();
    if(distance<10 || motion.matches)return;
    const progress=-diary.getBoundingClientRect().top/distance;
    showScene(progress<.4?0:progress<.74?1:2);
  }
  slots.forEach((b,i)=>b.onclick=()=>{
    if(!motion.matches && range()>10)window.scrollTo({top:scrollY+diary.getBoundingClientRect().top+[.2,.55,.92][i]*range(),behavior:'instant'});
    showScene(i);
  });
  const queue=()=>{if(!frame)frame=requestAnimationFrame(update)};
  addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);update();
})();
