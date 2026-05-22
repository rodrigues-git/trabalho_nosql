import express from "express" // importa função "express" da dependencia express
import dotenv from "dotenv"
import moongose from "mongoose"
import produto from "./produto.js"

dotenv.config() // busca arquivo .envi na mesma pasta do package

const app = express() // chama função express e armazena seu retornona constante app, assim, cria-se uma API em app
const port = 3000 // declaração de porta local onde a API atenderá

app.use(express.json());

const connectDB = async () => { // função para conectar-se ao mongo
    try {
        await moongose.connect(process.env.MONGO_URI)
        console.log("Conectado ao MongoDB")
    } catch (error) {
        console.log("Erro ao conectar ao MongoDB:", error)
    }
}

connectDB() // chamada de função, conexão de fato

app.post("/produtos", async (req, res) => {
    try {
        const novoProduto = await produto.create(req.body)
        res.json(novoProduto)
        console.log("POST RECEBIDO")
    } catch (error) {
        res.send({error: error})
        
    }
})

app.listen(port, () => { console.log(`O servidor está rodando na porta ${port}`)}) // 