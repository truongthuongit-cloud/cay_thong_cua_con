/* Cây thông của con — code chung cho mọi bé.
   Mỗi trang của bé khai báo window.KID trước khi nạp file này:
   {kid:'trai'|'gai', ns:'tiền tố localStorage', credit:'dòng ghi nguồn', sentences:[{en,vn,pic,g}×8]} */
(()=>{
const K=window.KID;
const S=K.sentences,NS=K.ns;
document.documentElement.dataset.kid=K.kid;

/* ---------- khung trang ---------- */
document.body.insertAdjacentHTML('afterbegin',`
<section class="band">
  <div class="top">
    <div>
      <div class="head">
        <h1>Cây thông của con 🎄</h1>
        <p>Con nói được câu nào thì cây được treo thêm một quả châu. Đủ 8 câu là ngôi sao trên đỉnh sẽ sáng!</p>
        <div class="count" id="count" hidden></div>
      </div>
      <div class="treewrap" id="treewrap">
        <svg id="tree" viewBox="0 -20 400 440" role="img" aria-label="Cây thông với 8 quả châu"></svg>
      </div>
      <div class="prog"><span id="pcount">0/8</span><div class="bar"><i id="pbar"></i></div><span id="pmsg">⭐</span></div>
      <div class="days" id="days"></div>
    </div>
    <div id="stage"></div>
  </div>
</section>

<section class="band">
  <div class="row">
    <h2>8 câu của bé</h2>
    <button class="b-show" id="showBtn">🎬 Diễn thử cả bài</button>
    <button class="b-ghost" id="resetBtn">↺ Tập lại từ đầu</button>
    <button class="b-ghost" id="certBtn" hidden>🏅 Xem bằng khen</button>
  </div>
  <div class="list" id="list"></div>
</section>

<section class="band set">
  <div class="grid">
    <div class="box">
      <h3>Tên của con</h3>
      <label class="l" for="name">Dùng cho câu “My name is…”</label>
      <input type="text" id="name" placeholder="Ví dụ: Bin" autocomplete="off">
    </div>
    <div class="box">
      <h3>Ngày diễn</h3>
      <label class="l" for="showDate">Trang sẽ đếm ngược tới ngày này</label>
      <input type="date" id="showDate">
      <p>Mỗi ngày con nói được đủ 8 câu (bấm ⭐ cho từng câu, kể cả câu đã treo châu) là hái một ngôi sao chăm chỉ. Cây thông vẫn giữ nguyên các quả châu.</p>
    </div>
    <div class="box">
      <h3>Ảnh của con</h3>
      <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap">
        <img id="phPrev" alt="Ảnh của con" style="width:72px;height:72px;border-radius:50%;object-fit:cover;border:3px solid var(--gold);display:none">
        <label class="b-show" style="display:inline-flex;align-items:center;border-radius:16px;min-height:48px;padding:10px 18px;font-weight:800;cursor:pointer">📷 Chọn ảnh<input type="file" id="phIn" accept="image/*" hidden></label>
        <button class="b-ghost" id="phDel" hidden>Xóa ảnh</button>
      </div>
      <p>Ảnh mặt con sẽ nằm trên đỉnh cây thông, đội mũ Noel và hiện lên chúc mừng mỗi khi con nói được. Khi xong cả 8 câu, con nhận một bằng khen có ảnh. Ảnh chỉ lưu trên máy này, không gửi lên mạng.</p>
    </div>
    <div class="box">
      <h3>Giọng đọc mẫu</h3>
      <div class="speed" id="voices" hidden></div>
      <p id="voiceNote">Trang dùng giọng tiếng Anh có sẵn trong máy.</p>
      <label class="sw" style="margin-top:8px"><input type="checkbox" id="sfx" checked> Nhạc và đèn khi con nói được</label>
    </div>
    <div class="box">
      <h3>Tốc độ đọc</h3>
      <div class="speed" id="speed"></div>
      <p>Nút “Chậm” trên thẻ đọc từng từ một, nghỉ giữa các từ, để con nghe rõ và nói theo.</p>
    </div>
    <div class="box">
      <h3>Dùng không cần mạng</h3>
      <button class="b-show" id="installBtn" hidden>📲 Thêm vào màn hình chính</button>
      <p id="offNote">Mở trang qua link https một lần là máy lưu lại, lần sau mở không cần mạng.</p>
      <p>iPhone: mở bằng Safari, bấm nút Chia sẻ rồi chọn “Thêm vào MH chính”. Android: bấm nút ở trên, hoặc menu ⋮ rồi chọn “Thêm vào màn hình chính”.</p>
    </div>
    <div class="box">
      <h3>Máy tự nghe con nói</h3>
      <label class="sw"><input type="checkbox" id="asr"> Bật nhận diện giọng nói</label>
      <p id="asrNote">Mặc định tắt: ba mẹ nghe con nói rồi bấm “Con nói được”. Khi bật, máy nghe con nói và tự treo quả châu nếu nghe đúng khoảng 60% số từ. Máy nghe giọng trẻ nhỏ chưa chuẩn, nên ba mẹ vẫn có thể bấm chấm tay.</p>
    </div>
  </div>
  <p class="foot">Tiến độ được lưu trên trình duyệt này. ${K.credit}</p>
</section>

<div class="burst" id="burst">⭐</div>
<div class="garland" id="garland" aria-hidden="true"></div>
<div class="modal" id="modal" role="dialog" aria-modal="true" aria-label="Bằng khen"><div class="cert" id="cert"></div></div>`);

/* ---------- trạng thái ---------- */
const ORN=[[200,118,'#d7263d'],[160,170,'#f6b93b'],[244,182,'#3aa0ff'],[130,240,'#f6b93b'],[214,232,'#d7263d'],[275,262,'#c45cff'],[112,312,'#d7263d'],[236,318,'#f6b93b']];
const $=id=>document.getElementById(id);
/* mỗi bé một tiền tố: các trang cùng tên miền nên phải tách bộ nhớ */
const store={get(k,d){try{const v=localStorage.getItem(NS+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(NS+k,JSON.stringify(v))}catch(e){}}};
const HATG='<path d="M10 92 Q40 10 120 6 Q150 40 158 92 Z" fill="#d7263d"/><path d="M60 40 Q90 18 120 6 Q128 30 132 60 Z" fill="#fff" opacity=".12"/><rect x="0" y="84" width="168" height="30" rx="15" fill="#fff"/><circle cx="124" cy="8" r="17" fill="#fff"/>';
const HAT='<svg viewBox="-4 -12 176 130" aria-hidden="true">'+HATG+'</svg>';
let photo=store.get('photo',null);
const kid=()=>nameVal()||'con';
const faceHTML=()=>`<div class="face"><img src="${photo}" alt="">${HAT}</div>`;
let done=store.get('done',[0,0,0,0,0,0,0,0]),cur=store.get('cur',0),rate=store.get('rate',0.9),asrOn=false;
let tts=null,dict=null,listening=false,heardTxt='',stopTimer=null,gen=0;
let days=store.get('days',[]);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nameVal=()=>$('name').value.trim();
const full=i=>i===1?(nameVal()?'My name is '+nameVal():'My name is …'):S[i].en;
const spoken=i=>i===1?(nameVal()?'My name is '+nameVal():'My name is'):S[i].en;
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};

/* ---------- cây thông ---------- */
function drawTree(){
  const n=done.filter(Boolean).length;
  let h='<defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stop-color="#2fa36b"/><stop offset=".55" stop-color="#1f8a57"/><stop offset="1" stop-color="#156b42"/></linearGradient><radialGradient id="og" cx=".35" cy=".3"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>';
  h+='<ellipse cx="200" cy="398" rx="150" ry="16" fill="#000" opacity=".18"/><rect x="180" y="340" width="40" height="52" rx="6" fill="#7a4a26"/><rect x="180" y="340" width="14" height="52" fill="#93603a"/>';
  [[200,60,110,200],[200,120,150,290],[200,190,180,365]].forEach(([x,y,w,b])=>{h+=`<path d="M${x} ${y} L${x+w} ${b} Q${x} ${b+22} ${x-w} ${b} Z" fill="url(#tg)"/><path d="M${x} ${y} L${x-w} ${b} Q${x-w/2} ${b+12} ${x-w*0.3} ${b+14} Z" fill="#fff" opacity=".07"/>`});
  h+='<path d="M95 205 Q200 245 300 200" fill="none" stroke="#f6e7b0" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/><path d="M60 290 Q200 335 335 285" fill="none" stroke="#f6e7b0" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>';
  for(let i=0;i<10;i++){const x=110+i*19,y=209+Math.sin(i)*10+i*1.5;h+=`<circle class="bulb" cx="${x}" cy="${y}" r="4" fill="${['#ffe08a','#ff8fa0','#9fd7ff'][i%3]}" style="animation-delay:${i*.12}s"/>`}
  ORN.forEach(([x,y,c],i)=>{h+=`<g class="orn${done[i]?'':' off'}"><line x1="${x}" y1="${y-24}" x2="${x}" y2="${y-14}" stroke="#ddd" stroke-width="2"/><circle cx="${x}" cy="${y}" r="16" fill="${c}"/><circle cx="${x}" cy="${y}" r="16" fill="url(#og)"/><rect x="${x-5}" y="${y-19}" width="10" height="6" rx="2" fill="#c9a227"/><text x="${x}" y="${y+6}" text-anchor="middle" font-family="Fredoka" font-size="15" font-weight="700" fill="${c==='#f6b93b'?'#3b2600':'#fff'}">${i+1}</text></g>`});
  if(photo){
    h+='<path class="star" d="M200 2 L216 38 L255 41 L225 66 L235 104 L200 84 L165 104 L175 66 L145 41 L184 38 Z" fill="#8a9a8f" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>';
    h+=`<clipPath id="pc"><circle cx="200" cy="58" r="27"/></clipPath><g class="tphoto"><circle cx="200" cy="58" r="31" fill="#f6b93b"/><image href="${photo}" x="173" y="31" width="54" height="54" clip-path="url(#pc)" preserveAspectRatio="xMidYMid slice"/><g transform="translate(166 4) rotate(-16) scale(.42)">${HATG}</g></g>`;
  }else h+='<path class="star" d="M200 22 L211 47 L238 49 L217 66 L224 92 L200 78 L176 92 L183 66 L162 49 L189 47 Z" fill="#8a9a8f" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>';
  $('tree').innerHTML=h;
  $('treewrap').classList.toggle('lit',n===8);$('certBtn').hidden=n<8;
  $('pcount').textContent=n+'/8';$('pbar').style.width=(n/8*100)+'%';
  $('pmsg').textContent=n===8?'🌟 Giỏi quá!':n>=4?'💪':'⭐';
}

/* ---------- đếm ngược + sao chăm chỉ ---------- */
function drawCount(){
  const v=store.get('show',''),el=$('count');
  if(!v){el.hidden=true;return}
  const [y,m,d]=v.split('-').map(Number),t=new Date();
  const n=Math.round((Date.UTC(y,m-1,d)-Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()))/864e5);
  if(!(n>=0)){el.hidden=true;return}
  el.hidden=false;
  el.textContent=n===0?'🎭 Hôm nay là ngày diễn! Cố lên '+kid()+' ơi!':n===1?'🎭 Ngày mai diễn rồi!':'🎭 Còn '+n+' ngày nữa là diễn!';
}
/* sao chăm chỉ: trong một ngày con nói được (bấm ⭐) đủ cả 8 câu thì được một sao, cây thông không bị xóa */
let todayDone=store.get('tdone',{d:'',s:[]});
function todayCount(){return todayDone.d===today()?todayDone.s.length:0}
function markToday(i){
  const t=today();
  if(todayDone.d!==t)todayDone={d:t,s:[]};
  if(!todayDone.s.includes(i))todayDone.s.push(i);
  store.set('tdone',todayDone);
  if(todayDone.s.length===8&&!days.includes(t)){days.push(t);store.set('days',days);return true}
  return false;
}
function drawDays(){
  const n=days.length,el=$('days'),t=todayCount(),got=days.includes(today());
  const tail=got?' · hôm nay xong rồi ✓':` · hôm nay ${t}/8 câu`;
  if(!n){el.innerHTML='Mỗi ngày con nói được đủ 8 câu là hái một <b>ngôi sao chăm chỉ</b>'+(t?` (hôm nay ${t}/8)`:'')+'.';return}
  el.innerHTML=`<b>Sao chăm chỉ:</b> <span class="dstars">${'⭐'.repeat(Math.min(n,14))}${n>14?' +'+(n-14):''}</span> ${n} ngày${tail}`;
}
function newDayCheck(){drawCount();drawDays()}

/* ---------- thẻ câu ---------- */
function drawStage(){
  const s=S[cur],words=full(cur).split(' ');
  const recNow=recState&&recState.i===cur;
  $('stage').innerHTML=`<div class="card">
   ${done[cur]?'<span class="done-tag">✓ Đã treo châu</span>':''}
   <span class="num">${cur+1}</span><span class="pic" aria-hidden="true">${s.pic}</span>
   <div class="say" id="say">${words.map((w,i)=>`<span class="w" data-i="${i}">${esc(w)}</span>`).join(' ')}</div>
   <p class="vn">${esc(s.vn)}</p>
   <div class="gest">🤲 <b>Cử chỉ:</b> ${esc(s.g)}</div>
   <div class="acts">
     <button class="b-play" id="play">🔊 Nghe</button>
     <button class="b-slow" id="slow">🐢 Chậm</button>
     ${recOK?`<button class="b-rec${recNow?' rec':''}" id="rec">${recNow?'⏹ Dừng thu':'🎙️ Thu giọng con'}</button>`:''}
     ${recOK&&recs[cur]&&!recNow?'<button class="b-mine" id="mine">▶️ Nghe con</button><button class="b-mine" id="cmp">🔁 Mẫu rồi tới con</button>':''}
     ${asrOn&&dict?`<button class="b-mic${listening?' rec':''}" id="mic">${listening?'🎙️ Đang nghe… bấm để dừng':'🎤 Con nói đi!'}</button>`:''}
     <button class="b-ok" id="ok">⭐ Con nói được!</button>
   </div>
   <div class="heard" id="heard">${heardTxt?'Máy nghe được: <b>'+esc(heardTxt)+'</b>':''}</div>
   <div class="nav"><button id="prev" ${cur===0?'disabled':''}>← Câu trước</button><button id="next">${cur===7?'Về câu 1':'Câu sau →'}</button></div>
  </div>`;
  $('play').onclick=()=>speakLine(cur,rate);
  $('slow').onclick=()=>speakSlow(cur);
  $('ok').onclick=()=>award(cur);
  $('prev').onclick=()=>go(cur-1);
  $('next').onclick=()=>go(cur===7?0:cur+1);
  if($('mic'))$('mic').onclick=toggleMic;
  if($('rec'))$('rec').onclick=()=>recState?stopRec():startRec();
  if($('mine'))$('mine').onclick=()=>playMine(cur);
  if($('cmp'))$('cmp').onclick=async()=>{const i=cur,id=await speakLine(i,rate);if(id===spkId&&cur===i)playMine(i)};
}
function drawList(){
  $('list').innerHTML=S.map((s,i)=>`<button class="chip${i===cur?' cur':''}${done[i]?' ok':''}" data-i="${i}"><span class="n">${done[i]?'★':i+1}</span><span>${esc(full(i))}</span></button>`).join('');
  $('list').querySelectorAll('.chip').forEach(b=>b.onclick=()=>{go(+b.dataset.i);$('stage').scrollIntoView({behavior:'smooth',block:'nearest'})});
}
function go(i){if(i<0||i>7)return;stopRec();stopMic();cur=i;heardTxt='';store.set('cur',cur);drawStage();drawList()}
function award(i){
  const first=!done[i];
  if(first){done[i]=1;store.set('done',done)}
  const newStar=markToday(i);
  const all=done.every(Boolean);
  const b=$('burst');
  const PR=['Giỏi quá','Tuyệt vời','Siêu quá','Hay lắm','Xuất sắc'];
  if(photo){b.innerHTML=`<div class="hero">${faceHTML()}<b>${esc(all?'Ngôi sao lớp C!':PR[i%PR.length]+', '+kid()+'!')}</b></div>`;b.classList.add('photo')}
  else{b.textContent=all?'🌟🎄🌟':'⭐';b.classList.remove('photo')}
  b.classList.remove('go');void b.offsetWidth;b.classList.add('go');
  drawTree();drawList();drawStage();drawDays();
  const g=gen;
  if(newStar&&!(all&&first)){
    /* cây đã đầy từ hôm trước, hôm nay con nói lại đủ 8 câu: chúc mừng và mở bằng khen */
    if(sfxOn){party(4000);snow(40);chime()}
    setTimeout(()=>{if(g===gen)openCert()},1600);
    return;
  }
  if(all&&first){
    const fin=()=>{if(g!==gen)return;speak('Yay! Merry Christmas'+(nameVal()?', '+nameVal():'')+'! You did it!',rate).then(()=>{if(g===gen)openCert()})};
    if(sfxOn){party(9000);snow(60);jingle().then(fin)}
    else fin();
  }else{
    if(sfxOn){party(1800);chime();snow(12)}
    /* chuyển tới câu kế tiếp chưa treo châu; cây đầy rồi thì tới câu hôm nay con chưa nói */
    const todo=all?(j=>!(todayDone.d===today()&&todayDone.s.includes(j))):(j=>!done[j]);
    setTimeout(()=>{
      if(g!==gen||cur!==i)return;
      for(let k=1;k<8;k++){const j=(i+k)%8;if(todo(j)){go(j);return}}
    },1600);
  }
}

/* ---------- nhạc + đèn ---------- */
let ac=null,bus=null,sfxOn=store.get('sfx',true),partyT=null;
function audio(){try{if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac}catch(e){return null}}
function out(a){if(!bus){bus=a.createGain();bus.connect(a.destination)}return bus}
function hush(){if(bus){try{bus.disconnect()}catch(e){}bus=null}}
document.addEventListener('pointerdown',audio,{once:true});
/* iPhone/iPad chỉ cho giọng máy nói nếu lần nói đầu tiên bắt đầu ngay khi người dùng chạm.
   Tên của con được đọc sau khi file giọng mẫu phát xong (không còn trong lúc chạm), nên "mở khoá" giọng máy
   bằng một câu im lặng ở lần chạm đầu tiên. */
let ttsPrimed=false,priming=false;
function primeTTS(){
  if(ttsPrimed||priming)return;
  try{
    const u=new SpeechSynthesisUtterance(' ');u.volume=0;u.lang='en-US';
    u.onend=()=>{priming=false;ttsPrimed=true};u.onerror=()=>{priming=false};   /* chưa nói được thì lần chạm sau thử lại */
    priming=true;speechSynthesis.speak(u);
    setTimeout(()=>{priming=false},1500);                      /* có máy không báo xong câu rỗng */
  }catch(e){priming=false}
}
/* dừng giọng máy, nhưng không huỷ câu mở khoá (huỷ nó thì iPhone coi như chưa mở khoá) */
function cancelTTS(){try{if(!priming&&(speechSynthesis.speaking||speechSynthesis.pending))speechSynthesis.cancel()}catch(e){}}
['touchend','click'].forEach(ev=>document.addEventListener(ev,primeTTS,true));
function bell(f,t,d,v=0.22){
  const a=audio();if(!a)return;const s=a.currentTime+t;
  [[1,v],[2.01,v*.35],[3.02,v*.12]].forEach(([m,g])=>{
    const o=a.createOscillator(),gn=a.createGain();o.type='sine';o.frequency.value=f*m;
    gn.gain.setValueAtTime(0,s);gn.gain.linearRampToValueAtTime(g,s+0.01);gn.gain.exponentialRampToValueAtTime(0.0008,s+d+0.5);
    o.connect(gn).connect(out(a));o.start(s);o.stop(s+d+0.6);
  });
}
function chime(){[523.25,659.25,783.99,1046.5].forEach((f,k)=>bell(f,k*0.09,0.4));bell(1567.98,0.42,0.6,0.12)}
function jingle(){
  const N={C:261.63,D:293.66,E:329.63,F:349.23,G:392,c:523.25};
  const m='E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 E1 D1 D1 E1 D2 G2'.split(' ');
  const beat=0.24;let t=0;
  m.forEach(x=>{const n=x[0],d=parseFloat(x.slice(1))*beat;bell(N[n]*2,t,d*0.9,0.2);bell(N[n],t,d*0.9,0.07);t+=d});
  [0,4,8,12].forEach(b=>bell(1318.5,b*beat*2,0.1,0.05));
  return new Promise(r=>setTimeout(r,t*1000+300));
}
function party(ms){document.body.classList.add('party');$('treewrap').classList.add('party');clearTimeout(partyT);partyT=setTimeout(()=>{document.body.classList.remove('party');$('treewrap').classList.remove('party')},ms)}
function snow(n){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  for(let k=0;k<n;k++){const f=document.createElement('span');f.className='flake';f.textContent=['❄','⭐','✨','❄'][k%4];f.style.left=Math.random()*100+'vw';f.style.animationDuration=(2.5+Math.random()*3)+'s';f.style.animationDelay=Math.random()*1.5+'s';document.body.appendChild(f);setTimeout(()=>f.remove(),7500)}
}
$('garland').innerHTML=Array.from({length:24},(_,k)=>`<i style="--c:${['#ff4d5e','#ffd34d','#5cc8ff','#7dff8a'][k%4]}"></i>`).join('');

/* ---------- giọng đọc mẫu ----------
   Thứ tự ưu tiên: file thu sẵn trong /audio (liệt kê ở audio/index.json) → giọng Claude (khi mở như artifact) → giọng có sẵn của máy. */
let enVoice=null;
const VOICES=[['airy','Cô Mây'],['glassy','Cô Pha Lê'],['buttery','Cô Bơ'],['rounded','Cô Tròn']];
let voice=store.get('voice','airy');
function pickVoice(){try{const v=speechSynthesis.getVoices().filter(x=>/^en/i.test(x.lang));
  const pref=[/aria/i,/jenny/i,/ana\b/i,/samantha/i,/google us english/i,/zira/i,/karen/i,/moira/i,/tessa/i,/female/i,/google uk english female/i];
  for(const p of pref){const f=v.find(x=>p.test(x.name));if(f){enVoice=f;return}}
  enVoice=v.find(x=>/en[-_]US/i.test(x.lang))||v[0]||null}catch(e){}}
function drawVoices(){
  $('voices').innerHTML=VOICES.map(([k,l])=>`<button data-v="${k}" class="${k===voice?'on':''}">${l}</button>`).join('');
  $('voices').querySelectorAll('button').forEach(b=>b.onclick=()=>{voice=b.dataset.v;store.set('voice',voice);drawVoices();speak('Hello, little star! Merry Christmas!',rate)});
}
try{pickVoice();speechSynthesis.onvoiceschanged=pickVoice}catch(e){}

const slug=t=>t.toLowerCase().replace(/[^a-z\s]/g,'').trim().replace(/\s+/g,'-');
const samples={};               /* slug câu → file trong /audio */
const wordFiles={};             /* từ → file trong /audio/words (cho nút Chậm) */
function sampleFor(i){return samples[slug(S[i].en)]||null}
fetch('../audio/index.json',{cache:'no-cache'}).then(r=>r.ok?r.json():[]).then(list=>{
  (Array.isArray(list)?list:[]).forEach(f=>{
    const m=typeof f==='string'&&f.match(/^(words\/)?([a-z0-9-]+)\.(mp3|m4a|aac|ogg|wav|webm)$/);
    if(!m)return;
    (m[1]?wordFiles:samples)[m[2]]=f;
  });
  updVoiceNote();
}).catch(()=>{});
function updVoiceNote(){
  const n=S.filter((s,i)=>sampleFor(i)).length;
  const el=$('voiceNote');
  if(n)el.textContent=`Đang dùng giọng mẫu thu sẵn cho ${n}/8 câu.`+(n<8?' Câu nào chưa thu thì dùng giọng của máy.':'');
  else if(tts)el.textContent='Bấm vào một giọng để nghe thử. Mặc định là “Cô Mây”, giọng nữ nhẹ và trong.';
  else el.textContent='Trang dùng giọng tiếng Anh có sẵn trong máy, mỗi điện thoại nghe hơi khác nhau.';
}

let hiT=[],spkId=0,sampleAudio=null,mineAudio=null;
function clearHi(){hiT.forEach(clearTimeout);hiT=[];document.querySelectorAll('#say .w.on').forEach(w=>w.classList.remove('on'))}
function hiWords(ms){clearHi();const ws=[...document.querySelectorAll('#say .w')];if(!ws.length)return;const per=ms/ws.length;ws.forEach((w,i)=>{hiT.push(setTimeout(()=>w.classList.add('on'),i*per),setTimeout(()=>w.classList.remove('on'),i*per+per))})}
function stopSpeech(){
  spkId++;clearHi();
  try{tts&&tts.stop()}catch(e){}cancelTTS();
  if(sampleAudio){sampleAudio.pause();sampleAudio=null}
  if(mineAudio){mineAudio.pause();mineAudio=null}
}
/* đọc một câu của bài; promise trả về id lượt đọc để biết có bị ngắt giữa chừng không */
/* câu có tên của con: tên không có file giọng mẫu, nên đọc cả câu bằng giọng máy và bắt đầu ngay khi bấm
   (iPhone chặn giọng máy nếu nó bắt đầu sau khi file giọng mẫu phát xong) */
const withName=i=>i===1&&!!nameVal();
function speakLine(i,r){
  const f=withName(i)?null:sampleFor(i);
  if(!f)return speak(spoken(i),r);
  stopSpeech();const id=spkId;
  return new Promise(res=>{
    const a=new Audio('../audio/'+f);sampleAudio=a;
    a.playbackRate=r;a.preservesPitch=true;
    const fallback=()=>{if(id!==spkId)return res(id);speak(spoken(i),r).then(res)};
    a.onplaying=()=>{if(id===spkId&&isFinite(a.duration))hiWords(a.duration*1000/r)};
    a.onended=()=>{
      if(id!==spkId)return res(id);
      res(id);
    };
    a.onpause=()=>{if(id!==spkId)res(id)};   /* bị ngắt (bấm nút khác, chuyển câu) */
    a.onerror=fallback;
    a.play().catch(fallback);
  });
}
/* nút Chậm: đọc từng từ một, nghỉ giữa các từ, tô sáng đúng từ đang đọc.
   Từ nào có file trong audio/words thì phát file (giọng mẫu), còn lại (như tên của con) đọc bằng giọng máy.
   Câu có file câu nhưng thiếu file từng từ thì phát file câu chậm lại. */
async function speakSlow(i){
  const words=spoken(i).split(' ');
  const fixed=S[i].en.split(' ').length;               /* số từ của câu gốc, không kể tên con */
  const dev=withName(i);                                 /* câu có tên: mọi từ đọc bằng giọng máy, từ đầu tiên bắt đầu ngay khi bấm */
  if(!dev&&sampleFor(i)&&!words.slice(0,fixed).every(w=>wordFiles[slug(w)]))return speakLine(i,0.6);
  stopSpeech();const id=spkId;
  const r=Math.max(0.6,rate-0.2);
  const mark=k=>document.querySelectorAll('#say .w').forEach((w,j)=>w.classList.toggle('on',j===k));
  for(let k=0;k<words.length;k++){
    if(id!==spkId)return id;
    mark(k);
    await sayWord(words[k],r,id,dev);
    if(id!==spkId)return id;
    await new Promise(res=>setTimeout(res,350));
  }
  if(id===spkId)mark(-1);
  return id;
}
function sayWord(w,r,id,dev){
  const f=dev?null:wordFiles[slug(w)];
  if(f)return new Promise(res=>{
    const a=new Audio('../audio/'+f);sampleAudio=a;
    const done=()=>res();
    a.onended=done;a.onpause=()=>{if(id!==spkId)res()};a.onerror=()=>{if(id!==spkId)return res();browserSpeak(w,r,res)};
    a.play().catch(()=>{if(id!==spkId)return res();browserSpeak(w,r,res)});
  });
  return new Promise(res=>{
    if(tts){tts.speak(w,{language:'en',voice,rate:Math.max(0.7,r)}).then(res,err=>{
      const code=err&&err.code;
      if(id!==spkId||code==='busy'||code==='viewer_stopped')return res();
      browserSpeak(w,r,res);
    });return}
    browserSpeak(w,r,res);
  });
}
function speak(text,r){
  stopSpeech();const id=spkId;
  return new Promise(res0=>{
    const res=()=>res0(id);
    const est=text.split(' ').length*480/r+300;hiWords(est);
    if(tts){tts.speak(text,{language:'en',voice,rate:Math.max(0.7,Math.min(1.5,r))}).then(res,err=>{
      /* bị thay bởi lần nói mới, bị dừng, hoặc đang dùng micro: không đọc chồng bằng giọng trình duyệt */
      const code=err&&err.code;
      if(id!==spkId||code==='busy'||code==='viewer_stopped'){res();return}
      browserSpeak(text,r,res);
    });return}
    browserSpeak(text,r,res);
  });
}
function browserSpeak(text,r,res){
  /* có máy không có giọng tiếng Anh hoặc không báo "đọc xong": tự coi là xong sau một lúc để trang không bị treo */
  let fin=false;const end=()=>{if(fin)return;fin=true;clearTimeout(t);res()};
  const t=setTimeout(end,text.split(' ').length*700/r+2500);
  /* chỉ huỷ khi đang có câu khác: trên Safari, huỷ rồi nói ngay có thể làm mất luôn câu mới */
  try{cancelTTS();const u=new SpeechSynthesisUtterance(text);u.lang='en-US';if(enVoice)u.voice=enVoice;u.rate=r;u.pitch=1.3;u.onend=end;u.onerror=end;speechSynthesis.speak(u)}catch(e){end()}
}

/* ---------- thu giọng con rồi phát lại ---------- */
const recOK=!!(window.isSecureContext&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
const recs={};                  /* chỉ giữ trong lúc mở trang, không lưu lại */
let recState=null;
async function startRec(){
  if(recState)return;
  stopSpeech();if(listening)await stopMic();
  const i=cur;let stream;
  try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}
  catch(e){
    const el=$('heard');
    if(el)el.textContent=e&&e.name==='NotAllowedError'?'Chưa được phép dùng micro. Ba mẹ cho phép micro trong trình duyệt rồi bấm thu lại nhé.':'Không mở được micro để thu âm.';
    return;
  }
  if(recState||cur!==i){stream.getTracks().forEach(t=>t.stop());return}
  const chunks=[];let mr;
  try{mr=new MediaRecorder(stream)}catch(e){stream.getTracks().forEach(t=>t.stop());return}
  mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  mr.onstop=()=>{
    stream.getTracks().forEach(t=>t.stop());
    clearTimeout(recState&&recState.timer);recState=null;
    if(chunks.length){if(recs[i])URL.revokeObjectURL(recs[i]);recs[i]=URL.createObjectURL(new Blob(chunks,{type:mr.mimeType||'audio/webm'}))}
    if(cur===i){drawStage();if(recs[i])playMine(i)}
  };
  recState={mr,i,timer:setTimeout(stopRec,8000)};
  mr.start();drawStage();
  $('heard').textContent='🎙️ Con nói đi… bấm “Dừng thu” khi xong (tối đa 8 giây)';
}
function stopRec(){if(recState&&recState.mr.state!=='inactive'){try{recState.mr.stop()}catch(e){recState=null}}}
function playMine(i){
  if(!recs[i])return Promise.resolve();
  stopSpeech();
  return new Promise(res=>{const a=new Audio(recs[i]);mineAudio=a;a.onended=a.onerror=()=>res();a.play().catch(()=>res())});
}

/* ---------- máy nghe con nói (khi mở như artifact trên Claude) ---------- */
const norm=t=>t.toLowerCase().replace(/[^a-z\s]/g,' ').split(/\s+/).filter(Boolean);
function score(heard,i){
  const target=norm(i===1?'my name is':S[i].en),h=norm(heard);
  let hit=0;target.forEach(w=>{if(h.some(x=>x===w||(w.length>3&&x.startsWith(w.slice(0,4)))))hit++});
  return hit/target.length;
}
function toggleMic(){listening?stopMic(true):startMic()}
function startMic(){
  if(!dict)return;heardTxt='';
  stopSpeech();stopRec();
  dict.start().catch(err=>{
    listening=false;clearTimeout(stopTimer);heardTxt='';
    const code=err&&err.code||err;
    if(code==='not_granted'){$('asr').checked=false;asrOn=false}
    drawStage();
    $('heard').textContent=code==='not_granted'?'Chưa được phép dùng micro. Ba mẹ chấm tay nhé.':'Không bật được micro, thử lại nhé.';
  });
  listening=true;drawStage();
  clearTimeout(stopTimer);stopTimer=setTimeout(()=>stopMic(true),7000);
}
async function stopMic(evaluate){
  clearTimeout(stopTimer);if(!listening)return;listening=false;
  try{await dict.stop()}catch(e){}
  if(evaluate)judge();else drawStage();
}
function judge(){
  const sc=heardTxt?score(heardTxt,cur):0;
  drawStage();
  const el=$('heard');
  if(!heardTxt){el.textContent='Máy chưa nghe rõ. Con nói to hơn một chút nhé!';return}
  if(sc>=0.6){el.innerHTML='Máy nghe được: <b>'+esc(heardTxt)+'</b> — Đúng rồi! 🎉';const i=cur,g=gen;setTimeout(()=>{if(g===gen)award(i)},700)}
  else el.innerHTML='Máy nghe được: <b>'+esc(heardTxt)+'</b> — Thử lại nha! (Nếu con nói đúng, ba mẹ bấm ⭐)';
}

/* ---------- diễn thử cả bài ---------- */
let showing=false;
async function showTime(){
  if(showing){showing=false;stopSpeech();$('showBtn').textContent='🎬 Diễn thử cả bài';return}
  showing=true;$('showBtn').textContent='⏹ Dừng diễn thử';
  for(let i=0;i<8&&showing;i++){
    go(i);await speakLine(i,rate);if(!showing)break;
    $('heard').innerHTML=(photo?`<img class="mini" src="${photo}" alt="">`:'👉 ')+'Đến lượt '+esc(kid())+' nói…';
    await new Promise(r=>setTimeout(r,2600+S[i].en.split(' ').length*500));
  }
  showing=false;$('showBtn').textContent='🎬 Diễn thử cả bài';
}

/* ---------- cài đặt ---------- */
const SP=[[0.8,'Rùa 🐢'],[0.9,'Vừa'],[1,'Nhanh']];
if(!SP.some(([v])=>v===rate))rate=0.9;
function drawSpeed(){$('speed').innerHTML=SP.map(([v,l])=>`<button data-v="${v}" class="${v===rate?'on':''}">${l}</button>`).join('');$('speed').querySelectorAll('button').forEach(b=>b.onclick=()=>{rate=+b.dataset.v;store.set('rate',rate);drawSpeed()})}
$('name').value=store.get('name','');
$('name').addEventListener('input',()=>{store.set('name',$('name').value);drawStage();drawList();drawCount()});
$('showDate').value=store.get('show','');
$('showDate').addEventListener('change',()=>{store.set('show',$('showDate').value);drawCount()});
$('asr').checked=false;
$('asr').addEventListener('change',()=>{
  asrOn=$('asr').checked;
  if(asrOn&&!dict){$('asrNote').textContent='Chỗ đang mở trang này chưa có nhận diện giọng nói. Tính năng chỉ chạy khi trang được mở như artifact trên Claude (Chrome/Edge trên máy tính hoặc ứng dụng Claude trên máy tính). Ba mẹ vẫn chấm tay được, và có thể dùng nút “Thu giọng con” để nghe lại con nói.';$('asr').checked=false;asrOn=false}
  if(!asrOn)stopMic();drawStage();
});
$('showBtn').onclick=showTime;
let undoBak=null,undoT=null;
function resetAll(){
  gen++;
  showing=false;$('showBtn').textContent='🎬 Diễn thử cả bài';
  stopRec();stopMic();stopSpeech();hush();
  clearTimeout(partyT);document.body.classList.remove('party');$('treewrap').classList.remove('party','lit');
  document.querySelectorAll('.flake').forEach(f=>f.remove());$('burst').classList.remove('go');$('modal').classList.remove('open');
  undoBak=done.slice();
  done=[0,0,0,0,0,0,0,0];store.set('done',done);
  drawTree();go(0);
  $('resetBtn').textContent='↶ Hoàn tác';
  clearTimeout(undoT);undoT=setTimeout(()=>{undoBak=null;$('resetBtn').textContent='↺ Tập lại từ đầu'},6000);
}
$('resetBtn').onclick=()=>{
  if(undoBak){done=undoBak;undoBak=null;clearTimeout(undoT);store.set('done',done);drawTree();drawList();drawStage();$('resetBtn').textContent='↺ Tập lại từ đầu';return}
  resetAll();
};

/* ---------- ảnh + bằng khen ---------- */
function drawPhotoUI(){
  $('phPrev').style.display=photo?'block':'none';if(photo)$('phPrev').src=photo;
  $('phDel').hidden=!photo;
}
$('phIn').addEventListener('change',e=>{
  const f=e.target.files&&e.target.files[0];if(!f)return;
  const url=URL.createObjectURL(f),im=new Image();
  im.onload=()=>{
    const s=Math.min(im.width,im.height),c=document.createElement('canvas');c.width=c.height=360;
    c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)*0.35,s,s,0,0,360,360);
    URL.revokeObjectURL(url);
    photo=c.toDataURL('image/jpeg',0.82);store.set('photo',photo);
    drawPhotoUI();drawTree();
    const b=$('burst');b.innerHTML=`<div class="hero">${faceHTML()}<b>${esc('Chào '+kid()+'!')}</b></div>`;b.classList.add('photo');b.classList.remove('go');void b.offsetWidth;b.classList.add('go');
    if(sfxOn)chime();
  };
  im.onerror=()=>{URL.revokeObjectURL(url)};
  im.src=url;e.target.value='';
});
$('phDel').onclick=()=>{photo=null;try{localStorage.removeItem(NS+'photo')}catch(e){}drawPhotoUI();drawTree()};
let certFrom=null;
function closeCert(){
  if(!$('modal').classList.contains('open'))return;
  $('modal').classList.remove('open');
  const back=certFrom&&certFrom!==document.body&&document.contains(certFrom)?certFrom:$('certBtn');
  try{back.hidden?document.activeElement.blur():back.focus()}catch(e){}
  certFrom=null;
}
function openCert(){
  certFrom=document.activeElement;
  const d=new Date(),ds=d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear();
  $('cert').innerHTML=`<div style="font-size:28px">🎄🌟🎄</div><h2>Ngôi sao Giáng sinh</h2>
   ${photo?faceHTML():'<div style="font-size:80px">⭐</div>'}
   <p class="nm">${esc(nameVal()||'Bé ngoan lớp C')}</p>
   <p>đã nói thật giỏi cả 8 câu tiếng Anh</p>
   <div class="stars">⭐⭐⭐⭐⭐⭐⭐⭐</div>
   ${days.length?`<p>Ngôi sao chăm chỉ thứ <b>${days.length}</b></p>`:''}
   <p style="color:#6b6b78;font-size:14px">Merry Christmas · ${ds}</p>
   <button id="certClose">Đóng</button>`;
  $('modal').classList.add('open');$('certClose').focus();
  $('certClose').onclick=closeCert;
}
$('modal').addEventListener('click',e=>{if(e.target.id==='modal')closeCert()});
document.addEventListener('keydown',e=>{
  if(!$('modal').classList.contains('open'))return;
  if(e.key==='Escape')closeCert();
  else if(e.key==='Tab'){e.preventDefault();$('certClose').focus()}
});
$('certBtn').onclick=openCert;
drawPhotoUI();

