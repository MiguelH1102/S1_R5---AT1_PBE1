const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post(`/login`, (req, res)=>{
    try {
        const {logins}= req.body;
        if(logins.usuario != "Miguel H" || logins.senha != "1234"){
            return res.status(401).json({messamge: `Usuario ou senha incorretos`});
        }
        console.log(`O seu Login está correto! Olá ${logins.usuario}`)
        // o comando const {logins} = req.body vai ler o json que está no body
        // o if vai ver se o login está certo e se não estiver ele vai mandar uma resposta falando que o usuario ou senha estão incorretos.

        res.status(201).json({message: `Sendo processado`});
        
        
    } catch (error) {
        console.error(`Erro` , error)
        res.status(500).json({errorMassage: `error`});
    }
})



app.listen(PORT, ()=>{
    console.log(`Servidor rodando em localhost:${PORT}`);
})