import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    nome: {String},
    role: ["Admin", "funcionario"],
    senha: {String}
})

const Usuario = mongoose.model("User", userSchema)
export default Usuario