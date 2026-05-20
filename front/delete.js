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

// Función para obtener el valor del select
function getSelectDato() {
    return document.getElementById("select_juego").value;
}

async function llamadoAlGet() {
    //El get no manda body, si quiero mandar parametros lo sumo a la url con el ?
    const response = await fetch('http://localhost:4000/games',{
        method:"GET", //GET, POST, PUT o DELETE
        headers: {
            "Content-Type": "application/json",
          },
    })

    console.log(response)
    //Desarma el json y lo arma como un objeto
    let result = await response.json()
    console.log(result)
}
//Los datos en el post se mandan dentro de un objeto 
async function eliminar(datos) {
    let dato = getSelectDato()
    try{
        let response = await fetch("http://localhost:4000/games",{
            method: "DELETE",
            headers: {
                "Content-Type":"application/json",
            },
            body: JSON.stringify({ id_game: dato })
        })
        let result = await response.text()
        console.log(result)
        alert("Juego eliminado correctamente")
        cargarSelect() // Recargar el select después de eliminar
    }catch(error){
        alert("Hubo un error al eliminar")
    }
}

function eliminarJuego() {
    //Los parametros del objeto se tienen que llamar como los espera el BACKEND
    let datos = {
        id_game: getSelectDato()
    }
    eliminar(datos)
}