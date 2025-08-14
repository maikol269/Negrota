// ====== Texto romántico con efecto máquina de escribir ======
const texto = `Hoy vuelvo a escribirte, para guardar en estas líneas
las cosas sencillas que me hacen amarte: tu forma de mirar el mundo,
la calma que llevas en la voz, el hogar que siento cuando me tomas la mano.

Quiero que sepas que en mis planes cabes tú, tus sueños y tus risas.
Gracias por ser mi mejor historia — la que empezó sin prisa
pero con la certeza más bonita: la de que estamos hechos para compartirnos.`;

const el = document.getElementById('mensaje');
let idx = 0, writing = false, raf;

function type(){
  if(!writing) return;
  if(idx <= texto.length){
    el.textContent = texto.slice(0, idx++);
    raf = requestAnimationFrame(() => setTimeout(type, 18));
  } else {
    writing = false;
    cancelAnimationFrame(raf);
  }
}

function play(){
  if(!writing){
    writing = true;
    if(idx >= texto.length){ idx = 0; el.textContent = ""; }
    type();
  }
}
function pause(){ writing = false; cancelAnimationFrame(raf); }

document.getElementById('btnPlay').addEventListener('click', play);
document.getElementById('btnPause').addEventListener('click', pause);

// ====== Tema noche romántica ======
const btnTheme = document.getElementById('btnTheme');
btnTheme.addEventListener('click', () => {
  document.body.classList.toggle('night');
  btnTheme.textContent = document.body.classList.contains('night')
    ? '☀️ Modo día' : '🌙 Noche romántica';
});

// ====== Imprimir ======
document.getElementById('btnPrint').addEventListener('click', () => window.print());

// ====== Corazones animados ======
const hearts = document.getElementById('hearts');

function addHeart(){
  const h = document.createElement('span');
  h.textContent = '❤';
  const size = Math.random() * 18 + 12; // 12–30 px
  h.style.position='absolute';
  h.style.left = Math.random()*100 + 'vw';
  h.style.top = '100vh';
  h.style.fontSize = size+'px';
  h.style.opacity = .7;
  h.style.filter = 'drop-shadow(0 6px 12px rgba(233,64,87,.35))';
  hearts.appendChild(h);

  const duration = Math.random()*4 + 6; // 6–10 s
  const drift = (Math.random()*40 - 20) + 'vw';
  const keyframes = [
    { transform: 'translate(0, 0) rotate(0deg)', opacity: .8 },
    { transform: `translate(${drift}, -105vh) rotate(${Math.random()*120-60}deg)`, opacity: 0 }
  ];
  const anim = h.animate(keyframes, { duration: duration*1000, easing: 'ease-out' });
  anim.onfinish = () => h.remove();
}

// Lluvia inicial suave
for(let i=0;i<16;i++) setTimeout(addHeart, i*200);

// Botón para añadir más corazones a voluntad
document.getElementById('btnHearts').addEventListener('click', () => {
  for(let i=0;i<20;i++) setTimeout(addHeart, i*80);
});

// ====== Audio (opcional) ======
const audio = document.getElementById('audio');
document.getElementById('btnPlay').addEventListener('click', ()=>{
  if(audio.src) audio.play().catch(()=>{});
});
document.getElementById('btnPause').addEventListener('click', ()=>{
  if(!audio.paused) audio.pause();
});

// Auto-iniciar la escritura al cargar
window.addEventListener('load', ()=>{
  writing = true;
  type();
});
