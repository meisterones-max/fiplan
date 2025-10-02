import React from 'react'
import { useState } from 'react'
import { useTransaction } from '../assets/context/TransactionsContext'


const TransactionForm = () => {

  const {addTransaction} = useTransaction()
  const [type,setType] = useState("entrada");
  const [description, setDescription] = useState("");
  const [value, setValue] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0,10));
  
  function handleSubmit(e){

    e.preventDefault()
    const val = parseFloat(value)
    if(!description || isNaN(val) || val <= 0){
      alert("Preencha todos os campos")
    return
  }

    addTransaction({type, 
      description, 
      value: val, 
      category: category || (type ==="saida" ? "Despesa" : "Receita"),
      date})
    
    setType("entrada")
    setDescription("")
    setValue("")
    setCategory("")
    setDate(new Date().toISOString().slice(0,10))
  }

  return (
    <form onSubmit={handleSubmit}
    className='p-4 border bg-white rounded-2xl shadow'>
      <div className='flex gap-2'>
      <select
      className='border p-2 rounded'
      value={type} 
      onChange= {e => setType(e.target.value)}>
      <option value="entrada">Entrada</option>
      <option value="saida">Saída</option>
      </select>

      <input placeholder='Descrição'
      value={description} 
      onChange={e => setDescription(e.target.value)}
      className='flex-1 border p-2 rounded'/>
      
      <input 
      placeholder='Valor'
      type="number"
      step="0.01"
      value={value}
      onChange={e => setValue(e.target.value)}
      className='w-32 border p-2 rounded' />

    </div>

    <div className='flex gap-2 mt-2'>
      {/* <input placeholder='Categoria'
      value={category}
      onChange={e => setCategory(e.target.value)}
      className='flex-1 border p-2 rounded' /> */}
    
  
    <input type="date"
      value={date} 
      onChange={e => setDate(e.target.value)}
      className='border p-2 rounded'/>

    <button className = "bg-blue-600 text-white px-4 py-2 rounded"
    type='submit'>Adicionar</button>

    </div>
    </form>
  )
}

export default TransactionForm