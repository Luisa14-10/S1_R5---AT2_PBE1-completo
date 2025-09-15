const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.use(express.json()); 

app.post("/alunos/notas", (req, res) => {
    try {
        const nome = req.body.nome;
        const notas = req.body.notas;
      
       
        if (!nome || !notas) {
          res.status(400).send("Informe nome e notas");          
        };
              
        let soma = 0;
        for (let i = 0; i < notas.length; i++) {
          soma = soma + notas[i];
        };

        const media = soma / notas.length;
             
        let status = "REPROVADO";
        if (media >= 6) {
          status = "APROVADO";
        };

       res.status(200).json({ nome: nome, media: media, status: status });

    } catch (error) {
        console.log(error);
    res.status(500).json({error});
    };
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
