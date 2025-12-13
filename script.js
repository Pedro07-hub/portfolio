// ============================================
// FUNCIONALIDADES DO PORTFÓLIO - PORTFOLIO.JS
// ============================================

console.log("🎯 portfolio.js carregado com sucesso!");

// ============================================
// FUNÇÕES GERAIS
// ============================================

function elementExists(element) {
    return element !== null && element !== undefined;
}

function preloadImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        const src = img.getAttribute('src');
        if (src) {
            const image = new Image();
            image.src = src;
        }
    });
}

// ============================================
// CORREÇÃO DE LINKS NÃO CLICÁVEIS
// ============================================

function fixAllLinks() {
    console.log("🔗 Corrigindo todos os links e botões...");
    
    // 1. Todos os links
    const allLinks = document.querySelectorAll('a');
    allLinks.forEach(link => {
        link.style.cursor = 'pointer';
        link.style.pointerEvents = 'auto';
        link.style.position = 'relative';
        link.style.zIndex = '100';
        
        // Remover qualquer listener problemático
        link.onclick = null;
        link.onmousedown = null;
        link.onmouseup = null;
        
        // Adicionar listener de teste
        link.addEventListener('click', function(e) {
            console.log(`✅ Link clicado: ${this.textContent.trim() || this.href}`);
        }, { once: true });
    });
    
    // 2. Botões do Hero (problema principal)
    const heroButtons = document.querySelectorAll('.hero-buttons .btn');
    heroButtons.forEach(btn => {
        btn.style.cssText = `
            cursor: pointer !important;
            pointer-events: auto !important;
            z-index: 1000 !important;
            position: relative !important;
            display: inline-block !important;
        `;
        
        console.log(`✅ Botão do Hero configurado: ${btn.textContent.trim()}`);
    });
    
    // 3. Links de redes sociais
    const socialLinks = document.querySelectorAll('.social-links a, .footer-social a');
    socialLinks.forEach(link => {
        link.style.cursor = 'pointer';
        link.style.pointerEvents = 'auto';
        link.style.zIndex = '100';
    });
    
    // 4. Botões do formulário
    const formButtons = document.querySelectorAll('button[type="submit"]');
    formButtons.forEach(btn => {
        btn.style.cursor = 'pointer';
    });
    
    console.log(`✅ ${allLinks.length} links corrigidos`);
    console.log(`✅ ${heroButtons.length} botões do Hero corrigidos`);
    console.log(`✅ ${socialLinks.length} links sociais corrigidos`);
}

// ============================================
// MENU MOBILE
// ============================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

if (elementExists(hamburger) && elementExists(navMenu)) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    });
}

if (navLinks.length > 0) {
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (elementExists(hamburger) && elementExists(navMenu)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
        });
    });
}

// ============================================
// NAVEGAÇÃO SUAVE E LINKS ATIVOS
// ============================================

if (navLinks.length > 0) {
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// ============================================
// BOTÃO VOLTAR AO TOPO
// ============================================

const backToTop = document.getElementById('backToTop');

if (elementExists(backToTop)) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// HEADER COM SOMBRA AO ROLAR
// ============================================

const header = document.getElementById('header');

if (elementExists(header)) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// ============================================
// ANIMAÇÕES DE ENTRADA
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

document.querySelectorAll('.projeto-card, .skills-category, .info-card').forEach(el => {
    observer.observe(el);
});

// ============================================
// FORMULÁRIO DE CONTATO
// ============================================

const contactForm = document.getElementById('contatoForm');

if (elementExists(contactForm)) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert('✅ Mensagem enviada com sucesso! Entrarei em contato em breve.');
            contactForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            console.log('📧 Formulário enviado (simulação):', data);
        }, 1500);
    });
}

// ============================================
// BARRAS DE HABILIDADES ANIMADAS
// ============================================

const skillBars = document.querySelectorAll('.skill-progress');

