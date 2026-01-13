import mongoose from 'mongoose';
import { Schema } from "mongoose";

const movimentacaoSchema = new mongoose.Schema({
  produtoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Produto', required: true },
  tipo: { type: String, enum: ['entrada', 'saida', 'ajuste', 'venda'], required: true },
  quantidade: { type: Number, required: true },
  data: { type: Date, default: Date.now },
  motivo: { type: String },
  observacao: { type: String },
});

const Movimentacao = mongoose.model("Movimentacao", movimentacaoSchema)
export default Movimentacao