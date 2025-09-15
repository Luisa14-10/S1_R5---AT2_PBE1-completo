const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");



app.use(express.json()); 

app.post("/usuarios/novo", (req, res) => {
    try {
        
        const { nome, email, senha } = req.body;
      
       
        if (!nome || nome.length < 3) {
        return res.status(400).send("Nome deve ter no mínimo 3 caracteres");
        }
        if (!email || !email.includes("@")) {
           res.status(400).send("Email inválido");
        }
        if (!senha || senha.length < 4) {
           res.status(400).send("Senha deve ter no mínimo 4 caracteres");
        }
        let usuarios = [];

      if(!fs.existsSync("usuarios.json")){
        usuarios.push({nome, email, senha});
    console.log((usuarios));
    
          fs.writeFileSync("usuarios.json",JSON.stringify(usuarios), "utf8");

      }else{
        usuarios = JSON.parse(fs.readFileSync("usuarios.json"));
        usuarios.push({nome, email, senha});
        fs.writeFileSync("usuarios.json",JSON.stringify(usuarios), "utf8");
      }
        res.status(201).send("Usuário cadastrado com sucesso!");

    } catch (error) {
         console.log(error);
    res.status(500).json({error});
    }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});