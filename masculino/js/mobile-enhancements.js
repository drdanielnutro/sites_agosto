/**
 * Mobile Enhancements Premium - Dr. Daniel Araújo Site (Masculino)
 * Funcionalidades JavaScript Avançadas para Mobile
 * Otimizado para Performance e Conversão Premium
 * Seguindo Plano de Otimização Mobile Premium
 */

// ===== PERFORMANCE OPTIMIZATIONS =====

// Throttle function para otimizar eventos de scroll
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Debounce function para otimizar resize events
function debounce(func, wait, immediate) {
    let timeout;
    return function() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// ===== LAZY LOADING PREMIUM =====
class LazyLoader {
    constructor() {
        this.imageObserver = null;
        this.init();
    }

    init() {
        if ('IntersectionObserver' in window) {
            this.imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        this.loadImage(img);
                        observer.unobserve(img);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '50px'
            });

            this.observeImages();
        } else {
            // Fallback para browsers antigos
            this.loadAllImages();
        }
    }

    observeImages() {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            this.imageObserver.observe(img);
        });
    }

    loadImage(img) {
        // Adiciona skeleton loading
        img.classList.add('skeleton');
        
        const tempImg = new Image();
        tempImg.onload = () => {
            img.src = tempImg.src;
            img.classList.remove('skeleton');
            img.classList.add('loaded');
        };
        
        tempImg.onerror = () => {
            img.classList.remove('skeleton');
            img.classList.add('error');
        };
        
        tempImg.src = img.dataset.src || img.src;
    }

    loadAllImages() {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => this.loadImage(img));
    }
}

// ===== SCROLL ANIMATIONS PREMIUM =====
class ScrollAnimations {
    constructor() {
        this.animatedElements = [];
        this.init();
    }

    init() {
        if ('IntersectionObserver' in window) {
            this.observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const element = entry.target;
                        const delay = element.dataset.delay || 0;
                        
                        setTimeout(() => {
                            element.classList.add('in-view');
                        }, delay);
                        
                        this.observer.unobserve(element);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });

            this.observeElements();
        }
    }

    observeElements() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        elements.forEach((element, index) => {
            // Adiciona delay escalonado para efeito stagger
            element.style.setProperty('--stagger-delay', index);
            this.observer.observe(element);
        });
    }
}

// ===== MOBILE MENU PREMIUM =====
class MobileMenu {
    constructor() {
        this.menuToggle = document.querySelector('.mobile-menu-toggle');
        this.mainNav = document.querySelector('.main-nav');
        this.body = document.body;
        this.isOpen = false;
        this.init();
    }

    init() {
        if (this.menuToggle && this.mainNav) {
            this.menuToggle.addEventListener('click', () => this.toggle());
            
            // Fecha menu ao clicar em links
            const navLinks = this.mainNav.querySelectorAll('a');
            navLinks.forEach(link => {
                link.addEventListener('click', () => this.close());
            });

            // Fecha menu ao clicar fora
            document.addEventListener('click', (e) => {
                if (this.isOpen && !this.mainNav.contains(e.target) && !this.menuToggle.contains(e.target)) {
                    this.close();
                }
            });

            // Fecha menu com ESC
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.isOpen) {
                    this.close();
                }
            });
        }
    }

    toggle() {
        this.isOpen ? this.close() : this.open();
    }

    open() {
        this.mainNav.classList.add('active');
        this.menuToggle.classList.add('active');
        this.body.style.overflow = 'hidden';
        this.isOpen = true;
        
        // Analytics tracking
        if (typeof gtag !== 'undefined') {
            gtag('event', 'mobile_menu_open', {
                'event_category': 'navigation',
                'event_label': 'mobile_menu'
            });
        }
    }

    close() {
        this.mainNav.classList.remove('active');
        this.menuToggle.classList.remove('active');
        this.body.style.overflow = '';
        this.isOpen = false;
    }
}

// ===== SMOOTH SCROLLING PREMIUM =====
class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        // Smooth scroll para links internos
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                
                if (target) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = target.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Analytics tracking
                    if (typeof gtag !== 'undefined') {
                        gtag('event', 'internal_link_click', {
                            'event_category': 'navigation',
                            'event_label': anchor.getAttribute('href')
                        });
                    }
                }
            });
        });
    }
}

// ===== SCROLL DEPTH TRACKING PREMIUM =====
class ScrollDepthTracker {
    constructor() {
        this.scrollDepths = [25, 50, 75, 90];
        this.scrollTracked = [];
        this.init();
    }

