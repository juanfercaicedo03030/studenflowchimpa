var materias = [];
var tareas = [];
var materiaEditando = -1;
var fechaMes = new Date();
var fechaSeleccionada = new Date();

function cargarDatos() {
    if (localStorage.getItem("sf_materias") != null) materias = JSON.parse(localStorage.getItem("sf_materias"));
    if (localStorage.getItem("sf_tareas") != null) tareas = JSON.parse(localStorage.getItem("sf_tareas"));
    mostrarMaterias();
    mostrarTareas();
    actualizarMateriasTarea();
    mostrarCalendario();
}

function guardarDatos() {
    localStorage.setItem("sf_materias", JSON.stringify(materias));
    localStorage.setItem("sf_tareas", JSON.stringify(tareas));
}

function cambiarSeccion(nombre, boton) {
    var secciones = document.getElementsByClassName("seccion");
    var botones = document.getElementsByClassName("opcion-menu");
    for (var i = 0; i < secciones.length; i++) secciones[i].classList.add("oculto");
    for (var j = 0; j < botones.length; j++) botones[j].classList.remove("activa");
    document.getElementById("seccion-" + nombre).classList.remove("oculto");
    boton.classList.add("activa");
    if (nombre == "calendario") mostrarCalendario();
}

function mostrarMenu() {
    document.getElementById("barraLateral").classList.toggle("abierta");
}

function mostrarFormularioMateria() {
    document.getElementById("nombreMateria").focus();
}

function guardarMateria() {
    var nombre = document.getElementById("nombreMateria").value.trim();
    var codigo = document.getElementById("codigoMateria").value.trim();
    var color = document.getElementById("colorMateria").value;
    if (nombre == "" || codigo == "") {
        alert("Escribe el nombre y el código de la materia.");
        return;
    }
    if (materiaEditando == -1) {
        materias.push({nombre:nombre, codigo:codigo, color:color});
    } else {
        materias[materiaEditando].nombre = nombre;
        materias[materiaEditando].codigo = codigo;
        materias[materiaEditando].color = color;
        materiaEditando = -1;
    }
    cancelarMateria();
    guardarDatos();
    mostrarMaterias();
    actualizarMateriasTarea();
    mostrarTareas();
}

function cancelarMateria() {
    document.getElementById("nombreMateria").value = "";
    document.getElementById("codigoMateria").value = "";
    document.getElementById("colorMateria").value = "#168c78";
    document.getElementById("tituloFormularioMateria").innerHTML = "Nueva materia";
    materiaEditando = -1;
}

function mostrarMaterias() {
    var tabla = document.getElementById("tablaMaterias");
    var buscar = document.getElementById("buscarMateria").value.toLowerCase();
    tabla.innerHTML = "";
    var cantidad = 0;
    for (var i = 0; i < materias.length; i++) {
        if (materias[i].nombre.toLowerCase().includes(buscar) || materias[i].codigo.toLowerCase().includes(buscar)) {
            tabla.innerHTML += "<tr><td><strong>" + materias[i].nombre + "</strong></td><td>" + materias[i].codigo +
                "</td><td><span class='muestra-color' style='background:" + materias[i].color + "'></span></td><td><div class='acciones-tabla'>" +
                "<button class='boton-tabla' onclick='editarMateria(" + i + ")'>Editar</button>" +
                "<button class='boton-tabla eliminar' onclick='eliminarMateria(" + i + ")'>Eliminar</button></div></td></tr>";
            cantidad++;
        }
    }
    document.getElementById("vacioMaterias").style.display = cantidad == 0 ? "block" : "none";
}

function editarMateria(posicion) {
    materiaEditando = posicion;
    document.getElementById("nombreMateria").value = materias[posicion].nombre;
    document.getElementById("codigoMateria").value = materias[posicion].codigo;
    document.getElementById("colorMateria").value = materias[posicion].color;
    document.getElementById("tituloFormularioMateria").innerHTML = "Editar materia";
    window.scrollTo(0, 0);
}

function eliminarMateria(posicion) {
    if (confirm("¿Quieres eliminar esta materia?")) {
        materias.splice(posicion, 1);
        guardarDatos();
        mostrarMaterias();
        actualizarMateriasTarea();
        mostrarTareas();
    }
}

function actualizarMateriasTarea() {
    var select = document.getElementById("materiaTarea");
    select.innerHTML = "<option value=''>Selecciona una materia</option>";
    for (var i = 0; i < materias.length; i++) {
        select.innerHTML += "<option value='" + materias[i].nombre + "'>" + materias[i].nombre + "</option>";
    }
}

function mostrarFormularioTarea() {
    document.getElementById("nombreTarea").focus();
}

function guardarTarea() {
    var nombre = document.getElementById("nombreTarea").value.trim();
    var materia = document.getElementById("materiaTarea").value;
    var fecha = document.getElementById("fechaTarea").value;
    var descripcion = document.getElementById("descripcionTarea").value.trim();
    if (nombre == "" || materia == "" || fecha == "") {
        alert("Completa el nombre, la materia y la fecha de entrega.");
        return;
    }
    tareas.push({nombre:nombre, materia:materia, fecha:fecha, descripcion:descripcion, completada:false});
    limpiarFormularioTarea();
    guardarDatos();
    mostrarTareas();
    mostrarCalendario();
}

