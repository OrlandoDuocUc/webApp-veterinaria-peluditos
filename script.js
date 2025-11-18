// Variables globales
let mobileMenuOpen = false;
let currentLanguage = 'es';
let appointmentForm = null;

// Inicialización del DOM
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Función principal de inicialización
function initializeApp() {
    setupMobileMenu();
    setupSmoothScrolling();
    setupFormValidation();
    setupAnimations();
    setupDateTimeValidation();
    setupEmergencyContacts();
    console.log('Veterinaria Peluditos - Sistema inicializado correctamente');
}

// === NAVEGACIÓN MÓVIL ===
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const body = document.body;

    if (!hamburger || !navMenu) return;

    // Toggle del menú hamburguesa
    hamburger.addEventListener('click', function() {
        toggleMobileMenu();
    });

    // Cerrar menú al hacer clic en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (mobileMenuOpen) {
                toggleMobileMenu();
            }
        });
    });

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', function(e) {
        if (mobileMenuOpen && !hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            toggleMobileMenu();
        }
    });

    // Cerrar menú con tecla Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileMenuOpen) {
            toggleMobileMenu();
        }
    });

    function toggleMobileMenu() {
        mobileMenuOpen = !mobileMenuOpen;
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        body.style.overflow = mobileMenuOpen ? 'hidden' : 'auto';
    }
}

// === SCROLL SUAVE ===
function setupSmoothScrolling() {
    // Scroll suave para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Header sticky con efecto
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(16, 185, 129, 0.15)';
        } else {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 20px rgba(16, 185, 129, 0.1)';
        }

        lastScroll = currentScroll;
    });
}

// === VALIDACIÓN DE FORMULARIOS ===
function setupFormValidation() {
    appointmentForm = document.getElementById('appointmentForm');
    
    if (!appointmentForm) return;

    appointmentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleFormSubmission();
    });

    // Validación en tiempo real
    const inputs = appointmentForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });

        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
}

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';

    // Limpiar errores anteriores
    clearFieldError(field);

    // Validaciones específicas
    switch(fieldName) {
        case 'ownerName':
            if (value.length < 2) {
                errorMessage = 'El nombre debe tener al menos 2 caracteres';
                isValid = false;
            } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(value)) {
                errorMessage = 'El nombre solo puede contener letras';
                isValid = false;
            }
            break;

        case 'ownerPhone':
            if (!/^[\+]?[0-9\s\-\(\)]{8,15}$/.test(value)) {
                errorMessage = 'Ingrese un número de teléfono válido';
                isValid = false;
            }
            break;

        case 'ownerEmail':
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                errorMessage = 'Ingrese un email válido';
                isValid = false;
            }
            break;

        case 'petName':
            if (value.length < 1) {
                errorMessage = 'El nombre de la mascota es requerido';
                isValid = false;
            }
            break;

        case 'petType':
            if (!value) {
                errorMessage = 'Seleccione el tipo de mascota';
                isValid = false;
            }
            break;

        case 'serviceType':
            if (!value) {
                errorMessage = 'Seleccione el tipo de servicio';
                isValid = false;
            }
            break;

        case 'appointmentDate':
            if (!isValidDate(value)) {
                errorMessage = 'Seleccione una fecha válida';
                isValid = false;
            }
            break;

        case 'appointmentTime':
            if (!isValidTime(value)) {
                errorMessage = 'Seleccione una hora válida';
                isValid = false;
            }
            break;
    }

    if (!isValid) {
        showFieldError(field, errorMessage);
    }

    return isValid;
}

