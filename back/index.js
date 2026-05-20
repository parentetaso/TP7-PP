var express = require('express'); //Tipo de servidor: Express
var bodyParser = require('body-parser'); //Convierte los JSON
var cors = require('cors');

var app = express(); //Inicializo express
var port = process.env.PORT || 4000; //Ejecuto el servidor en el puerto 4000

// Convierte una petición recibida (POST-GET...) a objeto JSON
app.use(bodyParser.urlencoded({extended:false}));
app.use(bodyParser.json());
app.use(cors());

// Datos en memoria para simular la base de datos
let games = [
    { id_game: 1, game_name: "The Legend of Zelda", genre: "Adventure" },
    { id_game: 2, game_name: "Super Mario Bros", genre: "Platform" },
    { id_game: 3, game_name: "Call of Duty", genre: "Shooter" }
];

let nextId = 4;

//Pongo el servidor a escuchar
app.listen(port, function(){
    console.log(`Server running in http://localhost:${port}`);
});

app.get('/', function(req, res){
    res.status(200).send({
        message: 'Funciona'
    });
});

/**
 * req = request. en este objeto voy a tener todo lo que reciba del cliente
 * res = response. Voy a responderle al cliente
 */


app.get ('/saludo', async function (req,res) {
res.send({respuesta: "Hola"});
})




app.get('/games', async function(req,res){
    let respuesta;
    if (req.query.id_game != undefined) {
        respuesta = games.filter(g => g.id_game == req.query.id_game);
    } else {
        respuesta = games;
    }    
    res.send(respuesta);
})


app.post('/games', async (req, res) => {
    console.log(req.body);
    const newGame = {
        id_game: parseInt(req.body.id_game) || nextId++,
        game_name: req.body.game_name,
        genre: req.body.genre
    };
    games.push(newGame);
    res.send("Juego agregado");
});

app.put('/games', async (req, res) => {
    const index = games.findIndex(g => g.id_game == req.body.id_game);
    if (index !== -1) {
        games[index] = {
            id_game: req.body.id_game,
            game_name: req.body.game_name,
            genre: req.body.genre
        };
        res.send("Juego actualizado");
    } else {
        res.status(404).send("Juego no encontrado");
    }
});

app.delete('/games', async (req, res) => {
    const index = games.findIndex(g => g.id_game == req.body.id_game);
    if (index !== -1) {
        games.splice(index, 1);
        res.send("Juego eliminado");
    } else {
        res.status(404).send("Juego no encontrado");
    }
});
