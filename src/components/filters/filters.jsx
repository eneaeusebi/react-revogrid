import { useState } from 'react';
export const AlphanumericFilter = ({ column, onApplyFilter }) => {
  const [filterValue, setFilterValue] = useState('');

  const handleApplyFilter = () => {
    const filter = {
      column: column.id,
      operator: 'contains',
      value: filterValue,
    };
    onApplyFilter(filter);
  };

  return <div>
      <input
        type="text"
        value={filterValue}
        onChange={(e) => setFilterValue(e.target.value)}
        placeholder="Search..."
      />
      <button onClick={handleApplyFilter}>Apply</button>
    </div>
};



export const CustomSelectionFilter = ({ filterValue = [], onChange, options = [] }) => {
  const toggleOption = (value) => {
    let newSelection = [...filterValue];
    if (newSelection.includes(value)) {
      newSelection = newSelection.filter(v => v !== value);
    } else {
      newSelection.push(value);
    }
    onChange(newSelection);
  };

  return (
    <div style={{ padding: 8 }}>
      {options.map((option) => (
        <label key={option} style={{ display: 'block', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={filterValue.includes(option)}
            onChange={() => toggleOption(option)}
          />
          {option}
        </label>
      ))}
    </div>
  );
};

export const selectionFilterHyperFunc = ({ filterValue, onFilterChange, column }) => {
  // options could be dynamically derived from column data or externally provided
  const options = column.filterOptions || [];

  // Handler to update filter value in RevoGrid
  const handleChange = (newSelection) => {
    onFilterChange(newSelection);
  };

  return (
    <CustomSelectionFilter
      filterValue={filterValue || []}
      onChange={handleChange}
      options={options}
    />
  );
};