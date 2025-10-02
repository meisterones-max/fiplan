import React from 'react'
import { useTransaction } from '../assets/context/TransactionsContext'
import { useMemo } from 'react'

export function useExpensesByCategory() {
    const {transactions} = useTransaction()
    return useMemo (() => {
        return transactions
        .filter(t => t.type === "saida")
        .reduce((acc, t) => {
            const found = acc.find( item=> item.category === t.category)
            if(found){
                found.value += t.value
            } else{
                acc.push({category: t.category, value: t.value})
            }
            return acc
        },[])
    }, [transactions])
}


