/**
 * Mobile Enhancements for Dr. Daniel Araújo Site
 * Handles mobile-specific interactions and optimizations
 */

(function() {
    'use strict';

    // Mobile detection
    const isMobile = window.innerWidth <= 1024;
    const isTouch = 'ontouchstart' in window;

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function init() {
        if (isMobile) {
            setupMobileMenu();
            setupTouchInteractions();
            setupExpandableCards();
            setupLazyLoading();
            setupFormEnhancements();
            setupStickyElements();
        }
    }

    /**
     * Mobile menu functionality
     */
    function setupMobileMenu() {
        const menuToggle = document.querySelector('.mobile-menu-toggle');
        const mainNav = document.querySelector('.main-nav');
        const navLinks = document.querySelectorAll('.main-nav a');

        if (!menuToggle || !mainNav) return;

        // Toggle menu
        menuToggle.addEventListener('click', function() {
            const isActive = this.classList.contains('active');
            
            this.classList.toggle('active');
            mainNav.classList.toggle('active');
            document.body.style.overflow = isActive ? '' : 'hidden';
            
            // Update aria attributes
            this.setAttribute('aria-expanded', !isActive);
            this.setAttribute('aria-label', isActive ? 'Abrir menu' : 'Fechar menu');
        });

        // Close menu when clicking on links
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                menuToggle.classList.remove('active');
                mainNav.classList.remove('active');
                document.body.style.overflow = '';
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.setAttribute('aria-label', 'Abrir menu');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mainNav.contains(e.target) && !menuToggle.contains(e.target)) {
                menuToggle.classList.remove('active');
                mainNav.classList.remove('active');
                document.body.style.overflow = '';
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });

        // Handle escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mainNav.classList.contains('active')) {
                menuToggle.classList.remove('active');
                mainNav.classList.remove('active');
                document.body.style.overflow = '';
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.focus();
            }
        });
    }

    /**
     * Touch interactions and feedback
     */
    function setupTouchInteractions() {
        if (!isTouch) return;

        // Add touch feedback to buttons
        const buttons = document.querySelectorAll('.btn, button');
        buttons.forEach(button => {
            button.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.98)';
            });

            button.addEventListener('touchend', function() {
                setTimeout(() => {
                    this.style.transform = '';
                }, 100);
            });
        });

        // Prevent 300ms delay on touch
        document.addEventListener('touchstart', function() {}, {passive: true});
    }

    /**
     * Expandable cards for mobile
     */
    function setupExpandableCards() {
        const problemCards = document.querySelectorAll('.problem-card');
        
        problemCards.forEach(card => {
            const description = card.querySelector('p');
            if (!description) return;

            // Initially hide description on mobile
            if (window.innerWidth <= 576) {
                description.style.display = 'none';
                card.style.cursor = 'pointer';
                
                card.addEventListener('click', function() {
                    const isExpanded = this.classList.contains('expanded');
                    
                    // Close all other cards
                    problemCards.forEach(otherCard => {
                        if (otherCard !== this) {
                            otherCard.classList.remove('expanded');
                            const otherDesc = otherCard.querySelector('p');
                            if (otherDesc) otherDesc.style.display = 'none';
                        }
                    });
                    
                    // Toggle this card
                    this.classList.toggle('expanded');
                    description.style.display = isExpanded ? 'none' : 'block';
                    
                    // Smooth scroll to card if expanding
                    if (!isExpanded) {
                        setTimeout(() => {
                            this.scrollIntoView({ 
                                behavior: 'smooth', 
                                block: 'center' 
                            });
                        }, 100);
                    }
                });
            }
        });
    }

    /**
     * Lazy loading for images
     */
    function setupLazyLoading() {
        const images = document.querySelectorAll('img[loading="lazy"]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        
                        // Add fade-in effect
                        img.style.opacity = '0';
                        img.style.transition = 'opacity 0.3s ease';
                        
                        img.onload = function() {
                            this.style.opacity = '1';
                        };
                        
                        observer.unobserve(img);
                    }
                });
            }, {
                rootMargin: '50px 0px'
            });

            images.forEach(img => imageObserver.observe(img));
        }
    }

    /**
     * Form enhancements for mobile
     */
    function setupFormEnhancements() {
        const form = document.getElementById('contact-form');
        if (!form) return;

        const inputs = form.querySelectorAll('input, textarea');
        
        // Add real-time validation
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });

            input.addEventListener('input', function() {
                if (this.classList.contains('error')) {
                    validateField(this);
                }
            });
        });

        // Phone number formatting
        const phoneInput = form.querySelector('input[type="tel"]');
        if (phoneInput) {
            phoneInput.addEventListener('input', function() {
                this.value = formatPhoneNumber(this.value);
            });
        }

        // Form submission
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            inputs.forEach(input => {
                if (!validateField(input)) {
                    isValid = false;
                }
            });

            if (isValid) {
                submitForm(this);
            } else {
                // Focus first invalid field
                const firstError = form.querySelector('.error');
                if (firstError) {
                    firstError.focus();
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        });
    }

    /**
     * Validate form field
     */
    function validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let message = '';

        // Remove previous error
        field.classList.remove('error');
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }

        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            message = 'Este campo é obrigatório';
        }

        // Email validation
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                message = 'Email inválido';
            }
        }

        // Phone validation
        if (field.type === 'tel' && value) {
            const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
            if (!phoneRegex.test(value)) {
                isValid = false;
                message = 'Telefone inválido';
            }
        }

        if (!isValid) {
            field.classList.add('error');
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.textContent = message;
            errorDiv.style.cssText = 'color: #dc3545; font-size: 0.875rem; margin-top: 0.25rem;';
            field.parentNode.appendChild(errorDiv);
        }

        return isValid;
    }

    /**
     * Format phone number
     */
    function formatPhoneNumber(value) {
        const numbers = value.replace(/\D/g, '');
        const match = numbers.match(/^(\d{2})(\d{4,5})(\d{4})$/);
        
        if (match) {
            return `(${match[1]}) ${match[2]}-${match[3]}`;
        }
        
        return value;
    }

    /**
     * Submit form (placeholder for actual submission logic)
     */
    function submitForm(form) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Show loading state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';
        
        // Simulate submission (replace with actual logic)
        setTimeout(() => {
            alert('Formulário enviado com sucesso! Entraremos em contato em breve.');
            form.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }, 2000);
    }

    /**
     * Sticky elements for mobile
     */
    function setupStickyElements() {
        const header = document.querySelector('.header');
        const ctaFinal = document.querySelector('.cta-final');
        
        // Header mantido sempre fixo - removido comportamento de esconder
        // para manter consistência com o site masculino
    }

    /**
     * Handle orientation change
     */
    window.addEventListener('orientationchange', function() {
        setTimeout(() => {
            // Reset any mobile-specific styles that might need adjustment
            const activeMenu = document.querySelector('.main-nav.active');
            if (activeMenu && window.innerWidth > 1024) {
                activeMenu.classList.remove('active');
                document.querySelector('.mobile-menu-toggle')?.classList.remove('active');
                document.body.style.overflow = '';
            }
        }, 100);
    });

})();