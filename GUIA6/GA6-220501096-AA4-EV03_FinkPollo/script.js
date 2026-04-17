let datos = [];

function mostrar(pantalla) {
    let secciones = document.querySelectorAll('.pantalla');
    secciones.forEach(sec => sec.classList.add('oculto'));

    document.getElementById(pantalla).classList.remove('oculto');
}

function volver() {
    mostrar('inicio');
}

function registrar(id) {
    let valor = document.getElementById(id).value;

    if (valor === "") {
        alert("⚠️ Campo obligatorio");
        return;
    }

    datos.push(valor);

    alert("✅ Registro guardado correctamente");

    document.getElementById(id).value = "";
}

function verDatos() {
    if (datos.length === 0) {
        alert("No hay datos registrados");
    } else {
        alert("Datos registrados: " + datos.join(", "));
    }
}