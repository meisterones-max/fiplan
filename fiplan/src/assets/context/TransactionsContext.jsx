import React, { use } from 'react'
import { createContext, useContext, useState, useEffect, useMemo } from 'react'


const TransactionsContext = createContext()

export function TransactionsProvider({children}) {
    const [transactions, setTransactions] = useState(() => {
        try {
            const raw = localStorage.getItem("transactions_v1")
            return raw ? JSON.parse(raw) : []
        } catch (err) {
            console.error("Erro ao ler localStorage", err)
            return []
        }
    })
    
    useEffect(() =>{
        try {
            localStorage.setItem("transactions_v1", JSON.stringify(transactions))
        } catch (error) {
            console.log("Erro ao salvar no localStorage", error)
        }
    }, [transactions])

    function addTransaction(tx){
        const newTx = {...tx,id: Date.now().toString()}
        setTransactions(prev => [newTx, ...prev])
    }

    function removeTransaction(id){
        setTransactions(prev => prev.filter(t => t.id !== id))
    }

    function updateTransaction(id, updates){
        setTransactions(prev => prev.map(t =>(t.id === id ? {...t, ...updates} : t)))
    }

    const summary = useMemo(() =>{
        const entradas = transactions
        .filter(t => t.type ==="entrada")
        .reduce((acc, t)=> acc + Number(t.value),0)

        const saidas = transactions
        .filter(t => t.type ==="saida")
        .reduce((acc, t)=> acc + Number(t.value),0)
        
        const saldo = entradas -saidas
        return {entradas, saidas, saldo}
    }, [transactions])

    return (
        <TransactionsContext.Provider value = {{transactions, addTransaction , removeTransaction, updateTransaction, summary}}>
            {children}
        </TransactionsContext.Provider>
    )
}

export function useTransaction(){
    const ctx = useContext(TransactionsContext)
    if (!ctx) throw new Error("useTransaction precisa ser usado dentro de um TransactionsProvider")
    return ctx

}