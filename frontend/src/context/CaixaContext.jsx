import React, { createContext, useState, useEffect, useContext } from 'react'

const CaixaContext = createContext()

export const CaixaProvider = ({ children }) => {
  const [caixaId, setCaixaId] = useState(null)
  const caixaAberto = Boolean(caixaId)
  const [operador, setOperador] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token'))
useEffect(() => {
  if (!token) {
    setCaixaId(null)
    setOperador(null)
    return
  }

  let empresaId 
  try { 
    const decoded = JSON.parse(atob(token.split('.')[1]))
    empresaId = decoded.empresaId
  } catch {
    return
  }

  const keyCaixa = `caixaId_empresa_${empresaId}` 

  const storedCaixaId = localStorage.getItem(keyCaixa)

  if (storedCaixaId) {
    setCaixaId(storedCaixaId)
  } else {
    setCaixaId(null)
    setOperador(null)
  }
}, [token])

const abrirCaixa = (empresaId, id, operadorNome) => {
  localStorage.setItem(`caixaId_empresa_${empresaId}`, id)

  setCaixaId(empresaId)
  setOperador(operadorNome)
}


  const fecharCaixa = () => {
    localStorage.removeItem('caixaId')
    localStorage.removeItem('caixaOperador')
    setCaixaId(null)
    setOperador(null)
  }

  return (
    <CaixaContext.Provider value={{ caixaId, operador, caixaAberto, abrirCaixa, fecharCaixa }}>
      {children}
    </CaixaContext.Provider>
  )
}

export const useCaixa = () => {
  const context = useContext(CaixaContext)
  if (!context) {
    throw new Error('useCaixa deve ser usado dentro de um CaixaProvider')
  }
  return context
}