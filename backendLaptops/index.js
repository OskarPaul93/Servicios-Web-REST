const express = require("express");

const app = express();
const PUERTO = 3001;


app.use(express.json());


app.get("/", (request, response) => {
    response.send("Servidor backendLaptops funcionando correctamente");
});

app.listen(PUERTO, () => {
    console.log("Servidor listo en el puerto: " + PUERTO);
});