    init() {
        window.addEventListener('scroll', throttle(() => {
            const scrollPercent = Math.round(
                (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
            );
            
            this.scrollDepths.forEach(depth => {
                if (scrollPercent >= depth && !this.scrollTracked.includes(depth)) {
                    this.trackScrollDepth(depth);
                    this.scrollTracked.push(depth);
                }
            });
        }, 100));
    }

    trackScrollDepth(depth) {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'scroll_depth', {
                'event_category': 'engagement',
                'event_label': `${depth}%`,
                'value': depth
            });
        }
    }
}

// ===== FORM INTERACTION TRACKING =====
class FormTracker {
    constructor() {
        this.init();
    }

    init() {
        // Track form starts
        document.querySelectorAll('input, textarea').forEach(input => {
            let hasStarted = false;
            
            input.addEventListener('focus', () => {
                if (!hasStarted) {
                    hasStarted = true;
                    this.trackFormStart(input);
                }
            });
        });

        // Track form submissions
        document.querySelectorAll('form').forEach(form => {
            form.addEventListener('submit', (e) => {
                this.trackFormSubmit(form);
            });
        });
    }

    trackFormStart(input) {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'form_start', {
                'event_category': 'form',
                'event_label': input.name || input.type
            });
        }
    }

    trackFormSubmit(form) {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'form_submit', {
                'event_category': 'form',
                'event_label': form.id || 'contact_form'
            });
        }
    }
}

// ===== CTA CLICK TRACKING =====
class CTATracker {
    constructor() {
        this.init();
    }

    init() {
        // Track WhatsApp clicks
        document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"]').forEach(link => {
            link.addEventListener('click', () => {
                this.trackCTAClick('whatsapp', link.textContent.trim());
            });
        });

        // Track other CTA buttons
        document.querySelectorAll('.btn-cta, .btn-hero, .btn-primary').forEach(button => {
            button.addEventListener('click', () => {
                this.trackCTAClick('cta_button', button.textContent.trim());
            });
        });
    }

    trackCTAClick(type, label) {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'cta_click', {
                'event_category': 'conversion',
                'event_label': `${type}: ${label}`,
                'value': 1
            });
        }
    }
}

// ===== TOUCH FEEDBACK PREMIUM =====
class TouchFeedback {
    constructor() {
        this.init();
    }

    init() {
        // Adiciona feedback visual para touch
        document.querySelectorAll('.btn, .problem-card, .step-card').forEach(element => {
            element.addEventListener('touchstart', () => {
                element.classList.add('touching');
            });

            element.addEventListener('touchend', () => {
                setTimeout(() => {
                    element.classList.remove('touching');
                }, 150);
            });
        });

        // Haptic feedback para dispositivos compatíveis
        if ('vibrate' in navigator) {
            document.querySelectorAll('.btn-primary, .btn-whatsapp').forEach(button => {
                button.addEventListener('click', () => {
                    navigator.vibrate(50); // Vibração sutil de 50ms
                });
            });
        }
    }
}

// ===== PERFORMANCE MONITOR =====
class PerformanceMonitor {
    constructor() {
        this.init();
    }

    init() {
        // Monitor Core Web Vitals
        if ('PerformanceObserver' in window) {
            this.observeLCP();
            this.observeFID();
            this.observeCLS();
        }

        // Monitor page load time
        window.addEventListener('load', () => {
            setTimeout(() => {
                this.trackPageLoadTime();
            }, 0);
        });
    }

    observeLCP() {
        const observer = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            const lastEntry = entries[entries.length - 1];
            
            if (typeof gtag !== 'undefined') {
                gtag('event', 'lcp', {
                    'event_category': 'performance',
                    'value': Math.round(lastEntry.startTime)
                });
            }
        });
        
        observer.observe({ entryTypes: ['largest-contentful-paint'] });
    }

    observeFID() {
        const observer = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            entries.forEach(entry => {
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'fid', {
                        'event_category': 'performance',
                        'value': Math.round(entry.processingStart - entry.startTime)
                    });
                }
            });
        });
        
        observer.observe({ entryTypes: ['first-input'] });
    }

    observeCLS() {
        let clsValue = 0;
        const observer = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            entries.forEach(entry => {
                if (!entry.hadRecentInput) {
                    clsValue += entry.value;
                }
            });
        });
        
        observer.observe({ entryTypes: ['layout-shift'] });

        // Envia CLS quando a página é escondida
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden' && typeof gtag !== 'undefined') {
                gtag('event', 'cls', {
                    'event_category': 'performance',
                    'value': Math.round(clsValue * 1000)
                });
            }
        });
    }

    trackPageLoadTime() {
        const navigation = performance.getEntriesByType('navigation')[0];
        const loadTime = navigation.loadEventEnd - navigation.fetchStart;
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'page_load_time', {
                'event_category': 'performance',
                'value': Math.round(loadTime)
            });
        }
    }
}

