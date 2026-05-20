async function llamadoAlGet() {
    console.log("HOLA")
    let res = await fetch("http://localhost:4000/games")
    console.log(res)
    const response = await res.json()
    console.log(response)
    let elementosLista = ""
    for (let i = 0; i < response.length; i++) {
        const element = response[i]
        elementosLista += `<li>${element.game_name} - ${element.genre}</li>`
    }
    document.getElementById("listaJuegos").innerHTML = elementosLista
    let nombre = getGame_name()
    console.log("El nombre ingresado es: " + nombre)
}
async function llamadoAlPost(datos) {
    try{
        let response = await fetch("http://localhost:4000/games",{
            method: "POST",
            headers: {
                "Content-type":"application/json",
            },
            body: JSON.stringify(datos)
        })
        console.log(response)
        let result = await response.text()
        console.log(result)
        llamadoAlGet()
    }catch{
        console.log("ERROR")
    }
}

function tomarDatos() {
    let datos = {
        id_game: getId_game(),
        game_name: getGame_name(),
        genre: getGenre(),
    }
    console.log(datos)
    llamadoAlPost(datos)
}