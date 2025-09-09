const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post(`/numeros`, (req, res)=>{
    try {
        const {numeros}= req.body;
        let resultado = numeros.num1 + numeros.num2 + numeros.num3;
        console.log(`A soma é de ${resultado}`);
        res.status(201).json({message: `Soma sendo calculada`});
        
        // o comando const {numeros} = req.body vai ler o body que estão os números definidos.
        // o console.log vai falar o total da soma dos três numeros.
    } catch (error) {
        console.error(`Erro` , error)
        res.status(500).json({errorMassage: `error`});
    }
})



app.listen(PORT, ()=>{
    console.log(`Servidor rodando em localhost:${PORT}`);
})