import mongoose from "mongoose";


const produtoSchema = new mongoose.Schema({
    nome: String,
    marca: String,
    preco: Number,
    descricao: String,
    categoria: String,
})

export default mongoose.model("produto", produtoSchema)