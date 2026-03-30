window.onload = function(){
  let name = localStorage.getItem('name');
  if(!name){
    name = prompt('Введите имя');
    localStorage.setItem('name', name);
  }
  document.getElementById('username').innerText = name;
};

function calcWeight(){
  let w = parseFloat(document.getElementById('earthWeight').value);
  if(isNaN(w) || w<=0) return alert('Ошибка ввода');
  document.getElementById('marsWeight').innerText = (w*0.38).toFixed(2)+' кг на Марсе';
}

function convertTime(){
  let d = parseFloat(document.getElementById('earthDays').value);
  if(isNaN(d)||d<=0) return alert('Ошибка ввода');
  document.getElementById('marsDays').innerText = (d/1.027).toFixed(2)+' сол';
}

function calcOxygen(){
  let v = parseFloat(document.getElementById('oxygenVolume').value);
  let p = parseFloat(document.getElementById('peopleCount').value);
  if(isNaN(v)||isNaN(p)||v<=0||p<=0) return alert('Ошибка ввода');
  let days = v/(550*p);
  document.getElementById('oxygenResult').innerText = days.toFixed(2)+' суток';
}

function openModal(type){
  const texts = {
    habitat:'Жилой модуль для экипажа',
    oxygen:'Система генерации кислорода',
    rover:'Транспорт для исследований',
    shuttle:'Межпланетный транспорт'
  };
  document.getElementById('modalText').innerText = texts[type];
  document.getElementById('modal').style.display='block';
}

function closeModal(){ document.getElementById('modal').style.display='none'; }

// theme
window.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('themeToggle');
  if(btn){
    btn.onclick = () => {
      document.body.classList.toggle('dark');
      localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    };
  }

  // load saved theme
  const savedTheme = localStorage.getItem('theme');
  if(savedTheme === 'dark'){
    document.body.classList.add('dark');
  }
});
