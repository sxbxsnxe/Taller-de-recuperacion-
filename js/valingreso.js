const CLAVE_ACCESO = "06102025";

function validarCredenciales(usuario, clave) {
    if (clave === CLAVE_ACCESO) {
        guardarSesionUsuario(usuario);
        return true;
    }
    return false;
}

function verificarLogin() {
    return localStorage.getItem('nombreUsuario') !== null;
}

function cerrarSesion() {
    localStorage.removeItem('nombreUsuario');
    window.location.href = 'index.html';
}

function guardarSesionUsuario(usuario) {
    localStorage.setItem('nombreUsuario', usuario);
}

function configurarFormularioLogin() {
    const formularioLogin = document.getElementById('formularioLogin');
    const mensajeError = document.getElementById('mensajeError');
    
    formularioLogin.addEventListener('submit', function(evento) {
        evento.preventDefault();
        
        const usuario = document.getElementById('usuario').value;
        const clave = document.getElementById('clave').value;
        
        if (validarCredenciales(usuario, clave)) {
            window.location.href = 'juicios.html';
        } else {
            mostrarErrorAutenticacion(mensajeError);
        }
    });
}

function mostrarErrorAutenticacion(elementoMensaje) {
    elementoMensaje.textContent = 'Contraseña incorrecta';
    elementoMensaje.style.display = 'block';
}

function configurarInterfazUsuario() {
    const nombreUsuario = localStorage.getItem('nombreUsuario');
    document.getElementById('userName').textContent = nombreUsuario;
    
    document.getElementById('logoutBtn').addEventListener('click', cerrarSesion);
}

if (document.getElementById('formularioLogin')) {
    document.addEventListener('DOMContentLoaded', configurarFormularioLogin);
}

if (document.getElementById('logoutBtn')) {
    document.addEventListener('DOMContentLoaded', configurarInterfazUsuario);
}