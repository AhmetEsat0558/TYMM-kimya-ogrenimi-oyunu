const $=id=>document.getElementById(id);
const app=$('app');
const mem={};
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){if(v===undefined)return mem[k]??null;mem[k]=v}}
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const tr=s=>s.toLocaleUpperCase('tr');
const cap=s=>{const l=s.toLocaleLowerCase('tr');return l.charAt(0).toLocaleUpperCase('tr')+l.slice(1)};
let volume=parseFloat(store('ses')??1);if(isNaN(volume))volume=1;
const snd={};['correct','wrong','kazandin','kaybettin','yanlisharf','dogru'].forEach(n=>{try{snd[n]=new Audio('ses/'+(n==='correct'?'correct':n==='wrong'?'wrong':n)+'.mp3')}catch(e){}});
function play(n){const a=snd[n];if(!a||volume<=0)return;try{a.currentTime=0;a.volume=volume;a.play().catch(()=>{})}catch(e){}}
let timer=null;
/* ---------- tema ---------- */
function setTheme(t){const r=document.documentElement.style;r.setProperty('--bg1',t.c1);r.setProperty('--bg2',t.c2);r.setProperty('--accent',t.a);r.setProperty('--accent2',t.ac2||t.b);
 const f=$('floaters');f.innerHTML='';for(let i=0;i<14;i++){const s=document.createElement('span');s.className='fl';s.textContent=t.fl[i%t.fl.length];s.style.left=(Math.random()*96)+'%';s.style.fontSize=(22+Math.random()*32)+'px';s.style.animationDuration=(14+Math.random()*16)+'s';s.style.animationDelay=(-Math.random()*25)+'s';f.appendChild(s)}}
const DEFTH={c1:'#1b1464',c2:'#0f4c81',a:'#ffb347',b:'#7df9ff',ac2:'#ff7e5f',fl:['⚗️','🧪','⚛️','🔬']};
/* ---------- yönlendirme ---------- */
const MODES={esles:['🧩','Eşleştirme','Kavramları açıklamalarıyla eşleştir.'],asmaca:['🔤','Adam Kurtarmaca','Kelimeyi tahmin et, ipucunu kullan.'],soru:['📝','Soru Çözümü','Konu konu 5 soruluk testler.'],anlatim:['📖','Konu Anlatımı','Konunun kısa özeti ve şekiller.']};
let MODE=null;
window.addEventListener('hashchange',route);
const MB=()=>'#'+MODE;
function route(){
 clearInterval(timer);document.removeEventListener('keydown',hmKey);CURK=null;document.body.classList.remove('tam');
 const p=location.hash.replace('#','').split('-');
 MODE=MODES[p[0]]?p.shift():null;
 if(!MODE)return modeHome();
 const sn=p[0]&&p[0].startsWith('s')?p[0].slice(1):null;
 const S=DATA.find(x=>x.id===sn);
 if(!S)return home(DATA[0]);
 const ti=p[1]!==undefined?+p[1].slice(1):null,T=ti!==null?S.temalar[ti]:null;
 if(!T)return home(S);
 const ki=p[2]!==undefined?+p[2].slice(1):null;
 if(ki===null)return tema(S,ti,T);
 const found=findKonu(T,ki);if(!found)return tema(S,ti,T);
 CURK=[S,ti,ki];return({esles,asmaca,anlatim,soru})[MODE](S,ti,T,ki,found);
}
function findKonu(T,ki){let n=0;for(const b of T.bolumler)for(const k of b.konular){if(n===ki)return{b,k};n++}return null}
function crumb(items){return '<div class="crumb">'+items.map(i=>i[1]?'<a href="'+i[1]+'">'+i[0]+'</a>':'<span>'+i[0]+'</span>').join('')+'</div>'}
let CURK=null;
function gecis(){if(!CURK)return '';const[S,ti,ki]=CURK;
 return '<div class="gecis"><div class="sec">Bu konuda diğer etkinlikler</div><div class="btns" style="margin-top:6px">'+Object.keys(MODES).filter(m=>m!==MODE).map(m=>'<a class="btn ghost" href="#'+m+'-s'+S.id+'-t'+ti+'-k'+ki+'">'+MODES[m][0]+' '+MODES[m][1]+'</a>').join('')+'</div></div>'}
