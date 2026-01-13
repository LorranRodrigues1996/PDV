import mongoose from 'mongoose';


const CaixaSchema = new mongoose.Schema({
  operador: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vendedor',
    required: true
  },
  abertoEm: {
    type: Date,
    default: Date.now
  },
  fechadoEm: Date,
  valorInicial: {
    type: Number,
    required: true
  },
  valorFinal: Number,
  vendas: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Venda'
  }],
  status: {
    type: String,
    enum: ['aberto', 'fechado'],
    default: 'fechado'
  },
  totaisPorForma: {
  type: Map,
  of: Number
},
fechadoPor: {
  type: mongoose.Schema.Types.ObjectId,
  ref: 'User'
}
})

const Caixa = mongoose.model("Caixa", CaixaSchema);
export default Caixa