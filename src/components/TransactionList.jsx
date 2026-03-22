import React from 'react';
import { Trash2 } from 'lucide-react';

const TransactionList = ({ transactions, deleteTransaction }) => {
  return (
    <div className="transaction-list-container glass-panel">
      <h3>History</h3>
      <ul className="list">
        {transactions.length === 0 ? (
          <p className="empty-msg">No transactions found.</p>
        ) : (
          [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).map(transaction => {
            const sign = transaction.amount < 0 ? '-' : '+';
            return (
              <li 
                key={transaction.id} 
                className={transaction.amount < 0 ? 'minus' : 'plus'}
              >
                <div className="transaction-main">
                  <div className="transaction-info">
                    <span className="transaction-text">{transaction.text}</span>
                    <span className="badge category-badge">{transaction.category}</span>
                  </div>
                  <div className="transaction-meta">
                    <span className="transaction-date">{transaction.date}</span>
                  </div>
                </div>
                <div className="transaction-right">
                  <span className="transaction-amount">
                    {sign}${Math.abs(transaction.amount).toFixed(2)}
                  </span>
                  <button 
                    onClick={() => deleteTransaction(transaction.id)} 
                    className="delete-btn"
                    title="Delete transaction"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </li>
            );
          })
        )}
      </ul>
    </div>
  );
};

export default TransactionList;
