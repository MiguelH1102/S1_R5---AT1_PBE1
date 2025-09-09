const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post(`/usuarios`, (req, res)=>{
    try {
        const {usuarios}= req.body;
        console.log(`Olá ${usuarios.nome}, você tem ${usuarios.idade} anos, e seu time favorito é ${usuarios.timeFavorito}`)
        res.status(201).json({messamge: `Usuario criado com sucesso`});
        // o const {usuarios} = req.body vai ler o json onde estão armazenado os usuarios.
        // o console.log vai falar o nome do usuario a idade dele e o tim favorito.
        
        
    } catch (error) {
        console.error(`Erro` , error)
        res.status(500).json({errorMassage: `error`});
    }
})



app.listen(PORT, ()=>{
    console.log(`Servidor rodando em localhost:${PORT}`);
})