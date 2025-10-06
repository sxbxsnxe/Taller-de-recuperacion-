let listaFichas = [];
let listaAprendices = [];

document.addEventListener('DOMContentLoaded', function() {
    if (!verificarLogin()) {
        alert('Debe ingresar primero con usuario y contraseña');
        window.location.href = 'index.html';
        return;
    }
    inicializarAplicacion();
});

function inicializarAplicacion() {
    cargarListaFichas();
}

function cargarListaFichas() {
    obtenerFichas().then(fichasObtenidas => {
        listaFichas = fichasObtenidas;
        const selectorFicha = document.getElementById('fichaSelect');
        
        selectorFicha.innerHTML = '<option value="">SELECCIONE FICHA</option>';
        
        listaFichas.forEach(ficha => {
            const opcion = document.createElement('option');
            opcion.value = ficha.codigo;
            opcion.textContent = ficha.codigo;
            selectorFicha.appendChild(opcion);
        });
        
        selectorFicha.addEventListener('change', manejarCambioFicha);
        
    }).catch(error => {
        document.getElementById('fichaSelect').innerHTML = '<option value="">Error en carga</option>';
    });
}

function manejarCambioFicha() {
    const codigoFicha = this.value;
    if (codigoFicha) {
        obtenerAprendicesFicha(codigoFicha);
    } else {
        resetearInterfaz();
    }
}

function obtenerAprendicesFicha(codigoFicha) {
    const fichaSeleccionada = listaFichas.find(f => f.codigo == codigoFicha);
    if (!fichaSeleccionada) return;
    
    mostrarEstadoCarga();
    
    obtenerAprendices(fichaSeleccionada.url).then(aprendicesObtenidos => {
        listaAprendices = aprendicesObtenidos;
        
        if (listaAprendices.length > 0) {
            actualizarPrograma(listaAprendices[0]['PROGRAMA']);
            poblarSelectorAprendices(listaAprendices);
        }
        
    }).catch(error => {
        mostrarErrorCarga();
    });
}

function mostrarEstadoCarga() {
    document.getElementById('programaInput').value = "Cargando...";
    document.getElementById('aprendizSelect').innerHTML = '<option value="">Cargando datos...</option>';
}

function mostrarErrorCarga() {
    document.getElementById('programaInput').value = "Error en carga";
    document.getElementById('aprendizSelect').innerHTML = '<option value="">Error en datos</option>';
}

function actualizarPrograma(nombrePrograma) {
    document.getElementById('programaInput').value = nombrePrograma || 'Programa no disponible';
}

function poblarSelectorAprendices(aprendices) {
    const selectorAprendiz = document.getElementById('aprendizSelect');
    selectorAprendiz.innerHTML = '<option value="">SELECCIONE APRENDIZ</option>';
    
    const aprendicesFiltrados = filtrarAprendicesUnicos(aprendices);
    
    aprendicesFiltrados.forEach(aprendiz => {
        const opcion = document.createElement('option');
        opcion.value = aprendiz.documento;
        opcion.textContent = `${aprendiz.nombres} ${aprendiz.apellidos} (${aprendiz.documento})`;
        selectorAprendiz.appendChild(opcion);
    });
    
    selectorAprendiz.addEventListener('change', manejarSeleccionAprendiz);
}

function filtrarAprendicesUnicos(aprendices) {
    const aprendicesUnicos = [];
    const documentosRegistrados = new Set();
    
    aprendices.forEach(aprendiz => {
        const documento = aprendiz['Número de Documento'];
        if (!documentosRegistrados.has(documento)) {
            documentosRegistrados.add(documento);
            aprendicesUnicos.push({
                documento: documento,
                nombres: aprendiz['Nombres'] || '',
                apellidos: aprendiz['Apellidos'] || ''
            });
        }
    });
    
    return aprendicesUnicos;
}

function manejarSeleccionAprendiz() {
    const documentoAprendiz = this.value;
    if (documentoAprendiz) {
        visualizarDatosAprendiz(documentoAprendiz);
    } else {
        limpiarDatosAprendiz();
    }
}

function visualizarDatosAprendiz(documento) {
    try {
        const datosAprendiz = buscarAprendizPorDocumento(listaAprendices, documento);
        mostrarInformacionAprendiz(datosAprendiz);
    } catch (error) {
        alert("Error: " + error.message);
    }
}

function mostrarInformacionAprendiz(datos) {
    document.getElementById('nombresInput').value = datos.info.nombres;
    document.getElementById('apellidosInput').value = datos.info.apellidos;
    document.getElementById('estadoInput').value = datos.estadisticas.estado;
    
    document.getElementById('totalEvaluados').textContent = datos.estadisticas.aprobados;
    document.getElementById('totalPorEvaluar').textContent = datos.estadisticas.pendientes;
    
    const tablaCuerpo = document.querySelector('#juiciosTable tbody');
    tablaCuerpo.innerHTML = '';
    
    datos.juicios.forEach(juicio => {
        const fila = crearFilaJuicio(juicio);
        tablaCuerpo.appendChild(fila);
    });
}

function crearFilaJuicio(juicio) {
    const fila = document.createElement('tr');
    
    const campos = [juicio.competencia, juicio.resultado, juicio.juicio, juicio.fecha, juicio.instructor];
    
    campos.forEach(texto => {
        const celda = document.createElement('td');
        celda.textContent = texto;
        if (texto.includes('APROBADO')) celda.style.color = 'green';
        if (texto === 'POR EVALUAR') celda.style.color = 'orange';
        fila.appendChild(celda);
    });
    
    return fila;
}

function resetearInterfaz() {
    document.getElementById('programaInput').value = '';
    document.getElementById('aprendizSelect').innerHTML = '<option value="">SELECCIONE APRENDIZ</option>';
    limpiarDatosAprendiz();
    listaAprendices = [];
}

function limpiarDatosAprendiz() {
    document.getElementById('nombresInput').value = '';
    document.getElementById('apellidosInput').value = '';
    document.getElementById('estadoInput').value = '';
    document.getElementById('totalEvaluados').textContent = '0';
    document.getElementById('totalPorEvaluar').textContent = '0';
    
    const tablaCuerpo = document.querySelector('#juiciosTable tbody');
    tablaCuerpo.innerHTML = '';
}