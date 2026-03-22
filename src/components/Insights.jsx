import React from 'react';

const Insights = ({ transactions }) => {
  if (transactions.length === 0) {
    return (
      <div className="insights-container glass-panel">
        <h3>Insights</h3>
        <p className="empty-msg">Not enough data to generate insights yet.</p>
      </div>
    );
  }

  const expenses = transactions.filter(t => t.amount < 0);
  const income = transactions.filter(t => t.amount > 0);
  
  const totalExpense = Math.abs(expenses.reduce((acc, t) => acc + t.amount, 0));
  const totalIncome = income.reduce((acc, t) => acc + t.amount, 0);
  
  const categoryTotals = expenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
    return acc;
  }, {});
  
  let topCategory = 'None';
  let topCategoryAmount = 0;
  for (const cat in categoryTotals) {
    if (categoryTotals[cat] > topCategoryAmount) {
      topCategoryAmount = categoryTotals[cat];
      topCategory = cat;
    }
  }

  return (
    <div className="insights-container glass-panel">
      <h3>Insights Dashboard</h3>
      <ul className="insights-list list">
        {totalExpense > 0 && topCategory !== 'None' ? (
          <li className="insight-item">
            🔥 Your biggest expense category is <strong>{topCategory}</strong> (${topCategoryAmount.toFixed(2)}).
          </li>
        ) : null}
        
        {totalIncome > totalExpense ? (
          <li className="insight-item text-green">
            💰 Great job! You've saved <strong>${(totalIncome - totalExpense).toFixed(2)}</strong> so far.
          </li>
        ) : totalIncome < totalExpense ? (
          <li className="insight-item text-red">
            ⚠️ Warning: You're spending <strong>${(totalExpense - totalIncome).toFixed(2)}</strong> more than you're earning.
          </li>
        ) : (
          <li className="insight-item">
            ⚖️ Your income and expenses are perfectly balanced.
          </li>
        )}
      </ul>
    </div>
  );
};

export default Insights;
