// --- DADOS DINÂMICOS ---
const DESTINOS = [
    { title: "Alpes Suíços", desc: "Esqui e vilas charmosas.", img: "🏔️" },
    { title: "Lapônia", desc: "A casa do Papai Noel e Aurora Boreal.", img: "🎅" },
    { title: "Bariloche", desc: "O melhor do inverno sul-americano.", img: "❄️" }
];

const FAQ_DATA = [
    { q: "Qual a melhor época para visitar?", a: "Entre dezembro e fevereiro no hemisfério norte." },
    { q: "Quais roupas levar?", a: "Sistema de camadas: térmica, isolante e corta-vento." }
];

// --- RENDERIZADORES ---
function renderContent() {
    // Galeria
    const gallery = document.getElementById('gallery-container');
    gallery.innerHTML = DESTINOS.map(item => `
        <article class="card fade-in">
            <div style="font-size: 4rem; text-align: center; padding: 1rem;">${item.img}</div>
            <div class="card-content">
                <h3>${item.title}</h3>
                <p>${item.desc}</p>
            </div>
        </article>
    `).join('');

    // FAQ
    const faq = document.getElementById('faq-container');
    faq.innerHTML = FAQ_DATA.map((item, index) => `
        <div class="accordion-item">
            <button class="accordion-header" aria-expanded="false" onclick="toggleAccordion(this)">
                ${item.q} <span>+</span>
            </button>
            <div class="accordion-content">
                <p>${item.a}</p>
            </div>
        </div>
    `).join('');
}

// --- ACESSIBILIDADE: FONTE E CONTRASTE ---
function changeFontSize(action) {
    const root = document.documentElement;
    const currentSize = parseFloat(getComputedStyle(root).getPropertyValue('--font-size-base') || 16);
    if(action === 'increase') root.style.fontSize = (currentSize + 2) + "px";
    if(action === 'decrease') root.style.fontSize = (currentSize - 2) + "px";
}

function toggleContrast() {
    document.body.classList.toggle('high-contrast');
}

// --- COMPONENTES: ACORDEÃO ---
function toggleAccordion(btn) {
    const content = btn.nextElementSibling;
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    
    btn.setAttribute('aria-expanded', !isOpen);
    content.classList.toggle('active');
    btn.querySelector('span').innerText = isOpen ? '+' : '-';
}

// --- ANIMAÇÃO DE SCROLL (Intersection Observer) ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.1 });

// --- INICIALIZAÇÃO ---
document.addEventListener('DOMContentLoaded', () => {
    renderContent();
    
    // Iniciar Observer para elementos com fade-in
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
});
