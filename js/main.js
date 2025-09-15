function playClick(){ new Audio('assets/sounds/click.mp3').play(); }
const overlay=document.getElementById('roomOverlay');const roomImg=document.getElementById('roomImg');
const backBtn=document.getElementById('backBtn');const sportModal=document.getElementById('sportModal');const closeSport=document.getElementById('closeSport');
const lang=localStorage.getItem('lang')||'ru';
// Books
function generateBooksList(lang){
  const names={by:'Кніга', ru:'Книга', en:'Book'};
  let html='<h3>'+ (lang==='by'?'Мае кнігі':lang==='ru'?'Мои книги':'My Books') +'</h3><ul>';
  for(let i=1;i<=10;i++){html+=`<li><a href="assets/books/book${i}.pdf" target="_blank">${names[lang]} ${i}</a></li>`;}
  html+='</ul>';return html;
}
// Donates
function generateDonates(lang){
  const names={by:'Праект', ru:'Проект', en:'Project'};
  let html='<h3>'+ (lang==='by'?'Донаты':lang==='ru'?'Донаты':'Donates') +'</h3>';
  for(let i=1;i<=4;i++){
    html+=`<div class="card"><img src="assets/donates/donate${i}.png" alt="donate${i}"><div>${names[lang]} ${i}</div><button onclick="openDonate(${i})">${lang==='by'?'Падрабязней':lang==='ru'?'Подробнее':'More'}</button></div>`;
  }
  return html;
}
const donateDetails={
  1:{by:{title:'Праект 1',desc:'Кароткае апісанне праекта 1'},ru:{title:'Проект 1',desc:'Краткое описание проекта 1'},en:{title:'Project 1',desc:'Short description of project 1'}},
  2:{by:{title:'Праект 2',desc:'Кароткае апісанне праекта 2'},ru:{title:'Проект 2',desc:'Краткое описание проекта 2'},en:{title:'Project 2',desc:'Short description of project 2'}},
  3:{by:{title:'Праект 3',desc:'Кароткае апісанне праекта 3'},ru:{title:'Проект 3',desc:'Краткое описание проекта 3'},en:{title:'Project 3',desc:'Short description of project 3'}},
  4:{by:{title:'Праект 4',desc:'Кароткае апісанне праекта 4'},ru:{title:'Проект 4',desc:'Краткое описание проекта 4'},en:{title:'Project 4',desc:'Short description of project 4'}}
};
function openDonate(i){
  playClick();
  const d=donateDetails[i][lang];
  const m=document.createElement('section');
  m.className='modal show';
  m.innerHTML=`<div class="modal-content"><h3>${d.title}</h3><p>${d.desc}</p><button class="btn">Донат<br>0000-0000-0000-0000</button></div>`;
  m.addEventListener('click',e=>{if(e.target===m){closeModal(m);}});
  m.querySelector('button').addEventListener('click',()=>closeModal(m));
  document.getElementById('dynamicModals').appendChild(m);
}
// Blog demo
function generateBlog(lang){
  let posts={by:[{title:'Першы пост',date:'01.01.2023',text:'Кароткае апісанне першага паста'},{title:'Другі пост',date:'15.06.2023',text:'Кароткае апісанне другога паста'}],
             ru:[{title:'Первый пост',date:'01.01.2023',text:'Краткое описание первого поста'},{title:'Второй пост',date:'15.06.2023',text:'Краткое описание второго поста'}],
             en:[{title:'First post',date:'2023-01-01',text:'Short description of the first post'},{title:'Second post',date:'2023-06-15',text:'Short description of the second post'}]};
  let html='<h3>'+(lang==='by'?'Блог':lang==='ru'?'Блог':'Blog')+'</h3><div id="blogPosts">';
  posts[lang].forEach(p=>{html+=`<div class="post"><h4>${p.title}</h4><small>${p.date}</small><p>${p.text}</p><button>${lang==='by'?'Чытаць далей':lang==='ru'?'Читать дальше':'Read more'}</button></div>`;});
  html+='</div>';return html;
}
// Hotspots configuration
const hotspotsConfig = {
  attic: [{id:'attic-locked', left:'25%', top:'60%', text:{by:'Гэта прыватная тэрыторыя. Доступу няма 😉', ru:'Это приватная территория. Вход закрыт 😉', en:'Private area. No entry 😉'}}],
  door: [{id:'door-welcome', left:'48%', top:'45%', text:{by:'Запрашаю ў мой дом! Паходзі па пакоях і даведайся мяне лепш 😌', ru:'Добро пожаловать в мой дом! Походи по комнатам и узнай меня лучше 😌', en:'Welcome to my house! Explore the rooms and get to know me better 😌'}}],
  lab: [
    {id:'lab-flask', left:'40%', top:'47%', text:{by:'Крыптапраекты (калекцыі на Getgems)', ru:'Криптопроекты (коллекции на Getgems)', en:'Crypto projects (collections on Getgems)'}},
    {id:'lab-microscope', left:'57%', top:'47%', text:{by:'Інвест-праект OKX (мінi-блог)', ru:'Инвест-проект OKX (мини-блог)', en:'Investment project OKX (mini-blog)'}},
    {id:'lab-under', left:'50%', top:'57%', text:{by:'Хутка тут нешта з’явіцца…', ru:'Скоро тут что-то появится…', en:'Something will appear here soon…'}}
  ],
  office: [
    {id:'office-laptop', left:'36%', top:'50%', text:{by:'Публікацыі пра мяне ў сетцы (тут будзе блог)', ru:'Публикации обо мне в сети (здесь будет блог)', en:'Publications about me online (mini-blog here)'}},
    {id:'office-books', left:'54%', top:'45%', html:{by: generateBooksList('by'), ru: generateBooksList('ru'), en: generateBooksList('en')}},
  ],
  living: [
    // Телевизор (блог) — TODO: заменить на реальный вывод постов
    {id:'living-tv', left:'44%', top:'47%', html:{by: generateBlog('by'), ru: generateBlog('ru'), en: generateBlog('en')}},
    // Донаты
    {id:'living-donate', left:'65%', top:'43%', html:{by: generateDonates('by'), ru: generateDonates('ru'), en: generateDonates('en')}}
  ],
  bike: []
};
// Room logic and modal helpers
function showRoom(room){
  if(room==='bike'){sportModal.classList.add('show');playClick();return;}
  roomImg.src='assets/img/room_'+room+'.png';
  overlay.classList.add('show');playClick();
  renderHotspots(room);
}
function hideRoom(){overlay.classList.remove('show');clearHotspots();playClick();}
function closeSportModal(){sportModal.classList.remove('show');playClick();}

