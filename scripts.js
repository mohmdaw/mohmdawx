/* بيانات ثابتة (يمكن تحديثها لاحقاً) */
const DATA = {
  population: 18503,
  tribes: [
    { name: "آل سريع", desc: "من قبائل شريف قحطان، لها حضور تاريخي في السوق القديم." },
    { name: "الحباب", desc: "فروع قحطانية تقيم في وديان ومراكز المحافظة." },
    { name: "سنحان", desc: "قبيلة معروفة في المنطقة ولهذا لها مناطق سكنية حول الحرجة." },
    { name: "عبيدة", desc: "تتواجد بأعداد وتشارك في الأنشطة التجارية والمجتمعية." },
    { name: "بني هاجر", desc: "عشائر محلية ذات جذور طويلة في الحرجة." },
    { name: "بني زيد", desc: "أحد الفروع المعروفة في المسمى المحلي." }
  ]
};

/* عداد السكان متحرك */
function animateNumber(el, end, duration=1600) {
  const start = 0;
  const range = end - start;
  const startTime = performance.now();
  function step(now) {
    const t = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3); // easing
    el.textContent = Math.floor(start + range * eased).toLocaleString();
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* حقن بطاقات القبائل */
function renderTribes() {
  const grid = document.getElementById('tribeGrid');
  DATA.tribes.forEach(t => {
    const card = document.createElement('div');
    card.className = 'tribe-card';
    card.innerHTML = `<div class="tribe-name">${t.name}</div><div class="tribe-desc">${t.desc}</div>`;
    card.addEventListener('click', ()=> {
      // تفاعل بسيط: عرض نافذة صغيرة أو تبديل وصف
      alert(`${t.name}\n\n${t.desc}`);
    });
    grid.appendChild(card);
  });
}

/* شغّل slider الصور */
function initSlider() {
  const slider = document.getElementById('slider');
  if(!slider) return;
  const slides = slider.querySelector('.slides');
  const imgs = slides.querySelectorAll('img');
  let index = 0;
  const total = imgs.length;

  function show(i){
    slides.style.transform = `translateX(${ -i * 100 }%)`;
  }

  slider.querySelectorAll('.slide-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      index = (index + parseInt(btn.dataset.dir) + total) % total;
      show(index);
    });
  });

  // تبديل تلقائي
  let auto = setInterval(()=> {
    index = (index + 1) % total; show(index);
  }, 4500);

  slider.addEventListener('mouseenter', ()=> clearInterval(auto));
  slider.addEventListener('mouseleave', ()=> {
    auto = setInterval(()=> {
      index = (index + 1) % total; show(index);
    }, 4500);
  });
}

/* عند التحميل */
document.addEventListener('DOMContentLoaded', ()=>{
  // عداد السكان
  const popEl = document.getElementById('population');
  animateNumber(popEl, DATA.population, 1600);

  // القبائل
  renderTribes();

  // slider
  initSlider();
});
