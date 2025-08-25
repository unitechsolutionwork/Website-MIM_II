document.addEventListener('DOMContentLoaded', function() {
    
    // --- Funcionalidade do Menu Hambúrguer ---
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            const isActive = navLinks.classList.contains('active');
            
            icon.classList.toggle('fa-bars', !isActive);
            icon.classList.toggle('fa-times', isActive);
            menuToggle.setAttribute('aria-label', isActive ? 'Fechar menu' : 'Abrir menu');
        });
    }

    // --- Marcar o Link de Navegação Ativo ---
    const currentPagePath = window.location.pathname.split('/').pop();
    const navLinkItems = document.querySelectorAll('.nav-links a');

    navLinkItems.forEach(link => {
        const linkPath = link.getAttribute('href').split('/').pop();
        // Trata o caso da página inicial (index.html ou /)
        if (linkPath === currentPagePath || (currentPagePath === '' && linkPath === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // --- Funcionalidade de Animação ao Rolar ---
    const fadeInElements = document.querySelectorAll('.fade-in');
    if (fadeInElements.length > 0) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        fadeInElements.forEach(el => {
            observer.observe(el);
        });
    }

    // --- Funcionalidade do Acordeão de FAQ ---
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            question.addEventListener('click', () => {
                const answer = item.querySelector('.faq-answer');
                const isActive = item.classList.contains('active');

                // Fecha todos os outros itens
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                });

                // Abre ou fecha o item clicado
                if (!isActive) {
                    item.classList.add('active');
                    answer.style.maxHeight = answer.scrollHeight + "px";
                }
            });
        });
    }

    // --- Funcionalidade das Abas de Benefícios (Página Selos) ---
const benefitsTabsContainer = document.querySelector('.benefits-tabs');

if (benefitsTabsContainer) {
    const tabButtons = benefitsTabsContainer.querySelectorAll('.tab-btn');
    const tabPanes = benefitsTabsContainer.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove 'active' de todos os botões e painéis
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));

            // Adiciona 'active' ao botão clicado
            button.classList.add('active');

            // Encontra e mostra o painel de conteúdo correspondente
            const targetTab = button.getAttribute('data-tab');
            const activePane = document.getElementById(targetTab);
            if (activePane) {
                activePane.classList.add('active');
            }
        });
    });
}

    // --- (Opcional) Adicionar aqui lógicas específicas para páginas se necessário ---
    // Ex: lógica de filtros da página de empresas, tabs da página de selos, etc.
    // Lembre-se de verificar se os elementos existem antes de adicionar os listeners.
    
});