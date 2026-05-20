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
        llamadoAlGet()
    }catch(error){
        return("Hubo un error")
    }
}

function tomarDatos() {
    //Los parametros del objeto se tienen que llamar como los espera el BACKEND
    let datos = {
        id_game: getId_game()
    }
    eliminar(datos)
}