$('sfx').checked=sfxOn;
$('sfx').addEventListener('change',()=>{sfxOn=$('sfx').checked;store.set('sfx',sfxOn);if(sfxOn){chime();party(1200)}});
drawTree();drawStage();drawList();drawSpeed();drawVoices();newDayCheck();updVoiceNote();
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')newDayCheck()});

/* ---------- dùng không cần mạng ---------- */
let installEvt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;$('installBtn').hidden=false});
$('installBtn').onclick=async()=>{if(!installEvt)return;installEvt.prompt();try{await installEvt.userChoice}catch(e){}installEvt=null;$('installBtn').hidden=true};
window.addEventListener('appinstalled',()=>{$('installBtn').hidden=true});
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
  try{
    navigator.serviceWorker.register('../sw.js',{scope:'../'})
      .then(()=>navigator.serviceWorker.ready)
      .then(()=>{$('offNote').textContent='✓ Trang đã được lưu trên máy này, lần sau mở không cần mạng.'})
      .catch(()=>{});
  }catch(e){}
}

/* ---------- khi mở như artifact trên Claude ---------- */
if(window.claude&&claude.use){
  claude.use('tts').then(t=>{tts=t;$('voices').hidden=!t;updVoiceNote()}).catch(()=>{});
  claude.use('dictation').then(d=>{
    dict=d;if(!d)return;
    d.onPartial(({text})=>{const el=$('heard');if(el&&listening)el.innerHTML='Đang nghe: <b>'+esc((heardTxt+' '+text).trim())+'</b>'});
    d.onFinal(({text})=>{heardTxt=(heardTxt+' '+text).trim();if(listening&&score(heardTxt,cur)>=0.6)stopMic(true)});
    d.onState(({state})=>{if(state==='idle'&&listening){listening=false;clearTimeout(stopTimer);judge()}});
  }).catch(()=>{});
}
})();
