/* ===== EDIT YOUR CONTENT HERE ===== */
const SKILLS = {
  "AI & Machine Learning": ["Python","TensorFlow","PyTorch","scikit-learn","OpenCV"],
  "Programming": ["Python","JavaScript","Java","C++","Dart"],
  "Web & Mobile": ["HTML/CSS","React","Node.js","Flutter","Firebase"],
  "Tools": ["Git & GitHub","Docker","Linux","Figma","Vercel"]
};
const PROJECTS = [
  {c:"ai",  t:"Paddy Disease & Nutrient Diagnostic System", d:"Developed a cross-platform mobile app leveraging a hierarchical cascading CNN ensemble (MobileNetV2, EfficientNet, DenseNet, Inception) to detect paddy leaf diseases and nutrient deficiencies / Built a Python Flask REST backend for real-time image processing, data normalization, and contextual validation using regional soil and weather data.", tags:["Python","TensorFlow"], img:"assets/images/ai-project-1.jpg", live:"#", code:"https://github.com/your-username/ai-project-1"},
  {c:"ai",  t:"AI Project Title 2", d:"[Short description.]", tags:["PyTorch","OpenCV"], live:"#", img:"assets/images/ai-project-2.jpg" ,code:"https://github.com/your-username/ai-project-2"},
  {c:"ai",  t:"AI Project Title 3", d:"[Short description.]", tags:["scikit-learn","Pandas"], live:"#", code:"https://github.com/your-username/ai-project-3"},
  {c:"soft",t:"Software Project Title 1", d:"[Short description of what it does.]", tags:["Flutter","Firebase"], live:"#",img:"assets/images/software-project-1.jpg", code:"https://github.com/your-username/software-project-1"},
  {c:"soft",t:"Software Project Title 2", d:"[Short description.]", tags:["React","Node.js"], live:"#", code:"https://github.com/your-username/software-project-2"},
  {c:"soft",t:"Software Project Title 3", d:"[Short description.]", tags:["Java","MySQL"], live:"#", code:"https://github.com/your-username/software-project-3"},
  {c:"git", t:"GitHub Repo Name 1", d:"[Open-source or practice repository.]", tags:["Python"], live:"", code:"https://github.com/your-username/repo-1"},
  {c:"git", t:"GitHub Repo Name 2", d:"[Short description.]", tags:["JavaScript"], live:"", code:"https://github.com/your-username/repo-2"},
  {c:"git", t:"GitHub Repo Name 3", d:"[Short description.]", tags:["C++"], live:"", code:"https://github.com/your-username/repo-3"}  ,
  {c:"ai", t:"AI Project Title 4", d:"[Short description.]", tags:["Python"], live:"#", code:"https://github.com/your-username/ai-project-4"},
  {c:"ai", t:"AI Project Title 5", d:"[Short description.]", tags:["Python"], live:"#", code:"https://github.com/your-username/ai-project-5"},
  {c:"soft", t:"Software Project Title 4", d:"[Short description.]", tags:["Flutter"], live:"#", code:"https://github.com/your-username/software-project-4"},
  {c:"soft", t:"Software Project Title 5", d:"[Short description.]", tags:["Flutter"], live:"#", code:"https://github.com/your-username/software-project-5"},
  {c:"git", t:"GitHub Repo Name 4", d:"[Short description.]", tags:["Python"], live:"", code:"https://github.com/your-username/repo-4"},
  {c:"git", t:"GitHub Repo Name 5", d:"[Short description.]", tags:["Python"], live:"", code:"https://github.com/your-username/repo-5"}
];
/* ================================== */

const $ = s => document.querySelector(s);
const root = document.documentElement;

$('#theme').onclick = () => {
  const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = t;
  try { localStorage.setItem('theme', t); } catch(e) {}
};
const burger = $('#burger'), menu = $('#menu');
burger.onclick = () => burger.setAttribute('aria-expanded', menu.classList.toggle('open'));
menu.onclick = e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); } };

$('#skillGrid').innerHTML = Object.entries(SKILLS).map(([g, list]) =>
  `<div class="skill"><h3>${g}</h3><div class="chips">${list.map(s => `<span class="chip">${s}</span>`).join('')}</div></div>`).join('');

const GROUPS = [
  {c:"ai",   title:"AI & Machine Learning Projects"},
  {c:"soft", title:"Software Development Projects"},
  {c:"git",  title:"GitHub Projects"}
];
const FALLBACK = 'assets/images/project-placeholder.svg';

