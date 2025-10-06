const URL_FICHAS = 'https://raw.githubusercontent.com/CesarMCuellarCha/apis/refs/heads/main/JUICIOS_ADSO.json';

function obtenerFichas() {
    return fetch(URL_FICHAS)
        .then(response => {
            if (!response.ok) {
                throw new Error('Error al cargar las fichas: ' + response.status);
            }
            return response.json();
        })
        .then(datos => {
            return datos.fichas;
        })
        .catch(error => {
            console.error('Error al obtener fichas:', error);
            throw error;
        });
}