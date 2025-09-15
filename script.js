var input = document.getElementById("input");
var boton = document.getElementById("boton");
var lista = document.getElementById("lista");
var mensaje = document.querySelector("p");

// funcion para añadir tareas
function añadirTarea() {
    var texto = input.value;

    //verificar que no esté vacío
    if (texto.trim() === "") {
        alert("Por favor, ingresa una tarea.");
        return;
    }

    //crear elemento de lista
    var item = document.createElement("li");
    item.textContent = texto;

    //añadir evento para eliminar al hacer clic
    item.addEventListener("click", function() {
        item.remove();
        if (lista.children.length === 0) {
            mensaje.style.display = "block"; // mostrar de nuevo si no hay tareas
        }
    });

    //añadir tarea a la lista
    lista.appendChild(item);

    //ocultar mensaje si ya hay tareas
    mensaje.style.display = "none";

    //limpiar input
    input.value = "";
}


// permitir añadir tarea con la tecla Enter
input.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        añadirTarea();
    }
});
