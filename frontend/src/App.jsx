import { useState } from 'react'
import SearchableDropdown from './components/search/SearchInput';
import { CaixaProvider } from './context/CaixaContext'
import './App.css'

function App() {

  return (
    <CaixaProvider>
      <SearchableDropdown />
    </CaixaProvider>
  )
}

export default App
