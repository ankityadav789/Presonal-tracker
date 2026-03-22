import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Chart = ({ transactions }) => {
  const [chartType, setChartType] = useState('line');

  if (transactions.length === 0) {
    return (
      <div className="chart-container glass-panel">
        <div className="empty-chart">
          <p>Add transactions to see charts</p>
        </div>
      </div>
    );
  }

  const sortedTransactions = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
  let runningBalance = 0;
  const lineDataPoints = sortedTransactions.map(t => {
    runningBalance += t.amount;
    return runningBalance;
  });

  const lineData = {
    labels: sortedTransactions.map(t => t.date),
    datasets: [
      {
        label: 'Balance',
        data: lineDataPoints,
        borderColor: 'rgba(99, 102, 241, 1)',
        backgroundColor: 'rgba(99, 102, 241, 0.2)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgba(99, 102, 241, 1)',
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'Balance Over Time', color: '#e2e8f0' },
    },
    scales: {
      y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8' } },
      x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8' } }
    }
  };

  const expenses = transactions.filter(t => t.amount < 0);
  const categoryTotals = expenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
    return acc;
  }, {});

  const doughnutData = {
    labels: Object.keys(categoryTotals),
    datasets: [
      {
        data: Object.values(categoryTotals),
        backgroundColor: [
          '#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#64748b'
        ],
        borderWidth: 0,
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'right', labels: { color: '#e2e8f0' } },
      title: { display: true, text: 'Expenses by Category', color: '#e2e8f0' },
    },
  };

  return (
    <div className="chart-container glass-panel">
      <div className="chart-tabs">
        <button 
          className={chartType === 'line' ? 'tab-btn active' : 'tab-btn'} 
          onClick={() => setChartType('line')}
        >
          Over Time
        </button>
        <button 
          className={chartType === 'doughnut' ? 'tab-btn active' : 'tab-btn'} 
          onClick={() => setChartType('doughnut')}
        >
          By Category
        </button>
      </div>
      <div style={{ height: '300px' }}>
        {chartType === 'line' ? (
          <Line options={lineOptions} data={lineData} />
        ) : expenses.length > 0 ? (
          <Doughnut options={doughnutOptions} data={doughnutData} />
        ) : (
          <div className="empty-chart"><p>No expenses to categorize.</p></div>
        )}
      </div>
    </div>
  );
};

export default Chart;
