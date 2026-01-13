import React, { useEffect, useState } from 'react'
import Select from 'react-select'
import { useCaixa } from '../../context/CaixaContext'
import axios from 'axios'
import Swal from 'sweetalert2'
const PDV = () => {
    const { caixaId, operador, abrirCaixa, fecharCaixa } = useCaixa()
    const [caixaAberto, setCaixaAberto] = useState(!!caixaId)
    const [operadorNome, setOperadorNome] = useState('')
    const [options, setOptions] = useState([])
    const [loading, setLoading] = useState(false)
    const [carrinho, setCarrinho] = useState(() => {
        const salvo = localStorage.getItem('carrinho_pdv')
        return salvo ? JSON.parse(salvo) : []
    })
    const [formaPagamento, setFormaPagamento] = useState('')
    const [vendedores, setVendedores] = useState([])
    const [valor, setValor] = useState("")
    const total = carrinho.reduce((acc, item) => {
        return acc + Number(item.preco) * Number(item.quantidade || 1)
    }, 0)
    const [mensagem, setMensagem] = useState('')
    const [valorRecebido, setValorRecebido] = useState('')
    let troco = 0
    const [ nome, setNome ] = useState('')
    const [vendasDia, setVendasDia] = useState([])
    // 1️⃣ BUSCA OS PRODUTOS
    useEffect(() => {
        const fetchProdutos = async () => {
            try {
                setLoading(true)
                const res = await axios.get('http://localhost:5000/api/produtos', {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                })

                if (res.data.success) {
                    const produtosFormatados = res.data.produtos.map(prod => ({
                        value: prod._id,
                        label: prod.nome,
                        sku: prod.sku,
                        preco: prod.valor
                    }))
                    console.log(produtosFormatados)
                    setOptions(produtosFormatados)
                }
            } catch (err) {
                console.error(err)
            } finally {
                setLoading(false)
            }
        }

        fetchProdutos()
    }, [])
    // 🔹 Carregar carrinho salvo
    useEffect(() => {
        const salvo = localStorage.getItem('carrinho_pdv')
        if (salvo) {
            setCarrinho(JSON.parse(salvo))
        }
    }, [])

    // 🔹 Salvar carrinho sempre que mudar
    useEffect(() => {
        localStorage.setItem('carrinho_pdv', JSON.stringify(carrinho))
    }, [carrinho])
    useEffect(() => {
        const fetchVendedores = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/vendedores", {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                })
                setVendedores(res.data.vendedores)
                console.log(res.data)
            } catch (error) {
                console.log("Erro ao carregar vendedores ", error)
            }
        }
        fetchVendedores()
    }, [])
    // useEffect(() => {
    //   localStorage.removeItem('carrinho_pdv', JSON.stringify(carrinho))
    // }, [carrinho])
    useEffect(() => {
        console.log('Vendas do dia:', vendasDia)
    }, [vendasDia])

    // 2️⃣ FUNÇÃO ÚNICA DE SELEÇÃO
    const handleSelectProduto = (produto) => {
        console.log('Produto selecionado:', produto)
        setCarrinho(prev => {
            const existe = prev.find(item => item.value === produto.value)

            if (existe) {
                return prev.map(item =>
                    item.value === produto.value
                        ? { ...item, quantidade: item.quantidade + 1 }
                        : item
                )
            }

            return [...prev, { ...produto, quantidade: 1 }]
        })
        console.log(carrinho)
    }
    const handleFinalizaVenda = async (e) => {
        e.preventDefault()
        if (!caixaId) {
            setMensagem("Caixa não está aberto.")
            return
        }
        if (!formaPagamento) {
            setMensagem("Selecione uma forma de pagamento.")
            return
        }
        if (parseFloat(valorRecebido) < total) {
            setMensagem("O valor recebido é menor que o total.")
            return
        }
        try {
            const venda = {
                produtos: carrinho.map(p => ({
                    produto: p.value,
                    nome: p.label,
                    quantidade: p.quantidade,
                    preco: p.preco
                })),
                formaPagamento,
                caixaId,
                valorRecebido: parseFloat(valorRecebido),
                operadorNome,
                total,
                troco
            }
            console.log(venda)
            // localStorage.removeItem('carrinho_pdv', JSON.stringify(carrinho))
            const res = await axios.post('http://localhost:5000/api/vendas/finalizar', venda, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            })
            setCarrinho([])
            setValorRecebido('')
        } catch (error) {
            console.log("Erro ao fechar venda ", error)
        }
    }

    const handleAbreCaixa = async (e) => {
        // console.log(operadorNome, valor)
        if (!operadorNome || !valor) return

        try {
            const token = localStorage.getItem('token')
            const res = await axios.post('http://localhost:5000/api/caixa/abrir', {
                operador: operadorNome,
                valorInicial: parseFloat(valor)
            }, {
                headers: { Authorization: `Bearer ${token}` }
            })
            setNome(res.data.caixa.operador.nome)
            abrirCaixa(res.data.caixa._id, operadorNome)
            setCaixaAberto(true)
        } catch (err) {
            console.error('Erro ao abrir caixa:', err)
            alert('Erro ao abrir caixa. Verifique se já não há um caixa aberto para este operador.')
        }
    }
    // console.log("Nome do Vendedor Logado ",nome)
    const confereResumoDoDia = async () => {
        try {
            const obtemVendasDoDia = await axios.get(`http://localhost:5000/api/caixa/resumo/${operadorNome}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })
            setVendasDia(obtemVendasDoDia.data.operador)
        } catch (error) {
            console.log("Error ao fechar caixa ", error)
        }
        const totalDia = vendasDia.reduce((s, v) => s + v.total, 0)
        const html = `
        <div style="max-height:420px; overflow:auto; text-align:left">
        <table style="width:100%; border-collapse: collapse">
            <thead>
            <tr>
                <th>#</th>
                <th>Hora</th>
                <th>Forma de Pagamento</th>
                <th>Valor</th>
            </tr>
            </thead>
            <tbody>
            ${vendasDia.map((v, i) => `
                <tr>
                <td>${i + 1}</td>
                <td>${new Date(v.createdAt).toLocaleTimeString()}</td>
                <td>${v.formaPagamento}</td>
                <td>R$ ${v.total.toFixed(2)}</td>
                </tr>
            `).join('')}
            </tbody>
        </table>
        </div>

        <hr />

        <h3 style="text-align:right">
        Total do dia: <strong>R$ ${totalDia.toFixed(2)}</strong>
        </h3>
    `
        Swal.fire({
            title: 'Fechamento de Caixa',
            html,
            width: '850px',
            showCancelButton: true,
            confirmButtonText: 'Confirmar Fechamento',
            cancelButtonText: 'Cancelar',
            confirmButtonColor: '#2e7d32'
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {

                    const token = localStorage.getItem('token')
                    const res = await axios.post('http://localhost:5000/api/caixa/fechar',
                        {
                            caixa: caixaId,
                        },
                        {
                            headers: { Authorization: `Bearer ${token}` }
                        })
                    // console.log(vendasDia)
                    fecharCaixa()
                    setCaixaAberto(false)
                } catch (error) {
                    console.log("Error ao fechar caixa ", error)
                }
            }
        })
    }

    const handleFecharCaixa = async (e) => {
        e.preventDefault()
        Swal.fire({
            title: "Fechar Caixa!",
            showCancelButton: true,
            confirmButtonText: "Conferir Resumo",
            denyButtonText: `Cancelar`
        }).then(async (result) => {
            if (result.isConfirmed) {
                confereResumoDoDia()
            } else if (result.isDenied) {
                Swal.fire("Changes are not saved", "", "info");
            }
        });
    }
    const alterarQuantidade = (produtoId, delta) => {
        //Verificando se o item já existe no carrinho
        setCarrinho(prev =>
            prev
                .map(item =>
                    item.value === produtoId
                        ? { ...item, quantidade: item.quantidade + delta }
                        : item
                )
                .filter(item => item.quantidade > 0) // remove se zerar
        )
    }
    // 3️⃣ RENDERIZAÇÃO
    return (
        <div >
            {!caixaAberto && (
                <div className="min-h-screen flex flex-col gap-5 px-12 py-12 items-center justify-center bg-black">
                    <select className="w-full
                                    px-4 py-2
                                    border border-gray-300
                                    rounded-lg
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-blue-500
                                    focus:border-blue-500" value={operadorNome} onChange={(e) => setOperadorNome(e.target.value)}>
                        <option value="">Selecione um Vendedor</option>
                        {vendedores.length === 0 && (
                            <option disabled>Carregando vendedores...</option>
                        )}

                        {vendedores.map((vend, index) => (
                            <option key={vend._id} value={vend._id}>{vend.nome}</option>
                        ))}
                    </select>
                    <input className="w-full
                                    px-4 py-2
                                    border border-gray-300
                                    rounded-lg
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-blue-500
                                    focus:border-blue-500" type="number" name="valor" id="valor" placeholder="Informe o valor inicial do caixa" onChange={(e) => setValor(e.target.value)} />
                    <button
                        onClick={handleAbreCaixa}
                        className="
          w-full
          bg-gray-600
          text-white
          py-2
          rounded-lg
          font-semibold
          hover:bg-blue-700
          transition
        "
                    >
                        Abrir Caixa
                    </button>
                </div>
            )}
            {caixaAberto && (
                <>
                    <div className='flex-col justify-end'>
                        <span>Vendedor: <strong>{nome}</strong></span>
                    </div>
                    <Select
                        options={options}
                        isLoading={loading}
                        isSearchable
                        placeholder="Buscar produto..."
                        onChange={handleSelectProduto} />
                    <div className="container mx-auto mt-6 max-w-4xl bg-white shadow rounded-lg p-6">

                        <ul className="space-y-3">
                            {carrinho.map((el, index) => (
                                <li
                                    key={index}
                                    className="flex justify-between items-center border-b pb-2"
                                >
                                    <span>
                                        {el.label} — R$ {el.preco}
                                    </span>

                                    <div className="flex items-center gap-2">
                                        <button
                                            className="px-2 py-1 bg-gray-200 rounded"
                                            onClick={() => alterarQuantidade(el.value, -1)}
                                        >
                                            -
                                        </button>

                                        <span className="font-bold">{el.quantidade}</span>

                                        <button
                                            className="px-2 py-1 bg-gray-200 rounded"
                                            onClick={() => alterarQuantidade(el.value, 1)}
                                        >
                                            +
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-4 text-right text-xl font-bold">
                            Total: R$ {total.toFixed(2)}
                        </div>
                        <div className="formaDePagamento flex gap-14 font-semibold mt-6 space-y-2">
                            <div className="flex gap-4">
                                {['dinheiro', 'debito', 'credito', 'pix'].map(fp => (
                                    <label key={fp} className="flex items-center gap-2">
                                        <input
                                            type="radio"
                                            name="formaPagamento"
                                            value={fp}
                                            checked={formaPagamento === fp}
                                            onChange={(e) => setFormaPagamento(e.target.value)}
                                        />
                                        {fp.toUpperCase()}
                                    </label>
                                ))}
                            </div>

                            {formaPagamento === 'dinheiro' && (
                                <input
                                    type="number"
                                    placeholder="Valor recebido"
                                    onChange={(e) => setValorRecebido(e.target.value)}
                                    className="
                                w-full
                                mt-2
                                px-4 py-2
                                border rounded-lg
                                focus:ring-2 focus:ring-green-400
                            "
                                />
                            )}
                        </div>
                    </div>
                    <button className='bg-green-500 text-white w-full py-2 rounded' onClick={handleFinalizaVenda}>Finalizar Venda</button>
                </>
            )}
            {caixaAberto && (
                <div className="mt-6">
                    <button
                        className="bg-red-700 text-white w-full py-2 rounded"
                        onClick={handleFecharCaixa}
                    >
                        Fechar Caixa
                    </button>
                </div>
            )}
        </div>
    )
}

export default PDV
