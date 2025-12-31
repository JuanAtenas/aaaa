function activarMenu(seccion) {
    document.querySelectorAll('.menu-top')
        .forEach(b => b.classList.remove('active'));

    document
        .querySelector(`[onclick="cargar('${seccion}')"]`)
        ?.classList.add('active');
}

function cargar(seccion) {
    activarMenu(seccion);

    if (seccion === 'dashboard') {
        cargarDashboard();
    }

    if (seccion === 'maternidad') {
        cargarMaternidad();
    }
}

function cargarDashboard() {
    document.getElementById('contenido').innerHTML = `
        <h1 class="text-2xl font-semibold text-aasa-blue mb-6">
            Dashboard
        </h1>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="card">Estado General</div>
            <div class="card">Alertas</div>
            <div class="card">Reportes</div>
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', () => {
    cargar('dashboard');
});
