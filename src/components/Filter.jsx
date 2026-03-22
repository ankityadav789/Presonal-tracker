import React from 'react';

const Filter = ({ filter, setFilter }) => {
  return (
    <div className="filter-container glass-panel">
      <h3>Filter Records</h3>
      <div className="filter-controls">
        <div className="form-control filter-item">
          <label>Category</label>
          <select 
            value={filter.category} 
            onChange={(e) => setFilter({ ...filter, category: e.target.value })}
          >
            <option value="All">All Categories</option>
            <option value="Salary">Salary</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Utilities">Utilities</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="form-control filter-item">
          <label>Timeframe</label>
          <select 
            value={filter.dateRange} 
            onChange={(e) => setFilter({ ...filter, dateRange: e.target.value })}
          >
            <option value="All">All Time</option>
            <option value="This Month">This Month</option>
            <option value="Last Month">Last Month</option>
            <option value="This Year">This Year</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default Filter;
