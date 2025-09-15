const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.use(express.json());

app.post("/soma", (req, res) => {
    try {
    const numeros = req.body.numeros;
  
    if (!numeros){
      res.status(400).send("Inválido");
      
    }
  
   
    const soma = numeros.reduce((total, valor) => {
      if (!isNaN(valor)) {
        return total + parseFloat(valor);
      }
      return total;
    }, 0);
  
    res.status(200).json({ soma: soma });
    
} catch (error) {
    console.log(error);
    res.status(500).json({error});
}
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
