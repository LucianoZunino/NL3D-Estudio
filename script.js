// Smooth scrolling para navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Formulario de contacto
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const formUrlInput = document.getElementById('formUrl');

function updateFormStatus(message, state) {
    formStatus.textContent = message;
    formStatus.className = 'form-status';

    if (state) {
        formStatus.classList.add(`is-${state}`);
    }
}

function setFormMetadata() {
    const currentUrl = window.location.href.split('#')[0];
    formUrlInput.value = currentUrl;
}

function getAjaxEndpoint() {
    return contactForm.action.replace('formsubmit.co/', 'formsubmit.co/ajax/');
}

contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    setFormMetadata();

    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    const formData = new FormData(this);

    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;
    updateFormStatus('Enviando tu consulta...', 'loading');

    try {
        const response = await fetch(getAjaxEndpoint(), {
            method: 'POST',
            headers: {
                Accept: 'application/json'
            },
            body: formData
        });

        const result = await response.json();
        const isSuccessful = result.success === true || result.success === 'true';

        if (!response.ok || !isSuccessful) {
            throw new Error('No se pudo enviar el formulario.');
        }

        this.reset();
        setFormMetadata();
        updateFormStatus('Mensaje enviado correctamente. Te voy a contactar pronto.', 'success');
    } catch (error) {
        updateFormStatus('No se pudo enviar el mensaje. Probá de nuevo en unos minutos.', 'error');
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});

// Animaciones al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animación
document.querySelectorAll('.servicio-card, .nosotros-content, .red-social-card, .contacto-form').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Partículas de fondo en hero
function createHeroAnimation() {
    const heroBg = document.querySelector('.hero');
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
        heroBg.appendChild(particle);
    }
}

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    setFormMetadata();
    createHeroAnimation();
    
    // Estilos dinámicos para partículas
    const style = document.createElement('style');
    style.textContent = `
        .particle {
            position: absolute;
            width: 2px;
            height: 2px;
            background: var(--accent-blue);
            border-radius: 50%;
            top: 100vh;
            animation: float linear infinite;
            opacity: 0.4;
            box-shadow: 0 0 10px var(--accent-blue);
        }
        
        @keyframes float {
            0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
            10% { opacity: 0.8; }
            90% { opacity: 0.8; }
            100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
        
        .hamburger.active .bar:nth-child(1) { transform: rotate(-45deg) translate(-5px, 6px); }
        .hamburger.active .bar:nth-child(2) { opacity: 0; }
        .hamburger.active .bar:nth-child(3) { transform: rotate(45deg) translate(-5px, -6px); }
    `;
    document.head.appendChild(style);
});
