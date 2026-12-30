const express = require("express");

const app = express();
const PUERTO = 3001;


//Para todas las peticiones
app.use(express.json());


app.post("/laptops", (req, res) => {

    console.log("Objeto recibido del Body:");
    console.log(req.body);

    req.body.id = 100;
    res.send(req.body);

});


// Servicio GET: Recuperar una laptop por ID
app.get("/laptops/:id", (req, res) => {

    const id = req.params.id;

    const laptop = {
        id: id,
        marca: "HP",
        procesador: "Intel core i7",
        memoria: "16 GB",
        disco: "512 GB SSD"
    };

    res.send(laptop);

});

app.get("/", (request, response) => {
    response.send("Servidor backendLaptops funcionando correctamente");
});

app.listen(PUERTO, () => {
    console.log("Servidor listo en el puerto: " + PUERTO);
});