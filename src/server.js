import express from "express" // importa função "express" da dependencia express
import dotenv from "dotenv"
import mongoose from "mongoose"

dotenv.config() // busca arquivo .envi na mesma pasta do package

const app = express() // chama função express e armazena seu retornona constante app, assim, cria-se uma API em app
const port = 3000 // declaração de porta local onde a API atenderá

app.use(express.json());

let db;

const connectDB = async () => { // função para conectar-se ao mongo
    try {
        await mongoose.connect(process.env.MONGO_URI)
        db = mongoose.connection.db
        console.log("Conectado ao MongoDB")
    } catch (error) {
        console.log("Erro ao conectar ao MongoDB:", error)
    }
}

connectDB() // chamada de função, conexão de fato

app.post("/:entidade", async (req, res) => {
    try {
        const entidade = req.params.entidade
        const data = req.body

        const result = await db.collection(entidade).insertOne(data)
        
        res.json(data)
    } catch (error) {
       console.log("Erro ao realizar busca:", error)
    }
})

app.get("/", (req, res) => {
    res.json({messagem: "Atenção é necessário informar a rota da requisição"})
})

app.get("/:entidade", async (req, res) => {
    try {
        const entidade = req.params.entidade

        const result = await db.collection(entidade).find().toArray()

        res.json(result)

    } catch (error) {
        console.log("Erro ao realizar busca:", error)
    }
})

app.get("/:entidade/:id", async (req, res) => {
    try {
        const entidade = req.params.entidade
        const id = req.params.id

        const result = await db.collection(entidade).findOne({_id: new mongoose.Types.ObjectId(id)});

        if (!result){
            return res.status(404).json({error: "Id não encontrado"})
        }

        else{
            res.json(result)
        }
    } catch (error) {
        console.log("Erro ao realizar busca:", error)
    }
})

app.put("/:entidade/:id", async (req, res) => {

    try {
        const entidade = req.params.entidade
        const id = req.params.id
        const data = req.body

        const result = await db.collection(entidade).updateOne({ _id: new mongoose.Types.ObjectId(id)}, {$set: data })

        if(result.matchedCount === 0){
            return res.status(404).json({error: "Id não encontrado"})
        }

        else{
            res.json({message: "Documento Atualizado"})
        }  
    } catch (error) {
        console.log("Erro ao realizar inserção", error)
    }
})

app.delete("/:entidade/:id", async (req, res) => {
  try {
    const entidade = req.params.entidade;
    const id = req.params.id;

    const result = await db.collection(entidade).deleteOne({_id: new mongoose.Types.ObjectId(id)});

    if (result.deletedCount === 0) {
      return res.status(404).json({error: "ID não encontrado"});
    }

    else{
        res.json({message: "Documento deletado com sucesso"});
    }

  } catch (error){
    console.log("Erro ao deletar documento:", error);
  }
})

app.listen(port, () => { console.log(`O servidor está rodando na porta ${port}`)}) // 