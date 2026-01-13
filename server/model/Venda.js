import mongoose from 'mongoose';

const ProdutoVendaSchema = new mongoose.Schema({
  produto: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Produto',
    required: true
  },
  nome: {
    type: String,
    required: true
  },
  quantidade: {
    type: Number,
    required: true,
    min: 1
  },
  preco: {
    type: Number,
    required: true,
    min: 0
  }
}, { _id: false }) // evita gerar _id para cada produto interno

const VendaSchema = new mongoose.Schema({
  caixa: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Caixa'
  },
  operador: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vendedor'
  },
  produtos: [ProdutoVendaSchema],
  total: Number,
  valorRecebido: Number,
  troco: Number,
  formaPagamento: String,
  criadoEm: {
    type: Date,
    default: Date.now
  }
})

const Venda = mongoose.model("Venda", VendaSchema);
export default Venda