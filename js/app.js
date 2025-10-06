let fichas = [];
let aprendices = [];

document.addEventListener('DOMContentLoaded', function() {
    console.log("Iniciando aplicación...");
    cargarFichas();
});

function cargarFichas() {
    obtenerFichas().then(fichasCargadas => {
        fichas = fichasCargadas;
        console.log("Fichas cargadas:", fichas);
        
        const selectFicha = document.getElementById('fichaSelect');
        
        fichas.forEach(ficha => {
            const option = document.createElement('option');
            option.value = ficha.codigo;
            option.textContent = ficha.codigo;
            selectFicha.appendChild(option);
        });
        
        selectFicha.addEventListener('change', function() {
            const codigo = this.value;
            if (codigo) {
                cargarAprendicesDeFicha(codigo);
            } else {
                limpiarDatos();
            }
        });
        
    }).catch(error => {
        console.error("Error:", error);
        alert("Error al cargar fichas");
    });
}

function cargarAprendicesDeFicha(codigoFicha) {
    console.log("Cargando aprendices para ficha:", codigoFicha);
    
    const ficha = fichas.find(f => f.codigo == codigoFicha);
    if (!ficha) return;
    
    document.getElementById('programaInput').value = "Cargando...";
    document.getElementById('aprendizSelect').innerHTML = '<option value="">Cargando aprendices...</option>';
    
    obtenerAprendices(ficha.url).then(aprendicesCargados => {
        aprendices = aprendicesCargados;
        console.log("Aprendices cargados:", aprendices.length);
        
        if (aprendices.length > 0) {
            document.getElementById('programaInput').value = aprendices[0]['PROGRAMA'] || 'Programa no disponible';
            
            llenarSelectorAprendices(aprendices);
        }
        
    }).catch(error => {
        console.error("Error:", error);
        document.getElementById('programaInput').value = "Error al cargar";
        document.getElementById('aprendizSelect').innerHTML = '<option value="">Error al cargar</option>';
    });
}

function llenarSelectorAprendices(aprendices) {
    const selectAprendiz = document.getElementById('aprendizSelect');
    selectAprendiz.innerHTML = '<option value="">SELECCIONE APRENDIZ</option>';
    
    const aprendicesUnicos = [];
    const documentosVistos = new Set();
    
    aprendices.forEach(aprendiz => {
        const documento = aprendiz['Número de Documento'];
        if (!documentosVistos.has(documento)) {
            documentosVistos.add(documento);
            aprendicesUnicos.push({
                documento: documento,
                nombres: aprendiz['Nombres'] || '',
                apellidos: aprendiz['Apellidos'] || ''
            });
        }
    });
    
    console.log("Aprendices únicos:", aprendicesUnicos.length);
    
    aprendicesUnicos.forEach(aprendiz => {
        const option = document.createElement('option');
        option.value = aprendiz.documento;
        option.textContent = `${aprendiz.nombres} ${aprendiz.apellidos} (${aprendiz.documento})`;
        selectAprendiz.appendChild(option);
    });
    
    selectAprendiz.addEventListener('change', function() {
        const documento = this.value;
        if (documento) {
            mostrarAprendiz(documento);
        } else {
            limpiarDatosAprendiz();
        }
    });
}

function mostrarAprendiz(documento) {
    console.log("Mostrando aprendiz con documento:", documento);
    
    try {
        const datos = buscarAprendizPorDocumento(aprendices, documento);
        mostrarDatosAprendiz(datos);
    } catch (error) {
        alert("Error: " + error.message);
    }
}

function mostrarDatosAprendiz(datos) {
    document.getElementById('nombresInput').value = datos.info.nombres;
    document.getElementById('apellidosInput').value = datos.info.apellidos;
    document.getElementById('estadoInput').value = datos.estadisticas.estado;
    
    document.getElementById('totalEvaluados').textContent = datos.estadisticas.aprobados;
    document.getElementById('totalPorEvaluar').textContent = datos.estadisticas.pendientes;
    
    const tbody = document.querySelector('#juiciosTable tbody');
    tbody.innerHTML = '';
    
    datos.juicios.forEach(juicio => {
        const fila = document.createElement('tr');
        
        [juicio.competencia, juicio.resultado, juicio.juicio, juicio.fecha, juicio.instructor].forEach(texto => {
            const celda = document.createElement('td');
            celda.textContent = texto;
            if (texto.includes('APROBADO')) celda.style.color = 'green';
            if (texto === 'POR EVALUAR') celda.style.color = 'orange';
            fila.appendChild(celda);
        });
        
        tbody.appendChild(fila);
    });
}

function limpiarDatos() {
    document.getElementById('programaInput').value = '';
    document.getElementById('aprendizSelect').innerHTML = '<option value="">SELECCIONE APRENDIZ</option>';
    limpiarDatosAprendiz();
    aprendices = [];
}

function limpiarDatosAprendiz() {
    document.getElementById('nombresInput').value = '';
    document.getElementById('apellidosInput').value = '';
    document.getElementById('estadoInput').value = '';
    document.getElementById('totalEvaluados').textContent = '0';
    document.getElementById('totalPorEvaluar').textContent = '0';
    
    const tbody = document.querySelector('#juiciosTable tbody');
    tbody.innerHTML = '';
}