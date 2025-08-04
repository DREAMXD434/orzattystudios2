document.addEventListener('DOMContentLoaded', () => {
    // Esto asegura que el script se ejecute solo cuando todo el HTML ha sido cargado.

    // --- 1. Animación básica al cargar la página (Ejemplo de micro-animación) ---
    // Podemos hacer que el título principal de la sección Hero aparezca con un efecto.
    const heroTitle = document.querySelector('.hero-content h2');
    if (heroTitle) {
        heroTitle.style.opacity = '0'; // Lo hacemos invisible inicialmente en JS
        heroTitle.style.transform = 'translateY(20px)'; // Ligeramente desplazado
        setTimeout(() => {
            heroTitle.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 500); // Retraso de 0.5 segundos para que no sea instantáneo
    }

    // --- 2. Funcionalidad para el botón principal (CTA) de la sección Hero ---
    const mainCtaButton = document.querySelector('.main-cta');
    if (mainCtaButton) {
        mainCtaButton.addEventListener('click', () => {
            // Cuando se haga clic, podríamos desplazar la página a la sección de proyectos.
            // Para esto, aseguramos que el ID de la sección exista en home.html
            const projectsSection = document.getElementById('featured-projects');
            if (projectsSection) {
                // Desplazamiento suave a la sección de proyectos
                projectsSection.scrollIntoView({ behavior: 'smooth' });
            } else {
                // Si la sección no se encuentra (por ejemplo, si projects.html aún no existe),
                // podrías simplemente redirigir a projects.html
                console.log('Redirigiendo a la página de proyectos...');
                window.location.href = 'projects.html';
            }
        });
    }

    // --- 3. Animación de los ítems de Capacidades al hacer scroll (On Scroll Animation) ---
    // Usaremos Intersection Observer para detectar cuando los elementos entran en la vista.
    const capabilityItems = document.querySelectorAll('.capability-item');

    const observerOptions = {
        root: null, // El viewport es el elemento raíz
        rootMargin: '0px',
        threshold: 0.1 // El elemento es visible en un 10%
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Si el elemento está en la vista, añadimos una clase para animarlo.
                entry.target.classList.add('animate-fade-in-up');
                observer.unobserve(entry.target); // Dejamos de observar una vez que se ha animado
            }
        });
    }, observerOptions);

    capabilityItems.forEach(item => {
        item.classList.add('hidden-for-animation'); // Añadimos clase para ocultarlos inicialmente con CSS
        observer.observe(item); // Empezamos a observar cada ítem de capacidad
    });

    // --- (Añadir al final de style.css el CSS para 'hidden-for-animation' y 'animate-fade-in-up') ---
    // CSS necesario para el efecto de animación on scroll (AGREGA ESTO AL FINAL DE TU style.css)
    /*
    .hidden-for-animation {
        opacity: 0;
        transform: translateY(20px);
    }

    .animate-fade-in-up {
        opacity: 1;
        transform: translateY(0);
        transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    */


    // --- 4. Carrusel de Testimonios (Funcionalidad básica - mejora con librería si es necesario) ---
    // Esto es una versión muy simplificada. Para un carrusel completo,
    // se recomienda una librería como Swiper.js o Slick.js para producción.
    const testimonialCarousel = document.querySelector('.testimonial-carousel');
    const testimonialItems = document.querySelectorAll('.testimonial-item');
    let currentIndex = 0;

    if (testimonialItems.length > 1) { // Solo si hay más de un testimonio
        const showNextTestimonial = () => {
            // Oculta el testimonio actual y muestra el siguiente
            testimonialItems[currentIndex].style.display = 'none';
            currentIndex = (currentIndex + 1) % testimonialItems.length;
            testimonialItems[currentIndex].style.display = 'block'; // O 'flex' si tu CSS lo requiere
        };

        // Mostrar el primer testimonio al cargar
        testimonialItems.forEach((item, index) => {
            if (index !== 0) item.style.display = 'none';
        });

        // Cambiar testimonio cada X segundos (ejemplo: 5 segundos)
        setInterval(showNextTestimonial, 5000);
    }


    // --- 5. Preparación para Easter Egg / Minijuego ---
    // Vamos a añadir un ejemplo de cómo podrías tener un Easter Egg.
    // Podríamos hacer que al hacer clic 3 veces en el logo, aparezca un mensaje o un botón para un minijuego.
    const logo = document.querySelector('.logo h1');
    let clickCount = 0;
    const EASTER_EGG_THRESHOLD = 3;

    if (logo) {
        logo.addEventListener('click', () => {
            clickCount++;
            if (clickCount === EASTER_EGG_THRESHOLD) {
                console.log("¡Easter Egg activado! ¡Felicidades!");
                // Aquí podrías:
                // 1. Mostrar un mensaje oculto en el HTML.
                const easterEggMessage = document.createElement('p');
                easterEggMessage.textContent = "¡Has encontrado un secreto! Mantente atento a más sorpresas...";
                easterEggMessage.style.cssText = `
                    position: fixed;
                    bottom: 20px;
                    left: 50%;
                    transform: translateX(-50%);
                    background-color: var(--accent-color);
                    color: var(--text-color-dark);
                    padding: 10px 20px;
                    border-radius: var(--border-radius);
                    z-index: 1001;
                    opacity: 0;
                    transition: opacity 0.5s ease-out;
                `;
                document.body.appendChild(easterEggMessage);
                setTimeout(() => { easterEggMessage.style.opacity = '1'; }, 100);
                setTimeout(() => { easterEggMessage.style.opacity = '0'; }, 3000); // Desaparece después de 3s
                setTimeout(() => { easterEggMessage.remove(); }, 3500);

                // 2. O, más avanzado, un botón para iniciar un minijuego.
                // Por ejemplo: const minigameButton = document.createElement('button');
                // minigameButton.textContent = 'Jugar Minijuego';
                // logo.parentNode.appendChild(minigameButton);
                // minigameButton.addEventListener('click', () => { /* Lógica del minijuego */ });

                clickCount = 0; // Resetea el contador para que pueda ser activado de nuevo
            }
        });
    }

    // --- 6. Menú Hamburguesa para Móviles (Solo la lógica JS) ---
    // Necesitarías añadir un botón de menú hamburguesa en tu HTML dentro del <header>
    /*
    Ejemplo de HTML para el botón (dentro de <nav>):
    <div class="menu-toggle" id="mobile-menu">
        <span class="bar"></span>
        <span class="bar"></span>
        <span class="bar"></span>
    </div>
    */
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active'); // La clase 'active' la controla el CSS
            menuToggle.classList.toggle('is-active'); // Puedes añadir más estilos al botón
        });
    }


    // --- 7. Animación Avanzada (Ejemplo: Partículas de fondo o cursor personalizado) ---
    // Esto es más complejo y a menudo requiere librerías como Three.js para 3D o partículas
    // o simplemente CSS y JS para efectos 2D.
    // Por ahora, solo un placeholder.
    // console.log("Preparando animaciones avanzadas...");

}); // Fin de DOMContentLoaded