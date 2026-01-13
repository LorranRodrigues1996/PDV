import Vendedores from "../model/Vendedor.js";

const addVendedor = async (req, res) => {
    console.log("Enrou na função addVendedor()")
    const {
        nome,
    } = req.body;

    try {
        const novoVendedor = new Vendedores({
            nome,
        })

        await novoVendedor.save()
        res.json({success: true, vendedor: novoVendedor})
        console.log("Vendedor cadastrado com sucesso")
    } catch (error) {
        console.log("Erro ao cadastrar novo vendedor ", error)
        console.log(error)
    }
}

const listVendedores = async (req, res) => {
    console.log("Acessou a função listVendedores")
    try {
        const vendedores = await Vendedores.find()
        res.status(200).json({sucess: true, vendedores})
        console.log(vendedores)
    } catch (error) {
        res.status(500).json({sucess: false, message: "Erro ao buscar vendedores", error: error})
        console.log(error)
    }
}

export {
    addVendedor,
    listVendedores,
}