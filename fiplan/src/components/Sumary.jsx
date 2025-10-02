import React from 'react'
import { useTransaction } from '../assets/context/TransactionsContext'



const currency = value => new Intl.NumberFormat("pt-BR", {style: "currency", currency: "BRL"}).format(value)

const Sumary = () => {
  const {summary} = useTransaction()
  const {entradas, saidas,saldo} = summary

 
  return (
    <div className='grid grid-cols-3 gap-4'>
      <div className='p-4 bg-green-50 rounded shadow'>
      <div className='text-sm text-gray-500'>Entradas</div>
      <div className='text-xl font-semibold'>{currency(entradas)}</div>
      </div>

      <div className='p-4 grid bg-green-50 rounded shadow'>
      <div className='text-sm text-gray-500'>Saídas</div>
      <div className='text-xl font-semibold'>{currency(saidas)}</div>
      </div>

      <div className='p-4 grid bg-green-50 rounded shadow'>
      <div className='text-sm text-gray-500'>Saldo</div>
      <div className='text-xl font-semibold'>{currency(saldo)}</div>
      </div>
      
    </div>
  )
}

export default Sumary