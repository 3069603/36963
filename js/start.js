function playClick(){ new Audio('assets/sounds/click.mp3').play(); }
document.querySelectorAll('.lang').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    playClick();
    localStorage.setItem('lang', btn.dataset.lang);
    window.location.href = 'greeting.html';
  });
});