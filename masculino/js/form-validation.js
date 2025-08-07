/**
 * Validação e funcionalidade do formulário de contato
 * Dr. Daniel Araújo - Nutrologia e Performance Masculina
 */
// form-validation_masculino.js – versão masculina
// Gerado em: 2025-06-10

class FormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.init();
    }

    init() {
        if (!this.form) return;
        
        this.setupEventListeners();
        this.setupRealTimeValidation();
    }

    setupEventListeners() {
        // Prevenir envio padrão do formulário
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });

        // Validação em tempo real
        const inputs = this.form.querySelectorAll('input[required]');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });
    }

    setupRealTimeValidation() {
        // Validação específica para telefone
        const phoneInput = this.form.querySelector('#phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', (e) => {
                this.formatPhone(e.target);
            });
        }

        // Validação específica para email
        const emailInput = this.form.querySelector('#email');
        if (emailInput) {
            emailInput.addEventListener('blur', () => {
                this.validateEmail(emailInput);
            });
        }
    }

    validateField(field) {
        const value = field.value.trim();
        const fieldName = field.getAttribute('name');
        
        // Remover mensagens de erro anteriores
        this.clearFieldError(field);

        // Validação por tipo de campo
        switch (fieldName) {
            case 'name':
                return this.validateName(field, value);
            case 'phone':
                return this.validatePhone(field, value);
            case 'email':
                return this.validateEmail(field, value);
            default:
                return this.validateRequired(field, value);
        }
    }

    validateName(field, value) {
        if (!value) {
            this.showFieldError(field, 'Informe seu nome completo.');
            return false;
        }
        if (value.length < 2) {
            this.showFieldError(field, 'O nome parece curto demais.');
            return false;
        }
        if (!/^[a-zA-ZÀ-ÿ\s]+$/.test(value)) {
            this.showFieldError(field, 'Use apenas letras para o nome.');
            return false;
        }
        return true;
    }

    validatePhone(field, value) {
        if (!value) {
            this.showFieldError(field, 'Informe um telefone para contato.');
            return false;
        }
        
        // Remove formatação para validação
        const cleanPhone = value.replace(/\D/g, '');
        
        if (cleanPhone.length < 10) {
            this.showFieldError(field, 'O telefone parece inválido. Verifique o número.');
            return false;
        }
        if (cleanPhone.length > 11) {
            this.showFieldError(field, 'O telefone parece inválido. Verifique o número.');
            return false;
        }
        return true;
    }

    validateEmail(field, value) {
        if (!value) {
            this.showFieldError(field, 'Informe um e-mail válido.');
            return false;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            this.showFieldError(field, 'O formato do e-mail parece incorreto.');
            return false;
        }
        return true;
    }

    validateRequired(field, value) {
        if (!value) {
            this.showFieldError(field, 'Este campo é obrigatório.');
            return false;
        }
        return true;
    }

    formatPhone(input) {
        let value = input.value.replace(/\D/g, '');
        
        if (value.length <= 11) {
            if (value.length <= 2) {
                value = value.replace(/(\d{0,2})/, '($1');
            } else if (value.length <= 6) {
                value = value.replace(/(\d{2})(\d{0,4})/, '($1) $2');
            } else if (value.length <= 10) {
                value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
            } else {
                value = value.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
            }
        }
        
        input.value = value;
    }

    showFieldError(field, message) {
        field.classList.add('error');
        
        // Criar ou atualizar mensagem de erro
        let errorElement = field.parentNode.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('span');
            errorElement.className = 'error-message';
            field.parentNode.appendChild(errorElement);
        }
        errorElement.textContent = message;
    }

    clearFieldError(field) {
        field.classList.remove('error');
        const errorElement = field.parentNode.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
    }

    validateForm() {
        const inputs = this.form.querySelectorAll('input[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        return isValid;
    }

    async handleSubmit() {
        // Mostrar loading
        this.showLoading();

        // Validar formulário
        if (!this.validateForm()) {
            this.hideLoading();
            this.showMessage('Por favor, verifique os campos destacados.', 'error');
            return;
        }

        // Coletar dados do formulário
        const formData = new FormData(this.form);
        const data = {
            name: formData.get('name'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            timestamp: new Date().toISOString(),
            source: 'Site Performance Masculina - Dr. Daniel Araújo'
        };

        try {
            // Simular envio (aqui você integraria com seu backend/CRM)
            await this.submitForm(data);
            
            // Sucesso
            this.hideLoading();
            this.showMessage('Dados enviados. Nossa equipe entrará em contato para agendar sua avaliação.', 'success');
            this.resetForm();
            
            // Disparar evento de conversão do Google Ads
            if (typeof gtag_report_conversion === 'function') {
                gtag_report_conversion();
            }
            
        } catch (error) {
            this.hideLoading();
            this.showMessage('Falha no envio. Por favor, tente novamente ou utilize o WhatsApp para um contato direto.', 'error');
            console.error('Erro no envio do formulário:', error);
        }
    }

    async submitForm(data) {
        // Simular delay de envio
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Aqui você implementaria a integração real com seu backend
        // Exemplo: 
        // const response = await fetch('/api/contact', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(data)
        // });
        // 
        // if (!response.ok) {
        //     throw new Error('Erro no servidor');
        // }
        
        console.log('Dados do formulário:', data);
        return { success: true };
    }

    showLoading() {
        const submitButton = this.form.querySelector('button[type="submit"]');
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
        }
    }

    hideLoading() {
        const submitButton = this.form.querySelector('button[type="submit"]');
        if (submitButton) {
            submitButton.disabled = false;
            submitButton.innerHTML = 'Agendar Avaliação';
        }
    }

    showMessage(message, type) {
        // Remover mensagem anterior
        const existingMessage = this.form.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Criar nova mensagem
        const messageElement = document.createElement('div');
        messageElement.className = `form-message ${type}`;
        messageElement.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            ${message}
        `;

        // Inserir mensagem antes do formulário
        this.form.parentNode.insertBefore(messageElement, this.form);

        // Remover mensagem após 5 segundos
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.remove();
            }
        }, 5000);
    }

    resetForm() {
        this.form.reset();
        
        // Limpar erros
        const inputs = this.form.querySelectorAll('input');
        inputs.forEach(input => this.clearFieldError(input));
    }
}

// Inicializar validação quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    new FormValidator('contact-form');
});

// Função para integração com WhatsApp (alternativa ao formulário)
function openWhatsApp() {
    const phone = '5537984060914';
    const message = encodeURIComponent('Olá, Dr. Daniel. Gostaria de agendar uma avaliação de performance.');
    const whatsappUrl = `https://wa.me/${phone}?text=${message}`;
    
    // Disparar evento de conversão do Google Ads
    if (typeof gtag_report_conversion === 'function') {
        gtag_report_conversion(whatsappUrl);
    } else {
        window.open(whatsappUrl, '_blank');
    }
}