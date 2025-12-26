document.addEventListener('DOMContentLoaded', () => {
    
    // --- Lógica Comum (Menu e Scroll) ---
    const header = document.getElementById('header');
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');
            mobileMenu.classList.toggle('active');
        });
    }

    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    document.querySelectorAll('a.scroll-link[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                if (navLinks && navLinks.classList.contains('nav-active')) {
                    navLinks.classList.remove('nav-active');
                }
                const headerHeight = header ? header.offsetHeight : 0;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
            }
        });
    });

    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;
        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // --- LÓGICA DA PÁGINA DE MATRÍCULA (CHECKOUT) ---
    if (window.location.pathname.includes('matricula.html')) {
        
        // Carrega dados do plano pela URL
        const urlParams = new URLSearchParams(window.location.search);
        const plano = urlParams.get('plano');

        const nomePlanoEl = document.getElementById('plano-nome');
        const precoPlanoEl = document.getElementById('plano-preco');
        const totalHojeEl = document.getElementById('total-hoje');

        if (plano && nomePlanoEl) {
            if (plano === 'mensal') {
                nomePlanoEl.innerText = 'PLANO MENSAL';
                precoPlanoEl.innerText = 'R$ 149,00';
                totalHojeEl.innerText = 'R$ 149,00';
            } else if (plano === 'trimestral') {
                nomePlanoEl.innerText = 'PLANO TRIMESTRAL';
                precoPlanoEl.innerText = 'R$ 129,00';
                totalHojeEl.innerText = 'R$ 129,00';
            } else {
                nomePlanoEl.innerText = 'PLANO ANUAL VIP';
                precoPlanoEl.innerText = 'R$ 99,00';
                totalHojeEl.innerText = 'R$ 99,00';
            }
        }

        // Submissão do formulário
        const formMatricula = document.getElementById('form-matricula');
        if (formMatricula) {
            formMatricula.addEventListener('submit', (e) => {
                e.preventDefault();
                const btn = formMatricula.querySelector('button[type="submit"]');
                btn.innerText = 'PROCESSANDO...';
                btn.style.opacity = '0.7';
                
                setTimeout(() => {
                    alert('Matrícula realizada com sucesso! Bem-vindo ao time.');
                    window.location.href = 'index.html';
                }, 2000);
            });
        }
    }
});

// --- FUNÇÃO GLOBAL DE TROCA DE PAGAMENTO ---
// Esta função precisa estar fora do DOMContentLoaded para ser acessada pelo 'onclick' no HTML
function togglePayment(method, element) {
    // 1. Atualiza visual da seleção (Borda dourada)
    document.querySelectorAll('.payment-option').forEach(el => el.classList.remove('selected'));
    if(element) element.classList.add('selected');

    // 2. Esconde/Mostra campos de cartão
    const cardDetails = document.getElementById('card-details');
    const pixDetails = document.getElementById('pix-details');

    if (method === 'pix') {
        cardDetails.classList.add('hidden');
        if(pixDetails) pixDetails.classList.remove('hidden');
    } else {
        cardDetails.classList.remove('hidden');
        if(pixDetails) pixDetails.classList.add('hidden');
    }
}