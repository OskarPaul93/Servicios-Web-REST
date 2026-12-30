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

// Servicio GET: Recuperar todas las laptops
app.get("/laptops", (req, res) => {

    const laptops = [
        {
            id: 1,
            marca: "Lenovo",
            procesador: "Intel core i5",
            memoria: "16 GB",
            disco: "1 TB"
        },
        {
            id: 2,
            marca: "HP",
            procesador: "Intel core i7",
            memoria: "8 GB",
            disco: "512 GB SSD"
        },
        {
            id: 3,
            marca: "Dell",
            procesador: "Intel core i9",
            memoria: "32 GB",
            disco: "1 TB SSD"
        },
        {
            id: 4,
            marca: "Asus",
            procesador: "AMD Ryzen 5",
            memoria: "16 GB",
            disco: "512 GB SSD"
        },
        {
            id: 5,
            marca: "Acer",
            procesador: "Intel core i3",
            memoria: "8 GB",
            disco: "256 GB SSD"
        }
    ];

    res.send(laptops);

});

// Servicio PUT: Actualizar una laptop
app.put("/laptops/:idParam", (req, res) => {

    const id = req.params.idParam
    console.log("ID recibido por URL:", id);

    res.send(req.body);

});

// Servicio DELETE: Eliminar una laptop
app.delete("/laptops/:id", (req, res) => {

    const id =req.params.id
    console.log("ID recibido para eliminar:", id);


    res.send();

});

app.get("/", (request, response) => {
    response.send("Servidor backendLaptops funcionando correctamente");
});

app.listen(PUERTO, () => {
    console.log("Servidor listo en el puerto: " + PUERTO);
});