function limpiarFormularioTarea() {
    document.getElementById("nombreTarea").value = "";
    document.getElementById("materiaTarea").value = "";
    document.getElementById("fechaTarea").value = "";
    document.getElementById("descripcionTarea").value = "";
}

function colorMateria(nombre) {
    for (var i = 0; i < materias.length; i++) {
        if (materias[i].nombre == nombre) return materias[i].color;
    }
    return "#168c78";
}

function mostrarTareas() {
    var tabla = document.getElementById("tablaTareas");
    var buscar = document.getElementById("buscarTarea").value.toLowerCase();
    tabla.innerHTML = "";
    var cantidad = 0;
    for (var i = 0; i < tareas.length; i++) {
        if (tareas[i].nombre.toLowerCase().includes(buscar) || tareas[i].materia.toLowerCase().includes(buscar)) {
            var estado = tareas[i].completada ? "<span class='estado-listo'>Completada</span>" : "<span class='estado-pendiente'>Pendiente</span>";
            var color = colorMateria(tareas[i].materia);
            tabla.innerHTML += "<tr><td><strong>" + tareas[i].nombre + "</strong></td><td><span class='etiqueta-materia' style='background:" + color + "20;color:" + color + "'>" + tareas[i].materia +
                "</span></td><td>" + tareas[i].fecha + "</td><td>" + estado + "</td><td><div class='acciones-tabla'>" +
                "<button class='boton-tabla' onclick='cambiarEstadoTarea(" + i + ")'>" + (tareas[i].completada ? "Pendiente" : "Completar") + "</button>" +
                "<button class='boton-tabla eliminar' onclick='eliminarTarea(" + i + ")'>Eliminar</button></div></td></tr>";
            cantidad++;
        }
    }
    document.getElementById("vacioTareas").style.display = cantidad == 0 ? "block" : "none";
}

function cambiarEstadoTarea(posicion) {
    tareas[posicion].completada = !tareas[posicion].completada;
    guardarDatos();
    mostrarTareas();
}

function eliminarTarea(posicion) {
    tareas.splice(posicion, 1);
    guardarDatos();
    mostrarTareas();
    mostrarCalendario();
}

function cambiarMes(cantidad) {
    fechaMes.setMonth(fechaMes.getMonth() + cantidad);
    mostrarCalendario();
}

function fechaTexto(fecha) {
    return fecha.getFullYear() + "-" + String(fecha.getMonth()+1).padStart(2,"0") + "-" + String(fecha.getDate()).padStart(2,"0");
}

function mostrarCalendario() {
    var calendario = document.getElementById("calendario");
    if (calendario == null) return;
    var meses = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
    var dias = ["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"];
    var anio = fechaMes.getFullYear();
    var mes = fechaMes.getMonth();
    var primero = new Date(anio, mes, 1).getDay();
    var total = new Date(anio, mes+1, 0).getDate();
    document.getElementById("mesAnio").innerHTML = meses[mes] + " " + anio;
    calendario.innerHTML = "";
    for (var i = 0; i < dias.length; i++) calendario.innerHTML += "<div class='nombre-dia'>" + dias[i] + "</div>";
    for (var e = 0; e < primero; e++) calendario.innerHTML += "<div></div>";
    for (var d = 1; d <= total; d++) {
        var fecha = fechaTexto(new Date(anio, mes, d));
        var clase = "dia";
        if (fecha == fechaTexto(new Date())) clase += " hoy";
        if (fecha == fechaTexto(fechaSeleccionada)) clase += " seleccionado";
        for (var t = 0; t < tareas.length; t++) {
            if (tareas[t].fecha == fecha) clase += " con-tareas";
        }
        calendario.innerHTML += "<div class='" + clase + "' onclick='seleccionarFecha(" + anio + "," + mes + "," + d + ")'>" + d + "</div>";
    }
    mostrarTareasDia();
}

function seleccionarFecha(anio, mes, dia) {
    fechaSeleccionada = new Date(anio, mes, dia);
    mostrarCalendario();
}

function mostrarTareasDia() {
    var fecha = fechaTexto(fechaSeleccionada);
    document.getElementById("fechaElegidaTexto").innerHTML = "Fecha: " + fecha;
    var lista = document.getElementById("tareasDia");
    lista.innerHTML = "";
    var cantidad = 0;
    for (var i = 0; i < tareas.length; i++) {
        if (tareas[i].fecha == fecha) {
            lista.innerHTML += "<div class='actividad-dia' style='border-left-color:" + colorMateria(tareas[i].materia) + "'><strong>" + tareas[i].nombre +
                "</strong><small>" + tareas[i].materia + " · " + (tareas[i].completada ? "Completada" : "Pendiente") + "</small></div>";
            cantidad++;
        }
    }
    if (cantidad == 0) lista.innerHTML = "<p class='mensaje-vacio' style='display:block'>No hay tareas para este día.</p>";
}

function buscarGeneral() {
    var texto = document.getElementById("busquedaGeneral").value.toLowerCase();
    if (texto == "") return;
    cambiarSeccion("tareas", document.getElementsByClassName("opcion-menu")[1]);
    document.getElementById("buscarTarea").value = texto;
    mostrarTareas();
}

cargarDatos();