if (skillBars.length > 0) {
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const width = skillBar.style.width;
                skillBar.style.width = '0';
                
                setTimeout(() => {
                    skillBar.style.width = width;
                }, 300);
                
                skillObserver.unobserve(skillBar);
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => skillObserver.observe(bar));
}

// ============================================
// SOLUÇÃO DE EMERGÊNCIA PARA LINKS
// ============================================

function forceLinkFix() {
    console.log("🚨 Aplicando correção forçada para links...");
    
    // Recriar botões do Hero se ainda não funcionarem
    const heroButtonsContainer = document.querySelector('.hero-buttons');
    if (heroButtonsContainer) {
        const buttons = heroButtonsContainer.querySelectorAll('.btn');
        buttons.forEach(btn => {
            // Forçar estilos inline
            btn.style.cssText = `
                cursor: pointer !important;
                pointer-events: auto !important;
                z-index: 9999 !important;
                position: relative !important;
                display: inline-block !important;
                text-decoration: none !important;
            `;
            
            // Adicionar evento de clique de teste
            btn.addEventListener('click', function(e) {
                console.log(`🎯 BOTÃO CLICADO: ${this.textContent.trim()}`);
            });
        });
    }
}

// ============================================
// INICIALIZAÇÃO
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ DOM completamente carregado');
    
    // Preload de imagens
    preloadImages();
    
    // CORREÇÃO DE LINKS - PRIMEIRA COISA A FAZER
    setTimeout(() => {
        fixAllLinks();
    }, 50);
    
    // Atualizar ano no footer
    const currentYear = new Date().getFullYear();
    const yearElement = document.querySelector('#current-year');
    if (elementExists(yearElement)) {
        yearElement.textContent = currentYear;
        console.log(`📅 Ano atualizado para: ${currentYear}`);
    }
    
    // Animações iniciais
    const heroText = document.querySelector('.hero-text');
    const heroImage = document.querySelector('.hero-image');
    
    if (elementExists(heroText)) heroText.classList.add('animate');
    if (elementExists(heroImage)) heroImage.classList.add('animate');
    
    // Indicador visual de JS funcionando
    const jsStatus = document.createElement('div');
    jsStatus.style.cssText = `
        position: fixed;
        bottom: 10px;
        right: 10px;
        background: #4CAF50;
        color: white;
        padding: 5px 10px;
        border-radius: 4px;
        font-size: 12px;
        z-index: 9999;
        opacity: 0.9;
        font-family: Arial, sans-serif;
    `;
    jsStatus.textContent = 'JS ✅';
    document.body.appendChild(jsStatus);
    
    setTimeout(() => {
        jsStatus.style.opacity = '0';
        setTimeout(() => {
            if (jsStatus.parentNode) {
                jsStatus.parentNode.removeChild(jsStatus);
            }
        }, 500);
    }, 3000);
    
    // Correção de emergência após 2 segundos
    setTimeout(() => {
        forceLinkFix();
    }, 2000);
    
    console.log('🚀 Todas as funcionalidades inicializadas!');
});

// ============================================
// TRATAMENTO DE ERROS
// ============================================

window.addEventListener('error', function(e) {
    console.error('❌ Erro no JavaScript:', e.message);
});

// ============================================
// LOG INICIAL
// ============================================

console.log('='.repeat(50));
console.log('🧪 RELATÓRIO DE INICIALIZAÇÃO');
console.log('='.repeat(50));
console.log('Menu Mobile:', elementExists(hamburger) ? '✅ Encontrado' : '❌ Não encontrado');
console.log('Formulário:', elementExists(contactForm) ? '✅ Encontrado' : '❌ Não encontrado');
console.log('Voltar ao Topo:', elementExists(backToTop) ? '✅ Encontrado' : '❌ Não encontrado');
console.log('Header:', elementExists(header) ? '✅ Encontrado' : '❌ Não encontrado');
console.log('='.repeat(50));