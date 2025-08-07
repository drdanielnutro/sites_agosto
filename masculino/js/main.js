/**
 * Dr. Daniel Araújo - Nutrologia e Performance Masculina
 * Script principal do site
 */
// main_masculino.js – versão masculina
// Gerado em: 2025-06-10

document.addEventListener('DOMContentLoaded', function() {
    // Inicializa todas as funcionalidades quando o DOM estiver carregado
    initMobileMenu();
    initSmoothScroll();
    initFormHandling();
    initScrollAnimations();
});

/**
 * Menu Mobile
 * Adiciona funcionalidade de toggle para o menu em dispositivos móveis
 */
function initMobileMenu() {
    // Elementos do DOM
    const header = document.querySelector('.header');
    const nav = document.querySelector('.main-nav');
    
    // Cria o botão de menu mobile se ele não existir
    if (!document.querySelector('.mobile-menu-toggle')) {
        const menuToggle = document.createElement('button');
        menuToggle.classList.add('mobile-menu-toggle');
        menuToggle.innerHTML = '<span></span>';
        menuToggle.setAttribute('aria-label', 'Abrir menu');
        header.querySelector('.container').appendChild(menuToggle);
        
        // Adiciona evento de clique
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            this.classList.toggle('active');
            
            // Atualiza o atributo aria-label
            const isExpanded = nav.classList.contains('active');
            this.setAttribute('aria-label', isExpanded ? 'Fechar menu' : 'Abrir menu');
        });
        
        // Fecha o menu ao clicar em um link
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('active');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-label', 'Abrir menu');
            });
        });
    }
}

/**
 * Rolagem Suave
 * Adiciona rolagem suave para links de navegação interna
 */
function initSmoothScroll() {
    // Seleciona todos os links que apontam para âncoras internas
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            
            // Ignora se o link for apenas "#"
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Calcula a posição do elemento alvo
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                // Realiza a rolagem suave
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Manipulação de Formulários
 * Adiciona validação e manipulação de envio para formulários
 */
function initFormHandling() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validação básica
            let isValid = true;
            const formElements = this.elements;
            
            for (let i = 0; i < formElements.length; i++) {
                if (formElements[i].hasAttribute('required') && !formElements[i].value.trim()) {
                    isValid = false;
                    formElements[i].classList.add('error');
                } else {
                    formElements[i].classList.remove('error');
                }
            }
            
            if (isValid) {
                // Aqui você adicionaria o código para enviar o formulário
                // Por exemplo, usando fetch para enviar para um endpoint de API
                
                // Simulação de envio bem-sucedido
                const submitButton = this.querySelector('button[type="submit"]');
                const originalText = submitButton.textContent;
                
                submitButton.disabled = true;
                submitButton.textContent = 'Enviando...';
                
                setTimeout(() => {
                    // Exibe mensagem de sucesso
                    const successMessage = document.createElement('div');
                    successMessage.classList.add('form-success-message');
                    successMessage.textContent = 'Dados enviados. Nossa equipe entrará em contato para agendar sua avaliação.';
                    
                    this.insertAdjacentElement('afterend', successMessage);
                    
                    // Limpa o formulário
                    this.reset();
                    
                    // Restaura o botão
                    submitButton.disabled = false;
                    submitButton.textContent = originalText;
                    
                    // Remove a mensagem após alguns segundos
                    setTimeout(() => {
                        successMessage.remove();
                    }, 5000);
                }, 1500);
            }
        });
    }
}

/**
 * Animações de Rolagem
 * Adiciona animações aos elementos quando eles entram na viewport
 */
function initScrollAnimations() {
    // Seleciona todos os elementos que devem ser animados
    const elements = document.querySelectorAll('.problem-card, .attempt-item, .step-card, .pillar-card, .testimonial-card');
    
    // Função para verificar se um elemento está visível na viewport
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8 &&
            rect.bottom >= 0
        );
    }
    
    // Função para adicionar a classe de animação aos elementos visíveis
    function handleScrollAnimations() {
        elements.forEach(element => {
            if (isElementInViewport(element) && !element.classList.contains('animated')) {
                element.classList.add('animated');
            }
        });
    }
    
    // Adiciona a classe 'animate' aos elementos que já estão visíveis
    handleScrollAnimations();
    
    // Adiciona o evento de scroll para animar os elementos quando eles entrarem na viewport
    window.addEventListener('scroll', handleScrollAnimations);
}

/**
 * Adiciona estilos CSS para as animações e o menu mobile
 */
function addDynamicStyles() {
    // Cria um elemento de estilo
    const style = document.createElement('style');
    
    // Adiciona os estilos CSS
    style.textContent = `
        
        /* Estilos para animações de entrada */
        .problem-card, .attempt-item, .step-card, .pillar-card, .testimonial-card {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .problem-card.animated, .attempt-item.animated, .step-card.animated, .pillar-card.animated, .testimonial-card.animated {
            opacity: 1;
            transform: translateY(0);
        }
        
        /* Estilos para mensagens de erro e sucesso do formulário */
        .error {
            border-color: var(--alert) !important;
        }
        
        .form-success-message {
            background-color: rgba(74, 74, 74, 0.1); /* Cor masculina: cinza-chumbo claro */
            color: var(--secondary);
            padding: 15px;
            border-radius: var(--border-radius);
            margin-top: 15px;
            text-align: center;
            font-weight: 600;
        }
    `;
    
    // Adiciona o elemento de estilo ao head
    document.head.appendChild(style);
}

// Adiciona os estilos dinâmicos
addDynamicStyles();