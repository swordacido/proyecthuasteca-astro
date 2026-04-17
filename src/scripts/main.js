const sidebar = document.getElementById("mySidebar");
const overlay = document.getElementById("overlay");
const modal = document.getElementById("modalConfirmar");
const prodNombre = document.getElementById("prod-nombre");

// Navegación entre secciones
function showSection(sectionId) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(sec => {
        sec.style.display = 'none';
        sec.classList.remove('show');
    });

    const target = document.getElementById('sec-' + sectionId);
    if (target) {
        target.style.display = 'block';
        // Trigger animation after display
        setTimeout(() => target.classList.add('show'), 10);
    }

    closeNav();
    window.scrollTo(0, 0);
}

// Menú Lateral
function openNav() {
    if (sidebar) sidebar.style.width = "280px";
    if (overlay) overlay.style.display = "block";
}

function closeNav() {
    if (sidebar) sidebar.style.width = "0";
    if (overlay) overlay.style.display = "none";
}

// Modales
function abrirModal(nombre) {
    if (prodNombre) prodNombre.innerText = nombre;
    if (modal) modal.style.display = "block";
}

function cerrarModal() {
    if (modal) modal.style.display = "none";
}

// Intercambio Login/Registro
function toggleAuth(type) {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    if (type === 'register') {
        if (loginForm) loginForm.style.display = 'none';
        if (registerForm) registerForm.style.display = 'block';
    } else {
        if (loginForm) loginForm.style.display = 'block';
        if (registerForm) registerForm.style.display = 'none';
    }
}

// Exportar funciones para onclick inline
window.showSection = showSection;
window.openNav = openNav;
window.closeNav = closeNav;
window.abrirModal = abrirModal;
window.cerrarModal = cerrarModal;
window.toggleAuth = toggleAuth;

// Cerrar al clickear fuera
window.onclick = function (event) {
    const target = event.target;
    if (target === modal) cerrarModal();
    if (target === overlay) closeNav();
}

