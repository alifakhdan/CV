// Mengambil elemen
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-item');
const navbar = document.getElementById('navbar');

// 1. Fungsi Toggle Menu (Buka/Tutup)
mobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('is-active');
    navLinks.classList.toggle('active');
});

// 2. Tutup menu saat salah satu link diklik (UX lebih baik)
navItems.forEach(item => {
    item.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            mobileMenu.classList.remove('is-active');
            navLinks.classList.remove('active');
        }
    });
});

// 3. Efek Navbar saat di-scroll (Background makin gelap)
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.8)';
        navbar.style.boxShadow = 'none';
    }
});

/* =========================================
   SCROLL REVEAL ANIMATION (REPEAT)
   ========================================= */

// 1. Ambil semua elemen yang memiliki class 'reveal'
const revealElements = document.querySelectorAll('.reveal');

// 2. Buat fungsi observer
const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        // Jika elemen MASUK layar
        if (entry.isIntersecting) {
            entry.target.classList.add('active'); 
        } 
        // Jika elemen KELUAR layar (Tambahan Baru)
        else {
            entry.target.classList.remove('active'); 
        }
    });
}, {
    root: null,
    threshold: 0.15, // Animasi jalan ketika 15% elemen terlihat
});

// 3. Pasang observer ke setiap elemen
revealElements.forEach((el) => {
    scrollObserver.observe(el);
});