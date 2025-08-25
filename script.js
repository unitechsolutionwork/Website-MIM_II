/* Ficheiro: script.js (Made in Mozambique) */

document.addEventListener('DOMContentLoaded', () => {

    // --- LÓGICA DO MENU MOBILE ---
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileMenuButton = document.querySelector('.mobile-menu-button');
    const mobileMenuClose = document.querySelector('.mobile-nav .mobile-menu-close');
    const overlay = document.querySelector('.mobile-menu-overlay');

    const openMenu = () => {
        if (mobileNav) mobileNav.classList.add('nav-active');
        if (overlay) overlay.classList.add('active');
        document.body.classList.add('menu-open');
    };

    const closeMenu = () => {
        if (mobileNav) mobileNav.classList.remove('nav-active');
        if (overlay) overlay.classList.remove('active');
        document.body.classList.remove('menu-open');
    };

    if (mobileMenuButton) mobileMenuButton.addEventListener('click', openMenu);
    if (mobileMenuClose) mobileMenuClose.addEventListener('click', closeMenu);
    if (overlay) overlay.addEventListener('click', closeMenu);


    // --- EFEITO DO HEADER AO ROLAR A PÁGINA ---
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // --- EFEITO DE TRANSIÇÃO DE PÁGINA ---
    document.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', e => {
            const href = link.getAttribute('href');
            const isLocalLink = href && !href.startsWith('#') && !href.startsWith('mailto:') && !href.startsWith('tel:');

            if (isLocalLink && !link.classList.contains('lang-link')) {
                e.preventDefault();
                document.body.classList.add('fade-out');
                setTimeout(() => {
                    window.location.href = href;
                }, 400);
            }
        });
    });

    // --- ANIMAÇÃO DE ELEMENTOS AO ROLAR ---
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    if (animatedElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.1
        });
        animatedElements.forEach(el => observer.observe(el));
    }
});