// ===== DEVICE DETECTION =====
class DeviceDetection {
    constructor() {
        this.init();
    }

    init() {
        // Detecta tipo de dispositivo
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        const isTablet = /iPad|Android(?!.*Mobile)/i.test(navigator.userAgent);
        const isDesktop = !isMobile && !isTablet;

        // Adiciona classes ao body
        document.body.classList.add(
            isMobile ? 'is-mobile' : 
            isTablet ? 'is-tablet' : 'is-desktop'
        );

        // Detecta orientação
        this.updateOrientation();
        window.addEventListener('orientationchange', () => {
            setTimeout(() => this.updateOrientation(), 100);
        });

        // Detecta conexão
        this.detectConnection();
    }

    updateOrientation() {
        const orientation = window.innerHeight > window.innerWidth ? 'portrait' : 'landscape';
        document.body.classList.remove('portrait', 'landscape');
        document.body.classList.add(orientation);
    }

    detectConnection() {
        if ('connection' in navigator) {
            const connection = navigator.connection;
            const effectiveType = connection.effectiveType;
            
            document.body.classList.add(`connection-${effectiveType}`);
            
            // Ajusta qualidade de imagens para conexões lentas
            if (effectiveType === 'slow-2g' || effectiveType === '2g') {
                document.body.classList.add('low-bandwidth');
            }
        }
    }
}

// ===== PROBLEM CARDS EXPANDER =====
class ProblemCardExpander {
    constructor() {
        this.cards = document.querySelectorAll('.problem-card');
        this.isMobile = window.innerWidth <= 576;
        this.init();
    }

    init() {
        if (this.cards.length === 0) return;
        
        this.setupCards();
        
        // Escuta mudanças de tamanho da tela
        window.addEventListener('resize', throttle(() => {
            this.handleResize();
        }, 250));
    }

    setupCards() {
        this.cards.forEach((card, index) => {
            // Adiciona identificador único
            card.dataset.cardIndex = index;
            
            if (this.isMobile) {
                this.setupMobileCard(card);
            } else {
                this.setupDesktopCard(card);
            }
        });
    }

    setupMobileCard(card) {
        // Adiciona cursor pointer para indicar interatividade
        card.style.cursor = 'pointer';
        
        // Adiciona evento de clique
        card.addEventListener('click', (e) => {
            e.preventDefault();
            this.toggleCard(card);
        });

        // Adiciona feedback visual no touch
        card.addEventListener('touchstart', () => {
            card.style.transform = 'scale(0.98)';
        });

        card.addEventListener('touchend', () => {
            setTimeout(() => {
                card.style.transform = '';
            }, 150);
        });

        // Adiciona a frase "toque para ler mais"
        const touchHint = document.createElement('p');
        touchHint.className = 'touch-hint';
        touchHint.textContent = 'Toque para ler mais';
        touchHint.style.cssText = `
            font-size: 0.25rem;
            color: #0F172A;
            text-align: right;
            margin: 1rem 0 0 0;
            padding: 0;
            font-weight: 400;
            opacity: 0.5;
            line-height: 1.2;
            margin-left: auto;
            width: fit-content;
            margin-right: 0.1rem;
            display: block;
        `;
        card.appendChild(touchHint);

        // Inicialmente oculta o parágrafo em mobile
        const paragraph = card.querySelector('p:not(.touch-hint)');
        if (paragraph && !card.classList.contains('expanded')) {
            paragraph.style.display = 'none';
        }
    }

    setupDesktopCard(card) {
        // Remove interatividade em desktop
        card.style.cursor = 'default';
        card.classList.remove('expanded');
        
        // Remove a frase "toque para ler mais" se existir
        const touchHint = card.querySelector('.touch-hint');
        if (touchHint) {
            touchHint.remove();
        }
        
        // Garante que o parágrafo seja visível em desktop
        const paragraph = card.querySelector('p:not(.touch-hint)');
        if (paragraph) {
            paragraph.style.display = 'block';
        }

        // Remove event listeners de mobile
        card.replaceWith(card.cloneNode(true));
    }

