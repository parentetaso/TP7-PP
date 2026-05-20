async function llamadoAlGet() {
    console.log("HOLA")
    let res = await fetch("http://localhost:4000/games") //LLamo al pedido del Back
    console.log(res) //Imprimo en formato JSON
    const response = await res.json() //Desarmo el JSON
    console.log(response) //Imprimo en formato objeto
    let elementosLista = "";
    for (let i=0; i < response.length; i++) {
        const element = response [i];
        elementosLista += '<li>${element.game_name} - ${element.genre}</li>'
    } 
    document.getElementById("listaJuegos").innerHTML = elementosLista

    let nombre = getGame_name()
    console.log("El nombre ingresado es: " + game_name)
}

async function llamadoAlPost(datos) {
    const response = await fetch('http://localhost:4000/games',{
        method:"POST", //GET, POST, PUT o DELETE
        headers: { //Esto va siempre, solo aclaro que va en tipo JSON
            "Content-Type": "application/json",
          },
        body: JSON.stringify(datos) //JSON.stringify convierte de objeto a JSON
    })

    console.log(response) //Imprimo la respuesta en formato JSON
    
    let result = await response.json()//Desarma el json y lo arma como un objeto
    console.log(result)
    
}

function tomarDatos() {
    let datos = {
        "nombre del juego": getGame_name(),
        "género": getGenre(),
    }
    console.log(datos)

    llamadoAlPost(datos)
}
