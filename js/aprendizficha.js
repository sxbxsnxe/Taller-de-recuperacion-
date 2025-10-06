function obtenerAprendices(urlFicha) {
    return fetch(urlFicha)
        .then(response => {
            if (!response.ok) {
                throw new Error('Error al cargar aprendices: ' + response.status);
            }
            return response.json();
        })
        .then(aprendices => {
            return aprendices;
        });
}

function buscarAprendizPorDocumento(aprendices, documento) {
    const juiciosAprendiz = aprendices.filter(ap => 
        ap['Número de Documento'] == documento || 
        ap['Número de Documento'] == parseInt(documento)
    );
    
    if (juiciosAprendiz.length === 0) {
        throw new Error('No se encontró el documento: ' + documento);
    }
    
    const aprendiz = juiciosAprendiz[0];
    const aprobados = juiciosAprendiz.filter(j => 
        j['Juicio de Evaluación'] === 'APROBADO' || 
        j['Juicio de Evaluación'] === 'APROBADO CON OBSERVACIONES'
    ).length;
    
    const pendientes = juiciosAprendiz.filter(j => 
        j['Juicio de Evaluación'] === 'POR EVALUAR'
    ).length;
    
    let estado = 'EN PROCESO';
    if (pendientes === 0 && aprobados > 0) estado = 'COMPLETADO';
    if (aprobados === 0 && pendientes > 0) estado = 'POR EVALUAR';
    
    const juiciosProcesados = juiciosAprendiz.map(j => ({
        competencia: j['Competencia'] || 'No disponible',
        resultado: j['Resultado de Aprendizaje'] || 'No disponible',
        juicio: j['Juicio de Evaluación'] || 'POR EVALUAR',
        fecha: j['Fecha y Hora del Juicio Evaluativo'] || 'No disponible',
        instructor: j['Funcionario que registro el juicio evaluativo'] || 'No registrado'
    }));
    
    return {
        info: {
            nombres: aprendiz['Nombres'] || 'No disponible',
            apellidos: aprendiz['Apellidos'] || 'No disponible'
        },
        estadisticas: { aprobados, pendientes, estado },
        juicios: juiciosProcesados
    };
}