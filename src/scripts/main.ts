const sidebar = document.getElementById("mySidebar");
const overlay = document.getElementById("overlay");
const modal = document.getElementById("modalConfirmar");
const prodNombre = document.getElementById("prod-nombre");

// Navegación entre secciones
function showSection(sectionId: string): void {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach((sec: Element) => (sec as HTMLElement).style.display = 'none');

    const target = document.getElementById('sec-' + sectionId);
    if (target) target.style.display = 'block';

    closeNav();
    window.scrollTo(0, 0);
}

// Menú Lateral
function openNav(): void {
    if (sidebar) sidebar.style.width = "280px";
    if (overlay) overlay.style.display = "block";
}

function closeNav(): void {
    if (sidebar) sidebar.style.width = "0";
    if (overlay) overlay.style.display = "none";
}

// Modales
function abrirModal(nombre: string): void {
    if (prodNombre) prodNombre.innerText = nombre;
    if (modal) modal.style.display = "block";
}

function cerrarModal(): void {
    if (modal) modal.style.display = "none";
}

// Intercambio Login/Registro
function toggleAuth(type: string): void {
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
;(window as any).showSection = showSection;
;(window as any).openNav = openNav;
;(window as any).closeNav = closeNav;
;(window as any).abrirModal = abrirModal;
;(window as any).cerrarModal = cerrarModal;
;(window as any).toggleAuth = toggleAuth;

// Cerrar al clickear fuera
window.onclick = function (event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (target === modal) cerrarModal();
    if (target === overlay) closeNav();
}

