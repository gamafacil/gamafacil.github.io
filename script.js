/* ==========================================================================
   GAMA FÁCIL - LOGICA INTERACTIVA (script.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // === 1. CONTROL DE TEMA (CLARO / OSCURO) ===
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;

    // Cargar tema guardado en localStorage o usar oscuro por defecto
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
    } else {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
    }

    // Toggle theme on click
    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('dark-theme')) {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        } else {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        }
    });


    // === 2. MENÚ MÓVIL (HAMBURGUESA) ===
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        const isOpened = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', !isOpened);
        mainNav.classList.toggle('open');
    };

    menuToggle.addEventListener('click', toggleMenu);

    // Cerrar el menú al hacer click en cualquier enlace
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mainNav.classList.contains('open')) {
                toggleMenu();
            }
        });
    });


    // === 3. ESTILO DE HEADER AL HACER SCROLL ===
    const header = document.querySelector('.site-header');
    
    const handleScroll = () => {
        if (window.scrollY > 30) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Ejecutar en carga inicial por si acaso


    // === 4. SCROLL SPY (INDICADOR DE SECCIÓN ACTIVA) ===
    const sections = document.querySelectorAll('section');
    
    const scrollSpy = () => {
        const scrollPosition = window.scrollY + 150; // Offset para mejor activación

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', scrollSpy);


    // === 5. ANIMACIONES DE REVELACIÓN (INTERSECTION OBSERVER) ===
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Una vez revelado, no necesitamos observarlo más
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1, // Se activa cuando el 10% del elemento es visible
        rootMargin: "0px 0px -50px 0px" // Margen inferior para retrasar un poco la activación
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    // === 6. FORMULARIO DE CONTACTO (INTEGRACIÓN CON MAILTO) ===
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Obtener valores
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            // Crear cuerpo del correo
            const emailBody = `Hola Alejandro,\n\nMi nombre es ${name} (${email}).\n\n${message}\n\nEnviado desde el nuevo sitio web de Gama Fácil.`;

            // Construir enlace mailto
            const mailtoUrl = `mailto:moralesmezaalejandro@yahoo.es?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;

            // Cambiar texto de botón para feedback visual
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnHtml = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.style.backgroundColor = 'var(--primary)';
            submitBtn.innerHTML = '<span>Redirigiendo...</span>';

            // Ejecutar redirección mailto después de un breve retraso
            setTimeout(() => {
                window.location.href = mailtoUrl;
                
                // Mostrar confirmación
                submitBtn.style.backgroundColor = '#27c93f';
                submitBtn.innerHTML = '<span>¡Listo! Correo abierto</span>';
                
                // Resetear formulario después de unos segundos
                setTimeout(() => {
                    contactForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.style.backgroundColor = '';
                    submitBtn.innerHTML = originalBtnHtml;
                }, 4000);
            }, 800);
        });
    }
});
