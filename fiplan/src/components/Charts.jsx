import React, { use } from 'react'
import {useExpensesByCategory} from '../hooks/useExpensesByCategory'
import { Pie, PieChart, Cell, Tooltip, Legend } from 'recharts';

const colors = ['#0088FE' , '#00C49F' , '#FFBB28', '#FF8042', '#A020F0', '#FF1493']
const Charts = () => {

    const data = useExpensesByCategory()

    if(!data || data.length === 0){
        return <div className='p-4'>Nenhuma despesa cadastrada</div>
    }

  return (
    <div className='p-4 bg-white rounded shadow mt-4 flex flex-col items-center'>
        <h2 className='font-bold mb-4'>Distribuição de Gastos por Categoria</h2>
        <PieChart width={500} height={400}>
            <Pie
            data={data}
            cx={'50%'}
            cy={'50%'}
            labelLine = {false}
            outerRadius={125}
            dataKey={'value'}
            nameKey={'category'}
            label = {({name,percent}) => `${name}: ${(percent *100).toFixed(0)}%`}
            >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]}/>
            ))}
            </Pie>
            <Tooltip formatter={(value) => `R$ ${value}`}/>
            <Legend />
        </PieChart>
    </div>
  )
}

export default Charts