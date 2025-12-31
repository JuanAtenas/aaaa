function formularioMuertos() {
    document.getElementById('contenido').innerHTML = `
        <!-- =========================
             HEADER
        ========================= -->
        <div class="mb-10">
            <button onclick="cargarMaternidad()"
                class="text-aasa-blue hover:underline text-sm mb-3 flex items-center gap-2">
                ← Volver a Maternidad
            </button>

            <h1 class="text-3xl font-semibold text-aasa-blue">
                Formulario de Muertos
            </h1>
            <p class="text-gray-500 mt-1">
                Registro de mortalidad en maternidad
            </p>
        </div>

        <!-- =========================
             CONTENEDOR GENERAL
        ========================= -->
        <div class="grid grid-cols-1 xl:grid-cols-3 gap-8">

            <!-- =========================
                 FORMULARIO (IZQUIERDA)
            ========================= -->
            <div class="xl:col-span-2">
                <form class="form-card">

                    <!-- =========================
                         DATOS BASE (OBLIGATORIOS)
                    ========================= -->
                    <div class="form-section">
                        <h3 class="form-title">
                            <i class="fa-solid fa-clipboard-list"></i>
                            Datos Base
                        </h3>

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label>Plantel *</label>
                                <select id="plantel" onchange="validarBaseMuertos()">
                                    <option value="">Seleccione Plantel</option>
                                    <option value="BASAL">BASAL</option>
                                    <option value="OTRO">OTRO</option>
                                </select>
                            </div>

                            <div>
                                <label>Maternidad *</label>
                                <select id="maternidad" onchange="validarBaseMuertos()">
                                    <option value="">Seleccione Maternidad</option>
                                    <option value="10A">10A</option>
                                    <option value="10B">10B</option>
                                </select>
                            </div>

                            <div>
                                <label>Fecha *</label>
                                <input type="date" id="fechaBase" onchange="validarBaseMuertos()">
                            </div>
                        </div>

                        <p id="mensajeBloqueo"
                           class="text-red-500 text-sm mt-4 hidden">
                           ⚠ Seleccione Plantel, Maternidad y Fecha para continuar
                        </p>
                    </div>

                    <!-- =========================
                         FORMULARIO BLOQUEABLE
                    ========================= -->
                    <div id="bloqueFormulario"
                         class="opacity-50 pointer-events-none transition">

                        <!-- DATOS GENERALES -->
                        <div class="form-section">
                            <h3 class="form-title">
                                <i class="fa-solid fa-id-card"></i>
                                Datos Generales
                            </h3>

                            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div>
                                    <label>Código Hembra</label>
                                    <input type="text" placeholder="Ej: HMB-1023">
                                </div>

                                <div>
                                    <label>N° Camada</label>
                                    <input type="number">
                                </div>
                            </div>
                        </div>

                        <!-- DETALLE MORTALIDAD -->
                        <div class="form-section">
                            <h3 class="form-title">
                                <i class="fa-solid fa-skull"></i>
                                Detalle Mortalidad
                            </h3>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label>Cantidad</label>
                                    <input type="number">
                                </div>

                                <div>
                                    <label>Causa</label>
                                    <input type="text" placeholder="Ej: Aplastamiento">
                                </div>
                            </div>
                        </div>

                        <!-- OBSERVACIONES -->
                        <div class="form-section">
                            <h3 class="form-title">
                                <i class="fa-solid fa-comment-dots"></i>
                                Observaciones
                            </h3>

                            <textarea rows="3"
                                placeholder="Observaciones adicionales..."></textarea>
                        </div>
                    </div>

                    <!-- =========================
                         ACCIONES
                    ========================= -->
                    <div class="form-actions">
                        <button type="button"
                                onclick="cargarMaternidad()"
                                class="btn-secondary">
                            Cancelar
                        </button>

                        <button id="btnGuardar"
                                type="button"
                                onclick="mostrarConfirmacionMuertos()"
                                class="btn-danger opacity-50 pointer-events-none">
                            <i class="fa-solid fa-save"></i>
                            Guardar Registro
                        </button>
                    </div>

                </form>
            </div>

            <!-- =========================
                 PANEL LATERAL (DERECHA)
            ========================= -->
            <div class="space-y-6">

                <div class="side-card card-info">
                    <div class="side-card-header">
                        <div class="side-card-icon">
                            <i class="fa-solid fa-layer-group"></i>
                        </div>
                        <div class="side-card-title">Resumen del Lote</div>
                    </div>
                    <ul>
                        <li><b>Último parto:</b> 01-01-2025</li>
                        <li><b>Nacidos:</b> 14</li>
                        <li><b>Muertos acumulados:</b> 2</li>
                    </ul>
                </div>

                <div class="side-card card-warning">
                    <div class="side-card-header">
                        <div class="side-card-icon">
                            <i class="fa-solid fa-chart-line"></i>
                        </div>
                        <div class="side-card-title">Indicador Mortalidad</div>
                    </div>

                    <div class="flex items-center justify-between">
                        <span>Mortalidad actual</span>
                        <span class="indicador-valor indicador-alto">14%</span>
                    </div>

                    <p class="text-xs text-orange-600 mt-2">
                        Mortalidad elevada para maternidad
                    </p>
                </div>

                <div class="side-card card-danger">
                    <div class="side-card-header">
                        <div class="side-card-icon">
                            <i class="fa-solid fa-clock-rotate-left"></i>
                        </div>
                        <div class="side-card-title">Últimos registros</div>
                    </div>
                    <ul>
                        <li>02/01/2025 – 2 – Aplastamiento</li>
                        <li>01/01/2025 – 1 – Debilidad</li>
                        <li>30/12/2024 – 3 – Hipotermia</li>
                    </ul>
                </div>

            </div>
        </div>
    `;
}


function validarBaseMuertos() {
    const plantel = document.getElementById('plantel').value;
    const maternidad = document.getElementById('maternidad').value;
    const fecha = document.getElementById('fechaBase').value;

    const bloque = document.getElementById('bloqueFormulario');
    const mensaje = document.getElementById('mensajeBloqueo');
    const btnGuardar = document.getElementById('btnGuardar');

    if (plantel && maternidad && fecha) {
        bloque.classList.remove('opacity-50', 'pointer-events-none');
        mensaje.classList.add('hidden');
        btnGuardar.classList.remove('opacity-50', 'pointer-events-none');
    } else {
        bloque.classList.add('opacity-50', 'pointer-events-none');
        mensaje.classList.remove('hidden');
        btnGuardar.classList.add('opacity-50', 'pointer-events-none');
    }
}