function render(h){app.innerHTML=h+gecis();window.scrollTo(0,0)}
function kurl(S,ti,ki){return MB()+'-s'+S.id+'-t'+ti+'-k'+ki}
/* ---------- ana ekran: etkinlik seç ---------- */
function modeHome(){
 setTheme(DEFTH);document.title='Maarif Modeli Kimya Oyunları';
 const cs=[['esles','#ffb347','#7df9ff','#1b1464','#0f6c8c'],['asmaca','#80ed99','#38b6ff','#0f2027','#2c7a6b'],['soru','#ffd166','#06d6a0','#2a1250','#9b2f6e'],['anlatim','#ffe066','#4cc9f0','#1c1c3a','#4a6fa5']];
 render('<div class="head"><span class="badge">Maarif Modeli • 9. ve 10. Sınıf Kimya</span><h1>Kimyayı Kolayca Öğren</h1><p class="sub">Ne yapmak istiyorsun? Önce etkinliği, sonra sınıfını, ünitenle konunu seç.</p></div>'
 +'<div class="grid two">'+cs.map(([m,a,b,c1,c2])=>'<a class="gcard big" href="#'+m+'-s9" style="--a:'+a+';--b:'+b+';--c1:'+c1+';--c2:'+c2+'"><span class="gi">'+MODES[m][0]+'</span><h2>'+MODES[m][1]+'</h2><p>'+MODES[m][2]+'</p><span class="go">Seç ▶</span></a>').join('')+'</div>');
}
/* ---------- sınıf + ünite ---------- */
function home(S){
 setTheme(DEFTH);document.title=MODES[MODE][1];
 render(crumb([['🏠 Ana Sayfa','#'],[MODES[MODE][0]+' '+MODES[MODE][1]]])
 +'<div class="head"><span class="badge">'+MODES[MODE][1]+'</span><h1>Sınıf ve Ünite Seç</h1>'
 +'<div class="tabs">'+DATA.map(s=>'<a class="tab '+(s.id===S.id?'on':'')+'" href="'+MB()+'-s'+s.id+'">'+s.ad+'</a>').join('')+'</div></div>'
 +'<div class="grid">'+S.temalar.map((t,i)=>{const n=t.bolumler.reduce((a,b)=>a+b.konular.length,0);return '<a class="gcard big" href="'+MB()+'-s'+S.id+'-t'+i+'" style="--a:'+t.tema.a+';--b:'+t.tema.b+';--c1:'+t.tema.c1+';--c2:'+t.tema.c2+'"><span class="nm">'+(i+1)+'. Ünite • '+n+' konu</span><span class="gi">'+t.tema.ikon+'</span><h2>'+t.ad+'</h2><p>'+t.acik+'</p><span class="go">Başla ▶</span></a>'}).join('')+'</div>');
}
/* ---------- konu listesi ---------- */
function tema(S,ti,T){
 setTheme(T.tema);document.title=T.ad;let n=0;
 render(crumb([['🏠 Ana Sayfa','#'],[MODES[MODE][1],MB()+'-s'+S.id],[S.ad+' • '+T.ad]])
 +'<div class="head"><span class="badge">'+MODES[MODE][1]+' • '+S.ad+' • '+(ti+1)+'. Ünite</span><h1>'+T.ad+'</h1><p class="sub">Bir konu seç, '+MODES[MODE][1].toLocaleLowerCase('tr')+' hemen başlasın.</p></div>'
 +T.bolumler.map(b=>'<div class="sec">'+b.no+' '+esc(b.ad)+'</div><div class="grid two">'+b.konular.map(k=>{const i=n++;return '<a class="konu" href="'+kurl(S,ti,i)+'"><i>'+(i+1)+'</i><span>'+esc(k.ad)+'</span><b>▶</b></a>'}).join('')+'</div>').join(''));
}
function topBar(S,ti,T,ki,f,title,right){
 return crumb([['🏠 Ana Sayfa','#'],[T.ad,MB()+'-s'+S.id+'-t'+ti],[esc(f.k.ad)]])
 +'<div class="top"><a class="icon-btn" href="'+MB()+'-s'+S.id+'-t'+ti+'" aria-label="Geri">←</a><div class="ttl">'+title+'</div>'+(right||'<span style="width:42px"></span>')+'</div>';
}
/* ---------- eşleştirme ---------- */
const PAIRS=6,PENALTY=10;
function esles(S,ti,T,ki,f){
 setTheme(T.tema);document.title=f.k.ad+' • Eşleştirme';
 const rk='rekor_'+S.id+'_'+ti+'_'+ki;
 const cards=f.k.kel.map(([w,m])=>({word:cap(w),meaning:m}));
 let round,selected=[],matched=0,ticks=0,locked=false;
 const fmt=()=>(ticks/10).toFixed(1);
 function start(){
  round=shuffle(cards.slice()).slice(0,PAIRS);
  const deck=[];round.forEach(c=>{deck.push({t:'word',v:c.word});deck.push({t:'meaning',v:c.meaning})});shuffle(deck);
  render(topBar(S,ti,T,ki,f,'Eşleştirme • '+esc(f.k.ad),'<div class="timer" id="timer">0.0 sn</div>')
   +'<div class="progress">'+Array.from({length:PAIRS},()=>'<div class="pip"></div>').join('')+'</div><p class="hint">Bir kavram kartı ile ona uyan açıklama kartını eşleştir. Yanlış eşleşme +1 sn ceza!</p><div id="board"></div><div class="penalty" id="penalty">+1 sn</div>');
  const board=$('board');
  deck.forEach((d,i)=>{const b=document.createElement('button');b.className='card '+d.t;b.textContent=d.v;b.dataset.t=d.t;b.dataset.v=d.v;b.style.animationDelay=(i*45)+'ms';b.onclick=()=>pick(b);board.appendChild(b)});
  selected=[];matched=0;ticks=0;locked=false;clearInterval(timer);
  timer=setInterval(()=>{ticks++;const t=$('timer');if(t)t.textContent=fmt()+' sn'},100);
 }
 function pick(b){
  if(locked||b.classList.contains('matched')||b.classList.contains('right'))return;
  if(selected.includes(b)){b.classList.remove('selected');selected=selected.filter(x=>x!==b);return}
  if(selected.length===2)return;b.classList.add('selected');selected.push(b);if(selected.length===2)check();
 }
 function check(){
  const[a,b]=selected;
  if(a.dataset.t===b.dataset.t){a.classList.remove('selected');selected=[b];return}
  const w=a.dataset.t==='word'?a:b,m=a.dataset.t==='meaning'?a:b;
  const ok=cards.some(c=>c.word===w.dataset.v&&c.meaning===m.dataset.v);locked=true;
  if(ok){play('correct');[a,b].forEach(x=>{x.classList.remove('selected');x.classList.add('right')});
   setTimeout(()=>{[a,b].forEach(x=>{x.classList.remove('right');x.classList.add('matched')})},600);
   matched++;document.querySelectorAll('.pip')[matched-1].classList.add('on');selected=[];locked=false;
   if(matched===PAIRS){clearInterval(timer);setTimeout(win,750)}}
  else{play('wrong');ticks+=PENALTY;$('timer').textContent=fmt()+' sn';[a,b].forEach(x=>x.classList.add('wrong'));
   const p=$('penalty');p.classList.remove('show');void p.offsetWidth;p.classList.add('show');
   setTimeout(()=>{[a,b].forEach(x=>x.classList.remove('wrong','selected'));selected=[];locked=false},500)}
 }
 function win(){
  const t=ticks/10,prev=store(rk);let msg='';
  if(prev===null||prev===undefined||t<parseFloat(prev)){store(rk,String(t));msg=prev?'🏆 Yeni rekor!':'🏆 İlk rekorun kaydedildi!'}else msg='Rekor: '+parseFloat(prev).toFixed(1)+' sn — kırmaya ne dersin?';
  const n=t<=45?3:(t<=80?2:1);
  render(crumb([['🏠 Ana Sayfa','#'],[T.ad,MB()+'-s'+S.id+'-t'+ti],[esc(f.k.ad)]])+'<div class="panel center"><div style="font-size:2.4rem">🎉</div><h2 style="margin:4px 0">Tebrikler, hepsini eşleştirdin!</h2><div class="stars">'+[1,2,3].map(i=>'<i class="'+(i<=n?'':'dim')+'">⭐</i>').join('')+'</div><div class="bigtime">'+t.toFixed(1)+' sn</div><div class="recmsg">'+msg+'</div><div class="learned">'+round.map(c=>'<div class="pair"><b>'+esc(c.word)+'</b> → '+esc(c.meaning)+'</div>').join('')+'</div><div class="btns"><button class="btn" id="again">🔄 Tekrar Oyna</button><a class="btn ghost" href="'+MB()+'-s'+S.id+'-t'+ti+'">📚 Konu Listesi</a></div></div><canvas id="confetti"></canvas>');
  $('again').onclick=start;confetti(T.tema);play('kazandin');
 }
 start();
}
/* ---------- adam asmaca (eski oyun, olduğu gibi) ---------- */
let hmKey=()=>{};
function asmacaRota(S,ti,ki){let n=0;const T=S.temalar[ti];for(let bi=0;bi<T.bolumler.length;bi++)for(let oi=0;oi<T.bolumler[bi].konular.length;oi++){if(n===ki)return (S.id==='10'?'s10-':'')+'t'+(ti+1)+'-b'+(bi+1)+'-o'+(oi+1);n++}return ''}
function asmaca(S,ti,T,ki,f){
 setTheme(T.tema);document.title=f.k.ad+' • Adam Kurtarmaca';
 render(topBar(S,ti,T,ki,f,'Adam Kurtarmaca • '+esc(f.k.ad),'<button class="icon-btn" id="fsb" title="Tam ekran" aria-label="Tam ekran">⛶</button>')+'<iframe class="gf" id="gf" title="Adam Kurtarmaca" allow="fullscreen" src="asmaca/index.html#'+asmacaRota(S,ti,ki)+'"></iframe><button class="fsx" id="fsx" aria-label="Tam ekrandan çık">✕ Küçült</button>');
 const fr=$('gf');fr.onload=()=>{try{fr.contentWindow.focus()}catch(e){}};
 const kapat=()=>{document.body.classList.remove('tam');try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){};setTimeout(()=>{try{fr.contentWindow.focus()}catch(e){}},50)};
 const ac=()=>{document.body.classList.add('tam');try{const r=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();if(r&&r.catch)r.catch(()=>{})}catch(e){};setTimeout(()=>{try{fr.contentWindow.focus()}catch(e){}},50)};
 $('fsb').onclick=()=>document.body.classList.contains('tam')?kapat():ac();
 $('fsx').onclick=kapat;
 document.onfullscreenchange=()=>{if(!document.fullscreenElement)document.body.classList.remove('tam')};
}
window.addEventListener('message',e=>{if(e.data==='asmaca-geri'&&MODE==='asmaca'){const p=location.hash.split('-');location.hash=p.slice(0,3).join('-')}});
/* ---------- konu anlatımı ---------- */
function anlatim(S,ti,T,ki,f){
 setTheme(T.tema);document.title=f.k.ad+' • Konu Anlatımı';const a=f.k.anl;
 render(topBar(S,ti,T,ki,f,'Konu Anlatımı')
  +'<div class="panel anl" style="margin-top:14px"><span class="badge">'+f.b.no+' '+esc(f.b.ad)+'</span><h3 style="margin-top:10px">'+esc(f.k.ad)+'</h3><p class="oz">'+a.oz+'</p>'
  +(f.k.fig?'<figure class="fig">'+f.k.fig.svg+'<figcaption>'+f.k.fig.cap+'</figcaption></figure>':'')
  +'<ul>'+a.mad.map(m=>'<li>'+m+'</li>').join('')+'</ul>'
  +(a.orn?'<div class="ornek"><b>Örnek:</b> '+a.orn+'</div>':'')
  +'<div class="chips">'+a.ter.map(t=>'<span class="chip">'+esc(t)+'</span>').join('')+'</div>'
  +'<div class="src">Konu özeti, ders kitabının konu çerçevesine göre kısaltılarak hazırlanmıştır; ayrıntılar için ders kitabına bakınız.</div></div>'
  
 );
}
/* ---------- sorular ---------- */
function soru(S,ti,T,ki,f){
 setTheme(T.tema);document.title=f.k.ad+' • Sorular';const Q=f.k.sor;let i=0,puan=0,yanlis=[];
 function show(){
  const q=Q[i];
  render(topBar(S,ti,T,ki,f,'Sorular • '+esc(f.k.ad),'<div class="timer" style="min-width:70px">'+(i+1)+' / '+Q.length+'</div>')
   +'<div class="progress">'+Q.map((_,j)=>'<div class="pip '+(j<i?'on':'')+'"></div>').join('')+'</div>'
   +'<div class="panel"><div class="qno">SORU '+(i+1)+'</div><div class="qtext">'+esc(q.s)+'</div><div class="opts">'+q.sec.map((o,j)=>'<button class="opt" data-j="'+j+'"><i>'+'ABCD'[j]+'</i><span>'+esc(o)+'</span></button>').join('')+'</div></div>');
  document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
   const j=+b.dataset.j,ok=j===q.d;document.querySelectorAll('.opt').forEach(x=>x.disabled=true);
   b.classList.add(ok?'good':'bad');if(!ok)document.querySelectorAll('.opt')[q.d].classList.add('good');
   play(ok?'correct':'wrong');if(ok)puan++;else yanlis.push(i);
   setTimeout(()=>{i++;i<Q.length?show():bitir()},1100)});
 }
 function bitir(){
  const n=puan>=5?3:(puan>=4?2:(puan>=3?1:0));
  render(crumb([['🏠 Ana Sayfa','#'],[T.ad,MB()+'-s'+S.id+'-t'+ti],[esc(f.k.ad)]])+'<div class="panel center"><div style="font-size:2.4rem">'+(puan>=4?'🎉':'💪')+'</div><h2 style="margin:4px 0">'+puan+' / '+Q.length+' doğru</h2><div class="stars">'+[1,2,3].map(x=>'<i class="'+(x<=n?'':'dim')+'">⭐</i>').join('')+'</div>'
   +(yanlis.length?'<div class="learned"><div class="pair"><b>Tekrar bak:</b></div>'+yanlis.map(x=>'<div class="pair">'+esc(Q[x].s)+'<br><b>Doğru cevap: '+esc(Q[x].sec[Q[x].d])+'</b></div>').join('')+'</div>':'')
   +'<div class="btns"><button class="btn" id="again">🔄 Tekrar Çöz</button><a class="btn ghost" href="#anlatim-s'+S.id+'-t'+ti+'-k'+ki+'">📖 Konu Anlatımı</a></div></div><canvas id="confetti"></canvas>');
  $('again').onclick=()=>{i=0;puan=0;yanlis=[];show()};if(puan>=4){confetti(T.tema);play('kazandin')}
 }
 show();
}
/* ---------- konfeti ---------- */
function confetti(th){
 const c=$('confetti');if(!c)return;const x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
 const cols=[th.a,th.ac2||th.b,'#4cc9f0','#ffffff','#80ed99','#f72585'];
 const ps=Array.from({length:150},()=>({x:Math.random()*c.width,y:-20-Math.random()*c.height*.6,r:4+Math.random()*6,vx:-2+Math.random()*4,vy:2+Math.random()*4,rot:Math.random()*6,vr:-.2+Math.random()*.4,col:cols[Math.floor(Math.random()*cols.length)]}));
 let n=0;(function loop(){x.clearRect(0,0,c.width,c.height);ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.rot);x.fillStyle=p.col;x.fillRect(-p.r,-p.r/2,p.r*2,p.r);x.restore()});if(++n<260&&$('confetti'))requestAnimationFrame(loop);else x.clearRect(0,0,c.width,c.height)})();
}
route();
