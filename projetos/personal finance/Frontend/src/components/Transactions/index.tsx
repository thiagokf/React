import { useState, useEffect } from 'react'
import api from '../../services/api'
import type { Transaction } from '../../types/transaction'
import classes from "./Transactions.module.css"

const Transactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([])

  async function getTransactions() {
    const transactionsFromApi = await api.get('/')
    setTransactions(transactionsFromApi.data)
    console.log(transactions)
  }

  useEffect(() => {
    getTransactions()
  }, [])
  
  return (
    <div className={classes.body}>
      {transactions.map((transaction) => (
        <div key={transaction.id}>
          <div> 
            <p>Titulo: <span>{transaction.title}</span></p>
            <p>Valor: <span>{transaction.amount}</span></p>
            <p>Tipo: <span>{transaction.type}</span></p>
            <p>Categoria: <span>{transaction.category}</span></p>
            <p>Data <span>{new Date(transaction.date).toLocaleDateString('pt-BR')}</span></p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Transactions