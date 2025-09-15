const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");



app.use(express.json());

app.post("/soma", (req, res) => {
    try {

        const numeros = req.body.numeros;


        if (!numeros) {
            res.status(400).send("Inválido");
        }



        for (let i = 0; i < numeros.length; i++) {
            if (isNaN(numeros[i])) {
                res.status(400).send("Todos os valores devem ser numéricos");

            }
        }


        const soma = numeros.reduce((acumulador, valor) => acumulador + valor, 0);

        res.status(200).json({ soma: soma });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error });
    }

});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});