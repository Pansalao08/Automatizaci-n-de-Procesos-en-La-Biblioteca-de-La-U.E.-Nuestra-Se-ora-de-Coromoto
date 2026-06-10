// Proyecto: Login y Registro con Almacenamiento Real (LocalStorage)
// Hecho por: Eva Linares

// Funciones para cambiar de vista en la pantalla
function mostrarRegistro() {
    document.getElementById("seccion-login").classList.add("oculto");
    document.getElementById("seccion-registro").classList.remove("oculto");
    document.getElementById("mensaje").innerText = "";
}

function mostrarLogin() {
    document.getElementById("seccion-registro").classList.add("oculto");
    document.getElementById("seccion-login").classList.remove("oculto");
    document.getElementById("mensaje").innerText = "";
}

// ==========================================
// LÓGICA 1: REGISTRAR UN NUEVO USUARIO
// ==========================================
document.getElementById("form-registro").addEventListener("submit", function(evento) {
    evento.preventDefault();

    const nombre = document.getElementById("reg-nombre").value;
    const correo = document.getElementById("reg-correo").value;
    const clave = document.getElementById("reg-clave").value;
    const rol = document.getElementById("reg-rol").value;
    const mensaje = document.getElementById("mensaje");

    // 1. Traemos los usuarios que ya existan guardados en la memoria, si no hay ninguno, empezamos con lista vacía []
    let usuarios = JSON.parse(localStorage.getItem("usuariosBiblioteca")) || [];

    // 2. Validamos si ese correo ya se registró antes
    const existe = usuarios.find(u => u.correo === correo);
    if (existe) {
        mensaje.style.color = "red";
        mensaje.innerText = "Error: Este correo ya está registrado.";
        return; // Detiene el código aquí
    }

    // 3. Guardamos el nuevo usuario en la lista
    usuarios.push({ nombre: nombre, correo: correo, clave: clave, rol: rol });

    // 4. Guardamos la lista actualizada en la memoria del navegador (LocalStorage)
    localStorage.setItem("usuariosBiblioteca", JSON.stringify(usuarios));

    mensaje.style.color = "green";
    mensaje.innerText = "¡Usuario registrado con éxito! Ya puedes iniciar sesión.";
    
    // Limpiamos el formulario de registro y volvemos al login automáticamente
    document.getElementById("form-registro").reset();
    setTimeout(mostrarLogin, 1500); 
});

// ==========================================
// LÓGICA 2: INICIAR SESIÓN (LOGIN)
// ==========================================
document.getElementById("form-login").addEventListener("submit", function(evento) {
    evento.preventDefault();

    const correoInput = document.getElementById("login-correo").value;
    const claveInput = document.getElementById("login-clave").value;
    const mensaje = document.getElementById("mensaje");

    // 1. Buscamos la lista de usuarios guardados en la memoria de la computadora
    let usuarios = JSON.parse(localStorage.getItem("usuariosBiblioteca")) || [];

    // 2. Buscamos si hay algún usuario que coincida con lo escrito
    const usuarioEncontrado = usuarios.find(u => u.correo === correoInput && u.clave === claveInput);

    // 3. Evaluamos el resultado
    if (usuarioEncontrado) {
        mensaje.style.color = "green";
        mensaje.innerText = "¡Acceso concedido! Bienvenido, " + usuarioEncontrado.nombre + " (" + usuarioEncontrado.rol + ")";
    } else {
        mensaje.style.color = "red";
        mensaje.innerText = "Error: El correo o la contraseña no coinciden.";
    }
});