$('#projGroups').innerHTML = GROUPS.map(g => `
  <div class="group">
    <div class="group-head">
      <div><h3>${g.title}</h3><small class="count"></small></div>
      <div class="arrows">
        <button class="icon-btn" data-dir="-1" aria-label="Previous projects">←</button>
        <button class="icon-btn" data-dir="1" aria-label="Next projects">→</button>
      </div>
    </div>
    <div class="track" tabindex="0" aria-label="${g.title}">
      ${PROJECTS.filter(p => p.c === g.c).map((p, i) => `
        <article class="proj" style="--i:${Math.min(i, 5)}" tabindex="0" aria-expanded="false">          
        <div class="thumb">${p.img ? `<img src="${p.img}" alt="${p.t}" loading="lazy" draggable="false" onerror="this.onerror=null;this.src='${FALLBACK}'">` : p.t.charAt(0)}
        <span class="num">${String(i + 1).padStart(2, '0')}</span></div>
          <h3>${p.t}</h3><p>${p.d}</p>
          <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
          <div class="links">${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">Live demo</a>` : ''}<a href="${p.code}" target="_blank" rel="noopener">Source code</a></div>
        </article>`).join('')}
    </div>
    <div class="bar" aria-hidden="true"><i></i></div>
  </div>`).join('');

/* Modern carousel behaviour: arrows, drag, keyboard, progress bar, counter, reveal */
const revealer = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add('in'); revealer.unobserve(en.target); }
}), { threshold: 0.15 });

document.querySelectorAll('.group').forEach(group => {
  const track = group.querySelector('.track');
  const [prev, next] = group.querySelectorAll('[data-dir]');
  const bar = group.querySelector('.bar i');
  const count = group.querySelector('.count');
  const total = track.children.length;

  const update = () => {
    const max = track.scrollWidth - track.clientWidth, x = track.scrollLeft;
    const ratio = track.clientWidth / track.scrollWidth;
    const step = track.children[0].offsetWidth + parseFloat(getComputedStyle(track).columnGap);
    const first = Math.min(total, Math.round(x / step) + 1);
    const last = Math.min(total, first + Math.max(1, Math.floor((track.clientWidth + 1) / step + 0.1)) - 1);
    group.classList.toggle('fits', max <= 4);
    prev.disabled = x <= 4;
    next.disabled = x >= max - 4;
    bar.style.width = Math.min(100, ratio * 100) + '%';
    bar.style.transform = `translateX(${max > 0 ? (x / max) * (1 / ratio - 1) * 100 : 0}%)`;
    count.textContent = first === last ? `${first} of ${total}` : `${first}–${last} of ${total}`;
  };
  track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  new ResizeObserver(update).observe(track);

  [prev, next].forEach(b => b.onclick = () =>
    track.scrollBy({ left: b.dataset.dir * track.clientWidth * 0.9, behavior: 'smooth' }));

  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      track.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * track.clientWidth * 0.9, behavior: 'smooth' });
    }
  });

    /* click a card to show / hide its Live demo + Source code buttons */
  const toggle = card => {
    const willOpen = !card.classList.contains('open');
    track.querySelectorAll('.proj.open').forEach(c => { c.classList.remove('open'); c.setAttribute('aria-expanded', 'false'); });
    if (willOpen) { card.classList.add('open'); card.setAttribute('aria-expanded', 'true'); }
  };
  track.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    const card = e.target.closest('.proj');
    if (card) toggle(card);
  });
  track.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('proj')) {
      e.preventDefault(); toggle(e.target);
    }
  });

  /* mouse drag-to-scroll (touch already swipes natively) */
  let down = false, moved = 0, startX = 0, startLeft = 0;
  track.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    down = true; moved = 0; startX = e.clientX; startLeft = track.scrollLeft;
  });
  window.addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - startX; moved = Math.max(moved, Math.abs(dx));
    if (moved > 5) { track.classList.add('drag'); track.scrollLeft = startLeft - dx; }
  });
  window.addEventListener('pointerup', () => { down = false; track.classList.remove('drag'); });
  track.addEventListener('click', e => { if (moved > 5) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);

  update();
  revealer.observe(group);
});

/* Contact form: opens the visitor's mail app. Replace with Formspree/EmailJS later if you want. */
$('#form').onsubmit = e => {
  e.preventDefault();
  const d = new FormData(e.target);
  location.href = `mailto:your.email@example.com?subject=${encodeURIComponent('Portfolio message from ' + d.get('name'))}&body=${encodeURIComponent(d.get('msg') + '\n\n' + d.get('email'))}`;
};
$('#yr').textContent = new Date().getFullYear();