function showFieldError(field, message) {
    field.classList.add('error');
    
    // Remover mensaje de error anterior si existe
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    // Crear nuevo mensaje de error
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = 'var(--error-color)';
    errorDiv.style.fontSize = '0.85rem';
    errorDiv.style.marginTop = '5px';
    errorDiv.style.display = 'flex';
    errorDiv.style.alignItems = 'center';
    errorDiv.style.gap = '5px';
    errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i>${message}`;
    
    field.parentNode.appendChild(errorDiv);
}

function clearFieldError(field) {
    field.classList.remove('error');
    const errorMessage = field.parentNode.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

function handleFormSubmission() {
    const formData = new FormData(appointmentForm);
    const fields = appointmentForm.querySelectorAll('input, select, textarea');
    let isFormValid = true;

    // Validar todos los campos
    fields.forEach(field => {
        if (field.hasAttribute('required')) {
            if (!validateField(field)) {
                isFormValid = false;
            }
        }
    });

    if (isFormValid) {
        submitAppointment(formData);
    } else {
        showNotification('Por favor, corrija los errores en el formulario', 'error');
        // Scroll al primer error
        const firstError = appointmentForm.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center' 
            });
        }
    }
}

function submitAppointment(formData) {
    // Mostrar indicador de carga
    const submitBtn = appointmentForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    submitBtn.disabled = true;

    // Simular envío (aquí integrarías con tu backend)
    setTimeout(() => {
        // Datos del formulario
        const appointmentData = {
            ownerName: formData.get('ownerName'),
            ownerPhone: formData.get('ownerPhone'),
            ownerEmail: formData.get('ownerEmail'),
            petName: formData.get('petName'),
            petType: formData.get('petType'),
            petAge: formData.get('petAge'),
            serviceType: formData.get('serviceType'),
            appointmentDate: formData.get('appointmentDate'),
            appointmentTime: formData.get('appointmentTime'),
            symptoms: formData.get('symptoms'),
            emergencyContact: formData.get('emergencyContact')
        };

        console.log('Datos de la cita:', appointmentData);
        
        // Simular respuesta exitosa
        showNotification('¡Cita agendada exitosamente! Te contactaremos pronto para confirmar.', 'success');
        
        // Resetear formulario
        appointmentForm.reset();
        
        // Restaurar botón
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        // Opcional: redireccionar o mostrar confirmación
        setTimeout(() => {
            showAppointmentConfirmation(appointmentData);
        }, 2000);

    }, 2000); // Simular delay de red
}

// === VALIDACIONES DE FECHA Y HORA ===
function setupDateTimeValidation() {
    const dateInput = document.querySelector('input[name="appointmentDate"]');
    const timeInput = document.querySelector('input[name="appointmentTime"]');

    if (dateInput) {
        // Establecer fecha mínima (hoy)
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);

        // Establecer fecha máxima (3 meses desde hoy)
        const maxDate = new Date();
        maxDate.setMonth(maxDate.getMonth() + 3);
        dateInput.setAttribute('max', maxDate.toISOString().split('T')[0]);

        dateInput.addEventListener('change', function() {
            validateBusinessDay(this.value);
        });
    }

    if (timeInput) {
        timeInput.addEventListener('change', function() {
            validateBusinessHours(this.value);
        });
    }
}

function isValidDate(dateString) {
    const selectedDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 3);
    
    return selectedDate >= today && selectedDate <= maxDate;
}

function isValidTime(timeString) {
    if (!timeString) return false;
    
    const [hours, minutes] = timeString.split(':').map(Number);
    const selectedTime = hours * 60 + minutes;
    
    // Horario de atención: 8:00 - 18:00 (Lunes a Viernes)
    // Horario de atención: 9:00 - 14:00 (Sábados)
    const morningStart = 8 * 60; // 8:00
    const eveningEnd = 18 * 60;  // 18:00
    const saturdayEnd = 14 * 60; // 14:00
    
    const dateInput = document.querySelector('input[name="appointmentDate"]');
    if (dateInput && dateInput.value) {
        const selectedDate = new Date(dateInput.value);
        const dayOfWeek = selectedDate.getDay();
        
        // Domingo (0) no trabajamos
        if (dayOfWeek === 0) {
            return false;
        }
        
        // Sábado (6) horario reducido
        if (dayOfWeek === 6) {
            return selectedTime >= (9 * 60) && selectedTime <= saturdayEnd;
        }
        
        // Lunes a Viernes (1-5)
        return selectedTime >= morningStart && selectedTime <= eveningEnd;
    }
    
    return selectedTime >= morningStart && selectedTime <= eveningEnd;
}

function validateBusinessDay(dateString) {
    const selectedDate = new Date(dateString);
    const dayOfWeek = selectedDate.getDay();
    
    if (dayOfWeek === 0) { // Domingo
        const dateInput = document.querySelector('input[name="appointmentDate"]');
        showFieldError(dateInput, 'Los domingos estamos cerrados. Seleccione otro día.');
        return false;
    }
    
    return true;
}

function validateBusinessHours(timeString) {
    const timeInput = document.querySelector('input[name="appointmentTime"]');
    
    if (!isValidTime(timeString)) {
        showFieldError(timeInput, 'Seleccione una hora dentro del horario de atención');
        return false;
    }
    
    return true;
}

// === ANIMACIONES ===
function setupAnimations() {
    // Intersection Observer para animaciones
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Elementos a animar
    const elementsToAnimate = document.querySelectorAll(
        '.service-card, .team-image-card, .contact-item, .benefit'
    );

    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });

    // Animación de contadores
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        observer.observe(stat);
    });
}

// === CONTACTOS DE EMERGENCIA ===
function setupEmergencyContacts() {
    const emergencyButtons = document.querySelectorAll('.emergency-btn, .emergency-phone');
    
    emergencyButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const phone = this.textContent.replace(/\D/g, '');
            if (phone) {
                // Analytics tracking (opcional)
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'emergency_call', {
                        'phone_number': phone,
                        'event_category': 'engagement'
                    });
                }
            }
        });
    });
}

// === NOTIFICACIONES ===
function showNotification(message, type = 'info') {
    // Remover notificación anterior si existe
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Crear nueva notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const colors = {
        success: 'var(--success-color)',
        error: 'var(--error-color)',
        warning: 'var(--warning-color)',
        info: 'var(--secondary-color)'
    };

    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        warning: 'fas fa-exclamation-triangle',
        info: 'fas fa-info-circle'
    };

    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: white;
        color: var(--text-dark);
        padding: 20px 25px;
        border-radius: 12px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.15);
        border-left: 4px solid ${colors[type]};
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 12px;
        max-width: 400px;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        font-weight: 500;
    `;

    notification.innerHTML = `
        <i class="${icons[type]}" style="color: ${colors[type]}; font-size: 1.2rem;"></i>
        <span>${message}</span>
        <button onclick="this.parentNode.remove()" style="
            background: none;
            border: none;
            color: var(--text-light);
            cursor: pointer;
            font-size: 1.2rem;
            padding: 0;
            margin-left: auto;
        ">×</button>
    `;

    document.body.appendChild(notification);

    // Animación de entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Auto-remover después de 5 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// === CONFIRMACIÓN DE CITA ===
function showAppointmentConfirmation(appointmentData) {
    const modal = document.createElement('div');
    modal.className = 'appointment-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        padding: 20px;
    `;

    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        padding: 40px;
        border-radius: 20px;
        max-width: 500px;
        width: 100%;
        text-align: center;
        box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        transform: scale(0.8);
        transition: transform 0.3s ease;
    `;

    modalContent.innerHTML = `
        <div style="color: var(--success-color); font-size: 4rem; margin-bottom: 20px;">
            <i class="fas fa-check-circle"></i>
        </div>
        <h2 style="color: var(--text-dark); margin-bottom: 15px; font-size: 1.8rem;">
            ¡Cita Agendada!
        </h2>
        <p style="color: var(--text-light); margin-bottom: 30px; line-height: 1.6;">
            Hemos recibido tu solicitud de cita para <strong>${appointmentData.petName}</strong>.
            Te contactaremos pronto para confirmar la disponibilidad.
        </p>
        <div style="background: var(--light-green); padding: 20px; border-radius: 12px; margin-bottom: 30px; text-align: left;">
            <h4 style="color: var(--text-dark); margin-bottom: 10px;">Detalles de la cita:</h4>
            <p style="margin: 5px 0;"><strong>Fecha:</strong> ${formatDate(appointmentData.appointmentDate)}</p>
            <p style="margin: 5px 0;"><strong>Hora:</strong> ${appointmentData.appointmentTime}</p>
            <p style="margin: 5px 0;"><strong>Servicio:</strong> ${appointmentData.serviceType}</p>
            <p style="margin: 5px 0;"><strong>Mascota:</strong> ${appointmentData.petName} (${appointmentData.petType})</p>
        </div>
        <button onclick="this.closest('.appointment-modal').remove()" 
                class="btn btn-primary btn-large">
            <i class="fas fa-check"></i> Entendido
        </button>
    `;

    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    // Animación de entrada
    setTimeout(() => {
        modalContent.style.transform = 'scale(1)';
    }, 100);

    // Cerrar con click fuera del modal
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });

    // Cerrar con Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            modal.remove();
        }
    });
}

// === UTILIDADES ===
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return date.toLocaleDateString('es-ES', options);
}

function formatTime(timeString) {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// === EVENTOS GLOBALES ===
window.addEventListener('resize', debounce(function() {
    // Cerrar menú móvil en cambio de orientación/tamaño
    if (window.innerWidth > 768 && mobileMenuOpen) {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
            mobileMenuOpen = false;
        }
    }
}, 250));

// === FUNCIONES DE ACCESIBILIDAD ===
document.addEventListener('keydown', function(e) {
    // Navegación por teclado
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-navigation');
});

// === LOG DE ESTADO ===
console.log('🐾 Veterinaria Peluditos - JavaScript cargado correctamente');
console.log('📋 Funcionalidades disponibles:', {
    'Navegación móvil': '✅',
    'Formulario de citas': '✅',
    'Validaciones': '✅',
    'Animaciones': '✅',
    'Notificaciones': '✅',
    'Contactos de emergencia': '✅'
});