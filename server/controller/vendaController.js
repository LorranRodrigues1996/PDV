import mongoose from "mongoose"
import Caixa from "../model/Caixa.js"
import Produtos from "../model/Produto.js"
import Venda from "../model/Venda.js"
import Vendedores from "../model/Vendedor.js"
import Movimentacao from "../model/Movimentacao.js"

const criarVenda = async (req, res) => {
  console.log("Entrou na função criarVenda()")
  try {
    const { produtos, total, valorRecebido, troco, formaPagamento, caixaId, operadorNome } = req.body
    console.log(req.body)

    const caixa = await Caixa.findById(caixaId)
    const operador = await Vendedores.findById(operadorNome)
    // console.log(caixa)
    // console.log(operador)
    //alterando o estoque
    for (const p of produtos) {
      const prod = await Produtos.findById(p.produto)
      if(!prod){
        console.log(`Produto com o ID ${prod._id} não encontrado`)
      }
      await Produtos.findOneAndUpdate(
        {_id: p.produto},
        {$inc: {quantidadeEstoque: -Number(p.quantidade)}},
        {new: true}
      )
      await Movimentacao.create({
        produtoId: p.produto,
        tipo: 'venda',
        quantidade: p.quantidade,
        data: new Date(),
        motivo: '',
        observacao:'Venda Feita no Caixa' 
      })
    }

    // realizando a venda
    Venda.create({ 
      produtos: produtos,
      total: total,
      valorRecebido: valorRecebido,
      troco: troco,
      formaPagamento: formaPagamento,
      caixaId: caixa,
      operador: operadorNome
    })

    console.log("Venda realizada com sucesso gerando DANFE...")
    return res.status(200).json({success: true, message: "Venda realizada com sucesso gerando DANFE..."})
  } catch (err) {
    console.error('Erro ao finalizar venda:', err)
    res.status(500).json({ error: 'Erro interno ao finalizar venda' })
  }
}

export { criarVenda }