// Función para cargar el select con los juegos
async function cargarSelect() {
    const respuesta = await fetch("http://localhost:4000/games");
    const datos = await respuesta.json();
    console.log(datos);
    
    // Armamos las opciones del select
    let html = "";
    for(let i = 0; i < datos.length; i++) {
        html += "<option value='" + datos[i].id_game + "'>";
        html += datos[i].game_name;
        html += "</option>";
    }
    
    // Mostramos las opciones
    document.getElementById("select_juego").innerHTML = html;
}

// Función para modificar un juego
async function modificarJuego() {
    // Traemos los datos
    let id = document.getElementById("select_juego").value;
    let nombre = document.getElementById("nombre_nuevo").value;
    let genero = document.getElementById("genero_nuevo").value;
    
    // Revisamos que no estén vacíos
    if(nombre == "" || genero == "") {
        alert("Completa todos los campos");
        return;
    }
    
    // Creamos un objeto con los datos
    let datos = {
        id_game: id,
        game_name: nombre,
        genre: genero
    };
    
    // Hacemos la petición PUT al servidor
    const respuesta = await fetch("http://localhost:4000/games", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    });
    
    // Vemos la respuesta
    const mensaje = await respuesta.text();
    console.log(mensaje);
    alert("¡Juego modificado!");
    
    // Limpiamos los inputs
    document.getElementById("nombre_nuevo").value = "";
    document.getElementById("genero_nuevo").value = "";
}