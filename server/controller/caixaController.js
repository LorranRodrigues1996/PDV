import Caixa from '../model/Caixa.js'
import Venda from '../model/Venda.js'
import Vendedor from '../model/Vendedor.js'
// import PDFDocument from 'pdfkit'
// import fs from 'fs'

// Abrir caixa: operador é ObjectId, certifique-se que é enviado o id do usuário
const abrirCaixa = async (req, res) => {
  console.log("Entrou na função abrirCaixa()")

  try {
    const { operador, valorInicial } = req.body

    if (!operador || valorInicial === undefined || isNaN(valorInicial)) {
      return res.status(400).json({ error: 'Operador e valor inicial são obrigatórios' })
    }

    // 1️⃣ Verifica se o vendedor existe
    const user = await Vendedor.findById(operador)
    if (!user) {
      return res.status(400).json({ error: 'Operador inválido' })
    }

    // 2️⃣ Verifica se JÁ EXISTE caixa aberto
    const caixaAberto = await Caixa.findOne({
      operador,
      status: 'aberto'
    })

    if (caixaAberto) {
      return res.status(400).json({
        error: 'Já existe um caixa aberto para este operador'
      })
    }

    // 3️⃣ Reabre último caixa fechado (se existir)
    const caixaFechado = await Caixa.findOne({
      operador,
      status: 'fechado'
    }).sort({ fechadoEm: -1 })

    if (caixaFechado) {
      caixaFechado.status = 'aberto'
      caixaFechado.fechadoEm = null
      caixaFechado.valorInicial = valorInicial

      await caixaFechado.save()

      return res.json({
        caixa: await caixaFechado.populate('operador', 'nome')
      })
    }

    // 4️⃣ Cria novo caixa (COM STATUS)
    const novoCaixa = await Caixa.create({
      operador,
      valorInicial,
      status: 'aberto',
      abertoEm: new Date()
    })

    const caixaPopulado = await Caixa.findById(novoCaixa._id)
      .populate('operador', 'nome')

    return res.json({ caixa: caixaPopulado })

  } catch (err) {
    console.error('Erro real ao abrir caixa:', err.message)
    return res.status(500).json({ error: err.message })
  }
}
const pegaVendasVendedor = async (req, res) => {
    console.log("Encontrou a função pegaVendasVendedor()")
  try {
    const { operadorNome } = req.params;
    const pegaVendaPorOperador = await Venda.find({
      operador: operadorNome
    })
    console.log(pegaVendaPorOperador)
    return res.status(200).json({
      success: true,
      operador: pegaVendaPorOperador
    })
  } catch (err) {
    console.error('Erro ao fechar caixa:', err.message)
    return res.status(500).json({ error: err.message })
  }
}
const fecharCaixa = async (req, res) => {
  console.log("Encontrou a função fecharCaixa()")
  try {
    const { caixa } = req.body;
    const caixaId = await Caixa.findByIdAndUpdate({ _id: caixa }, { status: 'fechado' })
    // console.log(caixaId)
    return res.status(200).json({ success: true, caixa: caixaId })
  } catch (err) {
    console.error('Erro ao fechar caixa:', err.message)
    return res.status(500).json({ error: err.message })
  }
  
}

export {
    abrirCaixa,
    fecharCaixa,
    pegaVendasVendedor
}