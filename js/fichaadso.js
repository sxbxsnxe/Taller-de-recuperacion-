function obtenerFichas() {
    const urlFichas = 'https://raw.githubusercontent.com/CesarMCuellarCha/apis/refs/heads/main/JUICIOS_ADSO.json';
    
    console.log("Obteniendo fichas desde:", urlFichas);
    
    return fetch(urlFichas)
        .then(response => {
            if (!response.ok) {
                throw new Error('Error al cargar las fichas: ' + response.status);
            }
            return response.json(); 
        })
        .then(datos => {
            console.log("Fichas obtenidas:", datos.fichas);
            return datos.fichas;
        })
        .catch(error => {
            console.error('Error al obtener fichas:', error);
            throw error;
        });
}