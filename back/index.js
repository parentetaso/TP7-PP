var express = require('express'); //Tipo de servidor: Express
var bodyParser = require('body-parser'); //Convierte los JSON
var cors = require('cors');
const { realizarQuery } = require('./modulos/mysql');

var app = express(); //Inicializo express
var port = process.env.PORT || 4000; //Ejecuto el servidor en el puerto 4000

// Convierte una petición recibida (POST-GET...) a objeto JSON
app.use(bodyParser.urlencoded({extended:false}));
app.use(bodyParser.json());
app.use(cors());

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
        respuesta = await realizarQuery(`SELECT * FROM Games WHERE id_game=${req.query.id_game}`)
    } else {
        respuesta = await realizarQuery("SELECT * FROM Games");
    }    
    res.send(respuesta);
})


app.post('/games', async (req, res) => {
    console.log(req.body) //Los pedidos post reciben los datos del req.body
    realizarQuery(`
        INSERT INTO Games (id_game, game_name, genre) VALUES
        (${req.body.id_game}, "${req.body.game_name}", "${req.body.genre}");
    `)
    res.send("Juego agregado")
});

app.put('/games', async (req, res) => {
    await realizarQuery(`
        UPDATE Games 
        SET game_name='${req.body.game_name}', 
            genre='${req.body.genre}'
        WHERE id_game=${req.body.id_game}
    `);

    res.send("Juego actualizado");
});

app.delete('/games', async (req, res) => {
    await realizarQuery(`
        DELETE FROM Games WHERE id_game=${req.body.id_game}
    `);

    res.send("Juego eliminado");
});


app.get('/players', async function(req,res){
    let respuesta;
    if (req.query.id != undefined) {
        respuesta = await realizarQuery(`SELECT * FROM Players WHERE id=${req.query.nombre}`)
    } else {
        respuesta = await realizarQuery("SELECT * FROM Players");
    }    
    res.send(respuesta);
})

app.post('/players', async (req, res) => {

    console.log(req.body)
    realizarQuery(`
        INSERT INTO Players (id_player, name, age, country) VALUES
        (${req.body.id_player}, '${req.body.name}', ${req.body.age}, '${req.body.country}')
    `)
    res.send("Jugador agregado")
    
});

app.put('/players', async (req, res) => {
    await realizarQuery(`
        UPDATE Players 
        SET name='${req.body.name}', 
            age=${req.body.age}, 
            country='${req.body.country}'
        WHERE id_player=${req.body.id_player}
    `);

    res.send("Jugador actualizado");
});

app.delete('/players', async (req, res) => {
    await realizarQuery(`
        DELETE FROM Players WHERE id_player=${req.body.id_player}
    `);

    res.send("Jugador eliminado");
});


app.get('/scores', async function(req,res){
    let respuesta;
    if (req.query.id != undefined) {
        respuesta = await realizarQuery(`SELECT * FROM Scores WHERE id=${req.query.id_player}`)
    } else {
        respuesta = await realizarQuery("SELECT * FROM Scores");
    }    
    res.send(respuesta);
})


app.post('/scores', async (req, res) => {
    console.log(req.body)
    realizarQuery(`
        INSERT INTO Scores (id_score, id_player, id_game, score) VALUES
        (${req.body.id_score}, ${req.body.id_player}, ${req.body.id_game}, ${req.body.score})
    `)
    res.send("Score agregado")

});

app.put('/scores', async (req, res) => {
    await realizarQuery(`
        UPDATE Scores 
        SET id_player=${req.body.id_player}, 
            id_game=${req.body.id_game}, 
            score=${req.body.score}
        WHERE id_score=${req.body.id_score}
    `);

    res.send("Score actualizado");
});

app.delete('/scores', async (req, res) => {
    await realizarQuery(`
        DELETE FROM Scores WHERE id_score=${req.body.id_score}
    `);

    res.send("Score eliminado");
});