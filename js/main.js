/* ===== EDIT YOUR CONTENT HERE ===== */
const SKILLS = {
  "AI & Machine Learning": ["Python","TensorFlow","PyTorch","scikit-learn","OpenCV"],
  "Programming": ["Python","JavaScript","Java","C++","Dart"],
  "Web & Mobile": ["HTML/CSS","React","Node.js","Flutter","Firebase"],
  "Tools": ["Git & GitHub","Docker","Linux","Figma","Vercel"]
};
const PROJECTS = [
  {c:"ai",  t:"Paddy Disease & Nutrient Diagnostic System", d:"Developed a cross-platform mobile app leveraging a hierarchical cascading CNN ensemble (MobileNetV2, EfficientNet, DenseNet, Inception) to detect paddy leaf diseases and nutrient deficiencies / Built a Python Flask REST backend for real-time image processing, data normalization, and contextual validation using regional soil and weather data.", tags:["Python","TensorFlow","Flutter","React"], img:"assets/images/ai-project-1.jpg", live:"#", code:"https://github.com/Anjanaaberathna01/Rice_Nutrient_Project"},
  {c:"ai",  t:"Carfty Kids", d:"A cross-platform Flutter application powered by TensorFlow Lite (MobileNetV2) and Firebase Firestore that detects 12 stationary and craft materials from camera or gallery images, dynamically suggesting matching handmade crafts with interactive material checklists, video guides, and a web admin dashboard.", tags:["Python","Flutter","Firebase","OpenCV"], live:"#", img:"assets/images/ai-project-2.jpg" ,code:"https://github.com/Anjanaaberathna01/paper_art"},
  {c:"ai",  t:"AI Gesture Recognition System", d:"An AI-powered gesture recognition system that enables hands-free computer control using real-time hand tracking, mouse movement, scrolling, volume adjustment, browser navigation, and window management with Python, OpenCV, and MediaPipe.", tags:["Python","OpenCV","MediaPipe","Computer Vision"],img:"assets/images/ai-project-3.jpg", live:"#", code:"https://github.com/Anjanaaberathna01/AI_Gesture_Command_System"},
  {c:"ai", t:"DriveGuard AI", d:"Introducing DriveGuard AI! Powered by TensorFlow, OpenCV, and Streamlit, this dual-model system detects early driver fatigue via webcam, scores drowsiness risk in real time, and triggers instant safety alerts.", tags:["Python","OpenCV","Streamlit","MobileNet","TensorFlow"],img:"assets/images/ai-project-4.jpg", live:"#", code:"https://github.com/Anjanaaberathna01/Safe_Eye"},
  {c:"ai", t:"ARIA – Sinhala Voice AI Assistant", d:"Introducing ARIA! Powered by Faster-Whisper, SinhalaVITS, FastAPI, and Flutter, this voice assistant understands Sinhala, Singlish, and English, runs tasks, files, email, music, and browser commands, and answers back in a natural male or female Sinhala voice, with a private mode for chats that are never saved.", tags:["Python","FastAPI","Flutter","Whisper","SinhalaVITS"],img:"assets/images/ai-project-5.png", live:"#", code:"https://github.com/Anjanaaberathna01/Sinhala_Voice_AI"},
    
  {c:"soft",t:"RUU Converter", d:"Built a cloud file converter with multilingual PDF translation across Sinhala, Tamil, and English using custom fonts. Integrated micro-payment and monthly subscription checkout flows backed by Firestore without storing card details.", tags:["FastAPI","Firebase","Python"], live:"#",img:"assets/images/software-project-1.jpg", code:"https://github.com/Anjanaaberathna01/cloud-file-converter"},
  {c:"soft",t:"LapMart E-Commerce Website", d:"Developed a responsive online store for laptops and accessories using Laravel and MySQL. Features include a user-friendly product catalog with dynamic filtering, secure customer authentication, an interactive shopping cart, order placement workflow, and a full administrative dashboard for inventory and order management.", tags:["Laravel","MySQL","PHP","JavaScript"],img:"assets/images/software-project-2.jpg" ,live:"#", code:"https://github.com/Anjanaaberathna01/lapmart"},
  {c:"soft",t:"Tyre Management System", d:"Designed and implemented a web application to streamline tire inventory and fleet maintenance operations for Sri Lanka Telecom. Key features include real-time stock tracking by serial number, mileage and wear-and-tear analytics, automated re-order alerts, and multi-user role management.", tags:["Laravel","MySQL", "PHP" ,"HTML","CSS"],img:"assets/images/software-project-3.jpg", live:"#", code:"https://github.com/tiremanagement/tiremanage"},
  {c:"soft", t:"Govi Saviya", d:"Govi Saviya LK is a modern Laravel-based agriculture marketplace connecting Sri Lankan farmers with tools, fertilizers, and crops. It offers product catalogs, dual-role authentication, a smart cart system, responsive UI, and an admin panel for smooth e-commerce and inventory management.", tags:["Flutter"],img:"assets/images/software-project-4.jpg",  live:"#", code:"https://github.com/Anjanaaberathna01/agri-system"},
 
 
  {c:"git", t:"Heart2Heart LK", d:"Heart2Heart Blood is a Laravel web application connecting blood donors, hospitals, and administrators to manage donation requests, hospital maps, blood articles, and secure OTP recovery. It streamlines life-saving coordination across dedicated donor, hospital, and admin workflows in one clean platform.", tags:["Laravel","PHP", "JavaScript"],img:"assets/images/git-project-1.jpg",  live:"", code:"https://github.com/Anjanaaberathna01/Heart2Heart_Blood"},
  {c:"git", t:"Beacon Villa", d:"Beacon Villa Hotel Booking System is a Laravel-based web application designed to manage hotel reservations efficiently. It allows users to browse rooms, make bookings, and manage reservations, while providing admins with tools to handle room availability, customer details, and booking records.", tags:["Laravel","HTML","CSS","JavaScript"],img:"assets/images/git-project-2.jpg",  live:"", code:"https://github.com/Anjanaaberathna01/Beacon_villa"},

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
