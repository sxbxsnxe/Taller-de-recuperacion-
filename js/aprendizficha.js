function obtenerAprendices(urlFicha) {
    console.log("Obteniendo aprendices desde:", urlFicha);
    
    return fetch(urlFicha)
        .then(response => {
            if (!response.ok) {
                throw new Error('Error al cargar aprendices: ' + response.status);
            }
            return response.json();
        })
        .then(aprendices => {
            console.log("Aprendices obtenidos:", aprendices.length);
            return aprendices;
        });
}

function buscarAprendizPorDocumento(aprendices, documento) {
    console.log("Buscando aprendiz con documento:", documento);
    
    const aprendiz = aprendices.find(ap => 
        ap['Número de Documento'] == documento || 
        ap['Número de Documento'] == parseInt(documento)
    );
    
    if (!aprendiz) throw new Error('No se encontró el documento: ' + documento);
    
    const juiciosAprendiz = aprendices.filter(ap => 
        ap['Número de Documento'] == documento || 
        ap['Número de Documento'] == parseInt(documento)
    );
    
    console.log("Juicios encontrados:", juiciosAprendiz.length);
    
    const aprobados = juiciosAprendiz.filter(j => 
        j['Juicio de Evaluación'] === 'APROBADO' || 
        j['Juicio de Evaluación'] === 'APROBADO CON OBSERVACIONES'
    ).length;
    
    const pendientes = juiciosAprendiz.filter(j => 
        j['Juicio de Evaluación'] === 'POR EVALUAR'
    ).length;
    
    console.log("Aprobados:", aprobados, "Pendientes:", pendientes);
    
    let estado = 'EN PROCESO';
    if (pendientes === 0 && aprobados > 0) estado = 'COMPLETADO';
    if (aprobados === 0 && pendientes > 0) estado = 'POR EVALUAR';
    
    const juiciosProcesados = juiciosAprendiz.map(j => {
        return {
            competencia: j['Competencia'] || 'No disponible',
            resultado: j['Resultado de Aprendizaje'] || 'No disponible',
            juicio: j['Juicio de Evaluación'] || 'POR EVALUAR',
            fecha: j['Fecha y Hora del Juicio Evaluativo'] || 'No disponible',
            instructor: j['Funcionario que registro el juicio evaluativo'] || 'No registrado'
        };
    });
    
    return {
        info: {
            nombres: aprendiz['Nombre'] || 'No disponible',
            apellidos: aprendiz['Apellidos'] || 'No disponible'
        },
        estadisticas: {
            aprobados: aprobados,
            pendientes: pendientes,
            estado: estado
        },
        juicios: juiciosProcesados
    };
}