function renderHotspots(room){
  clearHotspots();
  const cfg=hotspotsConfig[room]||[];
  cfg.forEach(h=>{
    const el=document.createElement('div');
    el.className='plus pulse';
    el.style.left=h.left; el.style.top=h.top; el.textContent='+';
    el.addEventListener('click',()=>openModal(h));
    overlay.appendChild(el);
  });
}
function clearHotspots(){overlay.querySelectorAll('.plus').forEach(p=>p.remove());}

const dynamicContainer=document.getElementById('dynamicModals');
function openModal(h){
  playClick();
  const m=document.createElement('section');
  m.className='modal show';
  let inner='<div class="modal-content">';
  if(h.text){ inner+=`<p>${h.text[lang]}</p>`; }
  if(h.html){ inner+=h.html[lang]; }
  inner+='<button class="btn">OK</button></div>';
  m.innerHTML=inner;
  m.addEventListener('click',e=>{if(e.target===m){closeModal(m);}});
  m.querySelector('button').addEventListener('click',()=>closeModal(m));
  dynamicContainer.appendChild(m);
}
function closeModal(m){playClick();m.remove();}

document.querySelectorAll('.hotspot').forEach(btn=>btn.addEventListener('click',()=>showRoom(btn.dataset.room)));
backBtn.addEventListener('click',()=>hideRoom());
overlay.addEventListener('click',e=>{if(e.target.id==='roomOverlay'){hideRoom();}});
closeSport.addEventListener('click',()=>closeSportModal());
sportModal.addEventListener('click',e=>{if(e.target.id==='sportModal'){closeSportModal();}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){hideRoom();closeSportModal();}});