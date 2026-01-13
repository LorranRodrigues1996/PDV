import mongoose from 'mongoose';


const vendedorSchema = new mongoose.Schema({
    nome: {type: String, required: true},
})

const Vendedores = mongoose.model("Vendedor", vendedorSchema)
export default Vendedores