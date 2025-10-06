function ingresar(usuario, clave) {
    const claveCorrecta = "06102025";
    
    console.log("Verificando:", usuario, clave);
    
    if (clave === claveCorrecta) {
        localStorage.setItem('nombreUsuario', usuario);
        console.log("Login exitoso!");
        return true;
    }
    return false;
}

function verificarLogin() {
    return localStorage.getItem('nombreUsuario') !== null;
}

function salir() {
    localStorage.removeItem('nombreUsuario');
    window.location.href = 'index.html';
}

if (document.getElementById('formularioLogin')) {
    document.addEventListener('DOMContentLoaded', function() {
        const formLogin = document.getElementById('formularioLogin');
        const mensajeError = document.getElementById('mensajeError');
        
        formLogin.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const usuario = document.getElementById('usuario').value;
            const clave = document.getElementById('clave').value;
            
            if (ingresar(usuario, clave)) {
                window.location.href = 'juicios.html';
            } else {
                mensajeError.textContent = 'Contraseña incorrecta';
                mensajeError.style.display = 'block';
            }
        });
    });
}

if (document.getElementById('logoutBtn')) {
    document.addEventListener('DOMContentLoaded', function() {
        if (!verificarLogin()) {
            alert('Debe ingresar primero con usuario y contraseña');
            window.location.href = 'index.html';
            return;
        }
        
        const usuario = localStorage.getItem('nombreUsuario');
        document.getElementById('userName').textContent = usuario;
        
        document.getElementById('logoutBtn').addEventListener('click', salir);
    });
}















