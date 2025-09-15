function playClick(){ new Audio('assets/sounds/click.mp3').play(); }
const lang = localStorage.getItem('lang')||'ru';
const texts = {
  by:{greet:'Прывітанне! Гэта мой дом у сетцы.', hint:'Націсні на домік'},
  ru:{greet:'Привет! Добро пожаловать в мой домик.', hint:'Нажми на домик'},
  en:{greet:'Hey there! Welcome to my little house online.', hint:'Click the house'}
};
document.getElementById('greetText').textContent=texts[lang].greet;
document.getElementById('hintText').textContent=texts[lang].hint;
document.getElementById('enterHouse').addEventListener('click',()=>{
  playClick();
  window.location.href='main.html';
});
