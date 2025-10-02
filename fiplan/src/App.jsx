import { useState } from 'react'
import { TransactionsProvider } from './assets/context/TransactionsContext.jsx'
import React from "react";

import TransactionForm from './components/TransactionForm.jsx'
import Sumary from './components/Sumary.jsx'
import TransactionList from './components/TransactionList.jsx'
import Charts from './components/Charts.jsx';

function App() {
  return (
  <TransactionsProvider>
    <div className='min-h-screen bg-gray-100 p-6'>
    <div className='max-w-4xl mx-auto'>
      <header className='mb-6'>
      <h1 className='txt-2xl font-bold'>Controle Financeiro</h1>
      <p className='text-sm text-gray-600'>Entrada, saída, gráficos e sugestões</p>
      </header>
      <TransactionForm/>
      <div className='mt-4'>
      <Sumary/>
      </div>
      <TransactionList/>
      <Charts/>
    </div>
   </div>
  </TransactionsProvider>
    
    
  )
}

export default App
