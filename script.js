// Espera a que todo el contenido del DOM esté cargado antes de ejecutar el script.
document.addEventListener('DOMContentLoaded', () => {

    // =============================================
    // ======= ANIMACIÓN DE SCROLL PARA SECCIONES =====
    // =============================================
    const seccionesMaravilla = document.querySelectorAll('.seccion-maravilla');
    const opcionesObservador = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    const observadorSeccion = new IntersectionObserver((entradas, observador) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visible');
                observador.unobserve(entrada.target);
            }
        });
    }, opcionesObservador);
    seccionesMaravilla.forEach(seccion => {
        observadorSeccion.observe(seccion);
    });

    // ========================================================
    // ====== LÓGICA PARA EL MENÚ HAMBURGUESA =====
    // ========================================================
    const botonHamburguesa = document.getElementById('boton-hamburguesa');
    const enlacesNavMovil = document.getElementById('enlaces-nav-movil');
    const botonCerrarMenu = document.getElementById('boton-cerrar-menu');

    // Función para abrir y cerrar el menú
    function alternarMenu() {
        enlacesNavMovil.classList.toggle('activo');
    }

    // Activa la función al hacer clic en el botón de hamburguesa
    botonHamburguesa.addEventListener('click', alternarMenu);
    
    // Activa la misma función al hacer clic en el botón de cerrar
    botonCerrarMenu.addEventListener('click', alternarMenu);

    // Cierra el menú al hacer clic en uno de los enlaces
    const todosEnlacesMoviles = enlacesNavMovil.querySelectorAll('a');
    todosEnlacesMoviles.forEach(enlace => {
        enlace.addEventListener('click', () => {
            enlacesNavMovil.classList.remove('activo');
        });
    });

    // ========================================================
    // ====== LÓGICA PARA ENCOGER EL TÍTULO AL HACER SCROLL =====
    // ========================================================
    const encabezadoSitio = document.querySelector('.encabezado-sitio');
    window.addEventListener('scroll', () => {
        // Si el scroll es mayor a 50 píxeles...
        if (window.scrollY > 50) {
            // ...añade la clase 'desplazado' al encabezado.
            encabezadoSitio.classList.add('desplazado');
        } else {
            // ...si no, quita la clase 'desplazado'.
            encabezadoSitio.classList.remove('desplazado');
        }
    });
});