// Toggle del menú hamburguesa
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');
const hamburgerLines = document.querySelectorAll('.hamburger-line');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animación hamburguesa a X
    if (navMenu.classList.contains('active')) {
        hamburgerLines[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
        hamburgerLines[1].style.opacity = '0';
        hamburgerLines[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
    } else {
        hamburgerLines[0].style.transform = 'none';
        hamburgerLines[1].style.opacity = '1';
        hamburgerLines[2].style.transform = 'none';
    }
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburgerLines[0].style.transform = 'none';
        hamburgerLines[1].style.opacity = '1';
        hamburgerLines[2].style.transform = 'none';
    });
});

// Toggle del modo claro/oscuro
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');

// Inicializar con modo oscuro por defecto (para la paleta dorado/oscuro)
document.body.classList.add('dark-mode');
themeIcon.classList.remove('fa-moon');
themeIcon.classList.add('fa-sun');
localStorage.setItem('theme', 'dark');

// Alternar modo claro/oscuro
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('light-mode')) {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        localStorage.setItem('theme', 'light');
    } else {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        localStorage.setItem('theme', 'dark');
    }
});

// Cargar tema guardado
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    document.body.classList.remove('dark-mode');
    themeIcon.classList.remove('fa-sun');
    themeIcon.classList.add('fa-moon');
}

// Animación de scroll suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// Sistema de tabs para experiencia
const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const tabId = tab.getAttribute('data-tab');
        
        // Remover clase active de todos los tabs y contenidos
        tabs.forEach(t => t.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Añadir clase active al tab clickeado
        tab.classList.add('active');
        
        // Mostrar el contenido correspondiente
        document.getElementById(tabId).classList.add('active');
    });
});

// Efectos de aparición al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animación especial para barras de habilidad
            if (entry.target.classList.contains('skill-progress')) {
                const width = entry.target.style.width;
                entry.target.style.width = '0';
                setTimeout(() => {
                    entry.target.style.transition = 'width 1.5s ease-in-out';
                    entry.target.style.width = width;
                }, 300);
            }
        }
    });
}, observerOptions);

// Observar elementos para animación
document.querySelectorAll('.info-card, .education-card, .project-card, .soft-skill, .contact-item, .timeline-content').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Observar barras de habilidad
document.querySelectorAll('.skill-progress').forEach(bar => {
    observer.observe(bar);
});

// Añadir estilos CSS para animaciones
const style = document.createElement('style');
style.textContent = `
    .fade-in {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .fade-in.visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    /* Animación para la imagen de perfil */
    .image-wrapper {
        opacity: 0;
        transform: scale(0.9);
        animation: imageReveal 1s ease forwards 0.5s;
    }
    
    @keyframes imageReveal {
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
    
    /* Animación para el texto del hero */
    .hero-title-line {
        opacity: 0;
        transform: translateY(20px);
        animation: textReveal 0.8s ease forwards;
    }
    
    .hero-title-line:first-child {
        animation-delay: 0.2s;
    }
    
    .hero-title-line:last-child {
        animation-delay: 0.4s;
    }
    
    @keyframes textReveal {
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    /* Animación para círculos decorativos */
    .decoration-circle {
        opacity: 0;
        transform: translateX(-20px);
        animation: circleReveal 0.5s ease forwards;
    }
    
    .circle-1 { animation-delay: 0.8s; }
    .circle-2 { animation-delay: 1s; }
    .circle-3 { animation-delay: 1.2s; }
    
    @keyframes circleReveal {
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(style);

// Actualizar año de copyright
document.addEventListener('DOMContentLoaded', () => {
    const currentYear = new Date().getFullYear();
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = currentYear;
    }
    
    // Simulación de envío de formulario
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Mostrar mensaje de éxito
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Mensaje Enviado';
            submitBtn.style.backgroundColor = '#10b981';
            
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.backgroundColor = '';
                this.reset();
            }, 3000);
        });
    }
});

// Efecto de parallax para la imagen de fondo del hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.image-wrapper');
    
    if (heroImage) {
        const rate = scrolled * -0.3;
        heroImage.style.transform = `translateY(${rate}px) scale(${1 - scrolled * 0.0002})`;
    }
});