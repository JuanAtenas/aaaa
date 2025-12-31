function cargarMaternidad() {
    document.getElementById('contenido').innerHTML = `
        <!-- HEADER MATERNIDAD -->
        <div class="mb-10">
            <h1 class="text-3xl font-semibold text-aasa-blue">
                Maternidad
            </h1>
            <p class="text-gray-500 mt-1">
                Gestión integral del área de maternidad
            </p>
        </div>

        <!-- CARDS -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

            <!-- PARTOS -->
            <div class="card-maternidad" onclick="formularioPartos()">
                <div class="icon bg-blue-100">
                    <i class="fa-solid fa-baby"></i>
                </div>
                <h3>Partos</h3>
                <p>Registro y control de partos</p>
            </div>

            <!-- EDICIÓN PARTO -->
            <div class="card-maternidad" onclick="mostrarDetalle('Edición de parto','Modificación de registros')">
                <div class="icon bg-blue-100">
                    <i class="fa-solid fa-pen"></i>
                </div>
                <h3>Edición de parto</h3>
                <p>Modificación de registros</p>
            </div>

            <!-- PARTOS POR LOTE -->
            <div class="card-maternidad" onclick="mostrarDetalle('Partos por lote','Consulta agrupada por lote')">
                <div class="icon bg-blue-100">
                    <i class="fa-solid fa-layer-group"></i>
                </div>
                <h3>Partos por lote</h3>
                <p>Consulta agrupada por lote</p>
            </div>

            <!-- LISTADO PARTOS -->
            <div class="card-maternidad" onclick="mostrarDetalle('Listado de Partos','Listado general de partos')">
                <div class="icon bg-blue-100">
                    <i class="fa-solid fa-list"></i>
                </div>
                <h3>Listado de Partos</h3>
                <p>Listado general de partos</p>
            </div>

            <!-- MUERTOS (MÓDULO PROPIO) -->
            <div class="card-maternidad" onclick="formularioMuertos()">
                <div class="icon bg-red-100">
                    <i class="fa-solid fa-skull"></i>
                </div>
                <h3>Muertos</h3>
                <p>Registro de mortalidad</p>
            </div>

            <!-- MUERTOS POR LOTE -->
            <div class="card-maternidad" onclick="mostrarDetalle('Muertos por lote','Mortalidad por lote')">
                <div class="icon bg-red-100">
                    <i class="fa-solid fa-layer-group"></i>
                </div>
                <h3>Muertos por lote</h3>
                <p>Mortalidad por lote</p>
            </div>

            <!-- VENTAS -->
            <div class="card-maternidad" onclick="mostrarDetalle('Ventas','Ventas de animales')">
                <div class="icon bg-green-100">
                    <i class="fa-solid fa-cart-shopping"></i>
                </div>
                <h3>Ventas</h3>
                <p>Ventas de animales</p>
            </div>

            <!-- DESTETE -->
            <div class="card-maternidad" onclick="mostrarDetalle('Destete','Proceso de destete')">
                <div class="icon bg-green-100">
                    <i class="fa-solid fa-arrow-up"></i>
                </div>
                <h3>Destete</h3>
                <p>Proceso de destete</p>
            </div>

            <!-- ENVÍO A RECRÍA -->
            <div class="card-maternidad" onclick="mostrarDetalle('Envío a Recría','Traslado a recría')">
                <div class="icon bg-orange-100">
                    <i class="fa-solid fa-truck"></i>
                </div>
                <h3>Envío a Recría</h3>
                <p>Traslado a recría</p>
            </div>

        </div>
    `;
}

function mostrarDetalle(titulo, descripcion) {
    document.getElementById('contenido').innerHTML = `
        <div class="mb-6">
            <button onclick="cargarMaternidad()"
                    class="text-aasa-blue hover:underline text-sm mb-4">
                ← Volver a Maternidad
            </button>

            <h2 class="text-2xl font-semibold text-aasa-blue">
                ${titulo}
            </h2>
            <p class="text-gray-500 mt-1">
                ${descripcion}
            </p>
        </div>

        <div class="bg-white rounded-2xl p-8 shadow">
            Aquí irá el contenido del módulo <b>${titulo}</b>.
        </div>
    `;
}
