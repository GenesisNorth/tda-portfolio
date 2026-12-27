{
const $ = s => document.querySelector(s);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------- Navigation ---------- */
const nav = $('#nav'), menu = $('#menu');
const setMenu = open => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? 'Close' : 'Menu';
};
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
$('#links').addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

/* ---------- Hero: a live seismic section that reacts to the pointer ---------- */
const hero = $('.hero'), cv = $('#seismic'), ctx = cv.getContext('2d');
let W = 0, H = 0, px = 0.72, tx = 0.72, energy = 1, visible = true, frame = 0;
const sizeHero = () => {
  const d = Math.min(devicePixelRatio || 1, 2);
  W = cv.clientWidth; H = cv.clientHeight;
  cv.width = W * d; cv.height = H * d;
  ctx.setTransform(d, 0, 0, d, 0, 0);
};
const drawHero = t => {
  ctx.clearRect(0, 0, W, H);
  const rows = 30, step = Math.max(4, W / 260);
  const ink = ctx.createLinearGradient(0, 0, W, 0);
  ink.addColorStop(0, 'rgba(90,190,180,.12)');
  ink.addColorStop(.45, 'rgba(90,190,180,.38)');
  ink.addColorStop(1, 'rgba(150,230,215,.85)');
  for (let r = 0; r < rows; r++) {
    const base = H * (.13 + r / rows * .92), k = r * .55;
    ctx.beginPath();
    for (let x = -step; x <= W + step; x += step) {
      const u = x / W;
      const structure = Math.exp(-(((u - .74) / .24) ** 2)) * H * .1;            // the anticline
      const wake = Math.exp(-(((u - px) / .13) ** 2)) * energy;                  // the pointer
      const trace = Math.sin(u * 34 + k * 2.1 + t * .9) * Math.sin(u * 13 - k + t * .5);
      const amp = 3 + 9 * u + 24 * wake;
      const y = base - structure * (1 - r / rows * .4) - trace * amp;
      x < 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    const pay = r === 11;                                                         // the pay zone
    ctx.strokeStyle = pay ? '#ff6a2b' : ink;
    ctx.lineWidth = pay ? 3 : 1.2;
    ctx.stroke();
  }
};
const loop = ms => {
  frame = 0;
  px += (tx - px) * .06;
  energy += (.55 - energy) * .02;
  drawHero(ms / 1000);
  if (visible) frame = requestAnimationFrame(loop);
};
const heroSize = new ResizeObserver(() => { sizeHero(); drawHero(2); });
heroSize.observe(cv);
if (!still) {
  hero.addEventListener('pointermove', e => { tx = e.clientX / W; energy = Math.min(1.5, energy + .03); });
  const heroSeen = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !frame) frame = requestAnimationFrame(loop);
  });
  heroSeen.observe(hero);
}

/* ---------- Noise resolving into a clear signal ---------- */
let noise = 'M0 170', clean = 'M640 150';
for (let x = 4; x <= 640; x += 4) {
  const fade = 1 - (x / 640) ** 2;
  const y = 160 - x / 640 * 10 + (Math.sin(x * .9) * 46 + Math.sin(x * .37 + 2) * 40 + Math.sin(x * 1.7) * 24) * fade;
  noise += `L${x} ${y.toFixed(1)}`;
}
for (let x = 650; x <= 1200; x += 10) {
  const u = (x - 640) / 560;
  clean += `L${x} ${(150 - 135 * u * u * (3 - 2 * u)).toFixed(1)}`;
}
const paths = [$('#noise'), $('#clean')];
paths[0].setAttribute('d', noise);
paths[1].setAttribute('d', clean);

/* ---------- Scroll: nav state, statement lighting up, signal drawing ---------- */
const st = $('#statement');
const words = st.textContent.split(' ').map(w => { const s = document.createElement('span'); s.textContent = w; return s; });
st.replaceChildren(...words.flatMap(s => [s, ' ']));
const svg = $('#signal');
const onScroll = () => {
  nav.classList.toggle('solid', scrollY > 40);
  if (still) return;
  const b = st.getBoundingClientRect();
  const lit = clamp((innerHeight * .85 - b.top) / (b.height + innerHeight * .3), 0, 1) * words.length;
  words.forEach((w, i) => w.classList.toggle('off', i >= lit));
  const g = clamp((innerHeight * .95 - svg.getBoundingClientRect().top) / (innerHeight * .5), 0, 1) ;
  svg.style.clipPath = `inset(-40% ${(1 - g) * 102}% -40% -2%)`;
};
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();

/* ---------- Figures count up once ---------- */
if (!still) {
  const count = new IntersectionObserver(list => list.forEach(e => {
    if (!e.isIntersecting) return;
    count.unobserve(e.target);
    const n = +e.target.dataset.n, t0 = performance.now();
    const tick = t => {
      const p = clamp((t - t0) / 1300, 0, 1);
      e.target.textContent = Math.round(n * (1 - (1 - p) ** 4)).toLocaleString('en') + '+';
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  document.querySelectorAll('[data-n]').forEach(d => count.observe(d));
}

/* ---------- Contact: links preselect a topic, form composes an email ---------- */
document.querySelectorAll('[data-topic]').forEach(a => a.addEventListener('click', () => {
  $(`#chips input[value="${a.dataset.topic}"]`).checked = true;
}));
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const subject = `${f.get('topic')}: ${f.get('name')}`;
  const body = `Hello Daniel,\n\n${f.get('message')}\n\n${f.get('name')}`;
  location.href = `mailto:thedanielabe@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
$('#year').textContent = new Date().getFullYear();
}
