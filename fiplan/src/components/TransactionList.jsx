import React from 'react'
import { useTransaction } from '../assets/context/TransactionsContext'

const currency = value => new Intl.NumberFormat("pt-BR", {style: "currency", currency: "BRL"}).format(value)
const TransactionList = () => {

    const {transactions ,removeTransaction} = useTransaction()

    if(!transactions || transactions.length === 0) 
        return <div className='p-4'>Nenhuma Transação</div>
  return (
    <div className='p-4 bg-white rounded shadow mt-4 overflow-auto'>
        <table className='w-full'>
         <thead className='text-left text-sm text-gray-500'>
            <tr>
                <th>Data</th>
                <th>Descrição</th>
                <th>Categoria</th>
                <th>Valor</th>
                <th></th>
            </tr>
         </thead>
         <tbody>
            {transactions.map(tx => (
            <tr key={tx.id} className='border-t'>
            <td className='py-2 text-sm'>{tx.date}</td>
            <td className='py-2'>{tx.description}</td>
            <td>{tx.category}</td>
            <td>{tx.type ==="entrada" ? currency(tx.value) : `-${currency(tx.value)}`}</td>
            <td className='py-2 text-right'>
                <button onClick={() => removeTransaction(tx.id)} className='text-red-500'>
                    Remover
                </button>
            </td>

            </tr>
            ))}
         </tbody>
        </table>
    </div>
  )
}

export default TransactionList