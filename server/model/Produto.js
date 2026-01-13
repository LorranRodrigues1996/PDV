import mongoose from 'mongoose';

const produtoSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  sku: { type: String, unique: true },
  precoCusto: { type: Number, default: 0 },
  precoVenda: { type: Number, default: 0 },
  quantidadeMinima: { type: Number, default: 0 },
  quantidadeEstoque: { type: Number, default: 0 },
  ativo: { type: Boolean, default: true }
});

const Produtos = mongoose.model("Produto", produtoSchema)
export default Produtos