function formularioPartos() {
    document.getElementById('contenido').innerHTML = `
        <!-- HEADER -->
        <div class="mb-10">
            <button onclick="cargarMaternidad()"
                    class="text-aasa-blue hover:underline text-sm mb-3 flex items-center gap-2">
                ← Volver a Maternidad
            </button>

            <h1 class="text-3xl font-semibold text-aasa-blue">
                Formulario de Partos
            </h1>
            <p class="text-gray-500 mt-1">
                Registro de nuevos partos
            </p>
        </div>

        <!-- FORM -->
        <form class="form-card max-w-4xl">

            <!-- SECCIÓN DATOS GENERALES -->
            <div class="form-section">
                <h3 class="form-title">
                    <i class="fa-solid fa-clipboard-list"></i>
                    Datos Generales
                </h3>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label>Código Hembra</label>
                        <input type="text" placeholder="Ej: HMB-1023">
                    </div>

                    <div>
                        <label>Fecha de Parto</label>
                        <input type="date">
                    </div>

                    <div>
                        <label>N° Camada</label>
                        <input type="number" placeholder="Ej: 5">
                    </div>
                </div>
            </div>

            <!-- SECCIÓN RESULTADOS -->
            <div class="form-section">
                <h3 class="form-title">
                    <i class="fa-solid fa-piggy-bank"></i>
                    Resultados del Parto
                </h3>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label>Nacidos Vivos</label>
                        <input type="number">
                    </div>

                    <div>
                        <label>Nacidos Muertos</label>
                        <input type="number">
                    </div>

                    <div>
                        <label>Momias</label>
                        <input type="number">
                    </div>
                </div>
            </div>

            <!-- OBSERVACIONES -->
            <div class="form-section">
                <h3 class="form-title">
                    <i class="fa-solid fa-comment-dots"></i>
                    Observaciones
                </h3>

                <textarea rows="3" placeholder="Observaciones adicionales..."></textarea>
            </div>

            <!-- ACCIONES -->
            <div class="form-actions">
                <button type="button"
                        onclick="cargarMaternidad()"
                        class="btn-secondary">
                    Cancelar
                </button>

                <button type="button"
                        onclick="mostrarConfirmacion()"
                        class="btn-primary">
                    <i class="fa-solid fa-save"></i>
                    Guardar Parto
                </button>
            </div>

        </form>
    `;
}



/* =========================
   MODAL CONFIRMACIÓN
   ========================= */

function mostrarConfirmacion() {

    // Mostrar modal inmediatamente
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';

    modal.innerHTML = `
        <div class="modal-box">
            <div class="modal-icon">
                <i class="fa-solid fa-check"></i>
            </div>
            <div class="modal-title">
                Registro agregado
            </div>
            <div class="modal-text">
                El parto fue guardado correctamente.
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Cerrar modal y VOLVER AL FORMULARIO
    setTimeout(() => {
        modal.remove();
        formularioPartos();
    }, 900);
}


function cerrarConfirmacion() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) modal.remove();

    cargarMaternidad();
}
