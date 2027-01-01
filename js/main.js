const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s);
// Saved settings (storage can be blocked, so use try)
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
// Language, text size and contrast switches
[['lang','is-bm'],['size','big'],['contrast','contrast']].forEach(([id,c])=>{
  const el=document.documentElement;
  if(get(c)==='1')el.classList.add(c);
  $('#'+id).onclick=()=>put(c,el.classList.toggle(c)?'1':'0');
});
const bm=()=>document.documentElement.classList.contains('is-bm');
// Site search: page name and keywords
const pages={index:'home utama video',about:'about history tentang sejarah 1946',services:'services unifi tm one global perkhidmatan',map:'map coverage peta',plan:'plan quiz pelan internet',sustainability:'sustainability kelestarian scholarship',news:'news careers jobs berita kerjaya',team:'team members pasukan',contact:'contact guestbook faq hubungi',sitemap:'site map peta laman'};
$('#search').oninput=e=>{
  const q=e.target.value.toLowerCase().trim();
  $('#results').innerHTML=q?Object.entries(pages).filter(([p,k])=>k.includes(q)).map(([p])=>`<a href="${p}.html">${p}</a>`).join('')||'<a>No results / Tiada</a>':'';
};
// Map points
all('.spot').forEach(s=>{
  const show=()=>all('.info').forEach((d,i)=>d.hidden=i!=s.dataset.i);
  s.onclick=show; s.onkeydown=e=>{if(e.key==='Enter')show()};
});
// Quiz
all('[data-go]').forEach(b=>b.onclick=()=>all('.q').forEach(q=>q.hidden=q.id!==b.dataset.go));
// Tabs
all('.tab').forEach(b=>b.onclick=()=>all('.pane').forEach((p,i)=>p.hidden=i!=b.dataset.t));
// Guestbook (saved on this browser only)
const form=$('#guest');
if(form){
  let list=[];try{list=JSON.parse(get('posts'))||[]}catch(e){}
  const draw=()=>{$('#posts').textContent='';list.forEach(t=>{const li=document.createElement('li');li.textContent=t;$('#posts').append(li)})};
  form.onsubmit=e=>{e.preventDefault();list.unshift(form.n.value+': '+form.m.value);put('posts',JSON.stringify(list));form.reset();draw();alert(bm()?'Mesej disimpan':'Message saved')};
  draw();
}
// Chat assistant with preset answers
document.body.insertAdjacentHTML('beforeend','<div id="chat"><div id="box" hidden><div id="log"></div><div id="asks"></div></div><button class="btn" id="open">Chat / Sembang</button></div>');
const qa=[
 ['Internet plans','Pelan internet','Try the Find your plan page.','Cuba halaman Cari pelan.'],
 ['Contact TM','Hubungi TM','Call +603-2240 9494 (head office).','Hubungi +603-2240 9494 (ibu pejabat).'],
 ['Jobs','Kerjaya','See News & careers.','Lihat Berita & kerjaya.']];
function asks(){$('#asks').textContent='';qa.forEach(x=>{const b=document.createElement('button');b.className='btn';b.textContent=x[bm()?1:0];
 b.onclick=()=>{const p=document.createElement('p');p.textContent=x[bm()?3:2];$('#log').append(p);p.scrollIntoView({block:'nearest'});beep()};$('#asks').append(b)})}
// Short sound when the assistant replies
function beep(){const a=new AudioContext(),o=a.createOscillator(),g=a.createGain();g.gain.value=.05;o.frequency.value=660;o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+.12)}
$('#open').onclick=()=>{$('#box').hidden=!$('#box').hidden;asks()};