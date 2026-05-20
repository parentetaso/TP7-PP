async function get_games() {
    const response = await fetch('http://localhost:4000/games',{ 
        method:"GET",
        headers: {
            "Content-Type": "application/json",
        },
    })
    console.log(response)
    let result = await response.json()
    console.log(result)
    let tabla = document.getElementById("tablaGames")
    tabla.innerHTML = ""
    for(let i = 0; i < result.length; i++){
        tabla.innerHTML += `
            <tr>
                <td>${result[i].id_game}</td> 
                <td>${result[i].game_name}</td>
                <td>${result[i].genre}</td>
            </tr>
        `
    }
    let select = document.getElementById("selectDatos")
    select.innerHTML = ""
    for(let i = 0; i<result.length; i++){
        select.innerHTML += `
            <option value="${result[i].id_game}">
                ${result[i].game_name}
            </option>
        `
    }
    let selectModificar = document.getElementById("selectModificarDatos")
    selectModificar.innerHTML = ""
    for(let i = 0; i < result.length; i++){
        selectModificar.innerHTML += `
            <option value="${result[i].id_game}">
                ${result[i].game_name}
            </option>
        `
    }
}