const express = require("express");

const app = express();
const PUERTO = 3001;


app.use(express.json());


app.post("/laptops", (req, res) => {

    console.log("Objeto recibido del Body:");
    console.log(req.body);

    req.body.id = 100;
    res.send(req.body);

});

app.get("/", (request, response) => {
    response.send("Servidor backendLaptops funcionando correctamente");
});

app.listen(PUERTO, () => {
    console.log("Servidor listo en el puerto: " + PUERTO);
});