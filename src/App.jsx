import React, { useState, useEffect } from 'react';
import Balance from './components/Balance';
import AddTransaction from './components/AddTransaction';
import TransactionList from './components/TransactionList';
import Chart from './components/Chart';
import Filter from './components/Filter';
import Insights from './components/Insights';
import './App.css';

function App() {
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem('transactions');
    return savedTransactions ? JSON.parse(savedTransactions) : [];
  });

  const [filter, setFilter] = useState({ category: 'All', dateRange: 'All' });

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions([...transactions, transaction]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(transaction => transaction.id !== id));
  };

  const filteredTransactions = transactions.filter(t => {
    if (filter.category !== 'All' && t.category !== filter.category) return false;
    
    if (filter.dateRange !== 'All' && t.date) {
      const txDate = new Date(t.date);
      const now = new Date();
      if (filter.dateRange === 'This Month') {
        if (txDate.getMonth() !== now.getMonth() || txDate.getFullYear() !== now.getFullYear()) return false;
      } else if (filter.dateRange === 'Last Month') {
        const lastMonth = now.getMonth() === 0 ? 11 : now.getMonth() - 1;
        const lastMonthYear = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
        if (txDate.getMonth() !== lastMonth || txDate.getFullYear() !== lastMonthYear) return false;
      } else if (filter.dateRange === 'This Year') {
        if (txDate.getFullYear() !== now.getFullYear()) return false;
      }
    }
    return true;
  });

  return (
    <div className="app-background">
      <div className="container">
        <header className="app-header glass-panel">
          <h2>Personal Tracker Pro</h2>
        </header>
        
        <div className="main-content">
          <div className="left-column">
            <Balance transactions={filteredTransactions} />
            <Insights transactions={filteredTransactions} />
            <AddTransaction addTransaction={addTransaction} />
          </div>
          <div className="right-column">
            <Filter filter={filter} setFilter={setFilter} />
            <Chart transactions={filteredTransactions} />
            <TransactionList 
              transactions={filteredTransactions} 
              deleteTransaction={deleteTransaction} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