    toggleCard(clickedCard) {
        const isExpanded = clickedCard.classList.contains('expanded');
        const paragraph = clickedCard.querySelector('p');
        
        if (!paragraph) return;

        if (isExpanded) {
            // Colapsa o card
            this.collapseCard(clickedCard);
        } else {
            // Primeiro colapsa todos os outros cards (accordion behavior)
            this.cards.forEach(card => {
                if (card !== clickedCard && card.classList.contains('expanded')) {
                    this.collapseCard(card);
                }
            });
            
            // Depois expande o card clicado
            this.expandCard(clickedCard);
        }

        // Haptic feedback se disponível
        if ('vibrate' in navigator) {
            navigator.vibrate(30);
        }

        // Analytics tracking
        this.trackCardInteraction(clickedCard, !isExpanded);
    }

    expandCard(card) {
        const paragraph = card.querySelector('p:not(.touch-hint)');
        const touchHint = card.querySelector('.touch-hint');
        
        card.classList.add('expanded');
        
        // Oculta a frase "toque para ler mais"
        if (touchHint) {
            touchHint.style.display = 'none';
        }
        
        // Animação suave de expansão
        if (paragraph) {
            paragraph.style.display = 'block';
            paragraph.style.opacity = '0';
            paragraph.style.transform = 'translateY(10px)';
            
            // Força reflow
            paragraph.offsetHeight;
            
            // Aplica animação
            paragraph.style.transition = 'all 0.3s ease';
            paragraph.style.opacity = '1';
            paragraph.style.transform = 'translateY(0)';
        }

        // Scroll suave para o card se necessário
        setTimeout(() => {
            this.scrollToCardIfNeeded(card);
        }, 100);
    }

    collapseCard(card) {
        const paragraph = card.querySelector('p:not(.touch-hint)');
        const touchHint = card.querySelector('.touch-hint');
        
        if (!paragraph) return;
        
        // Animação de colapso
        paragraph.style.transition = 'all 0.2s ease';
        paragraph.style.opacity = '0';
        paragraph.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            card.classList.remove('expanded');
            paragraph.style.display = 'none';
            paragraph.style.transition = '';
            paragraph.style.transform = '';
            
            // Mostra novamente a frase "toque para ler mais"
            if (touchHint) {
                touchHint.style.display = 'block';
            }
        }, 200);
    }

    scrollToCardIfNeeded(card) {
        const cardRect = card.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
        
        // Se o card expandido sair da viewport, faz scroll suave
        if (cardRect.bottom > viewportHeight - 20) {
            const targetPosition = card.offsetTop - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }

    handleResize() {
        const newIsMobile = window.innerWidth <= 576;
        
        if (newIsMobile !== this.isMobile) {
            this.isMobile = newIsMobile;
            this.setupCards();
        }
    }

    trackCardInteraction(card, isExpanding) {
        if (typeof gtag !== 'undefined') {
            const cardTitle = card.querySelector('h3')?.textContent || 'Unknown';
            const cardIndex = card.dataset.cardIndex || '0';
            
            gtag('event', 'problem_card_interaction', {
                'event_category': 'engagement',
                'event_label': `${cardTitle} - ${isExpanding ? 'Expand' : 'Collapse'}`,
                'value': parseInt(cardIndex) + 1
            });
        }
    }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    // Inicializa todas as funcionalidades
    new LazyLoader();
    new ScrollAnimations();
    new MobileMenu();
    new SmoothScroll();
    new ScrollDepthTracker();
    new FormTracker();
    new CTATracker();
    new TouchFeedback();
    new PerformanceMonitor();
    new DeviceDetection();
    new ProblemCardExpander(); // Nova funcionalidade

    // Adiciona classe para indicar que JS carregou
    document.body.classList.add('js-loaded');

    // Remove skeleton loading após carregamento completo
    window.addEventListener('load', () => {
        setTimeout(() => {
            document.querySelectorAll('.skeleton').forEach(el => {
                el.classList.remove('skeleton');
            });
        }, 500);
    });
});

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'javascript_error', {
            'event_category': 'error',
            'event_label': e.message,
            'value': 1
        });
    }
});

// ===== EXPORT PARA TESTES =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        LazyLoader,
        ScrollAnimations,
        MobileMenu,
        SmoothScroll,
        ScrollDepthTracker,
        FormTracker,
        CTATracker,
        TouchFeedback,
        PerformanceMonitor,
        DeviceDetection,
        ProblemCardExpander
    };
}
