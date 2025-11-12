import { useState, useMemo, useRef } from 'react';
import { RevoGrid, } from '@revolist/react-datagrid';
import {
  AdvanceFilterPlugin,
  ColumnStretchPlugin,
  FilterHeaderPlugin,
} from '@revolist/revogrid-pro';

import { defineCustomElements } from '@revolist/revogrid/loader';
function HeaderFilter() {
defineCustomElements();
  const gridRef = useRef(null);
  const [source] = useState([
    { id: 1, name: "Orange", price: 142 },
    { id: 2, name: "Pear", price: 813 },
    { id: 3, name: "Apple", price: 351 },
    { id: 4, name: "Orange", price: 118 },
    { id: 5, name: "Pear", price: 467 },
    { id: 6, name: "Apple", price: 28 },
    { id: 7, name: "Orange", price: 654 },
    { id: 8, name: "Pear", price: 219 },
    { id: 9, name: "Apple", price: 982 },
    { id: 10, name: "Orange", price: 135 },
    { id: 11, name: "Pear", price: 791 },
    { id: 12, name: "Apple", price: 628 },
    { id: 13, name: "Orange", price: 394 },
    { id: 14, name: "Pear", price: 185 },
    { id: 15, name: "Apple", price: 742 },
    { id: 16, name: "Orange", price: 931 },
    { id: 17, name: "Pear", price: 46 },
    { id: 18, name: "Apple", price: 519 },
    { id: 19, name: "Orange", price: 275 },
    { id: 20, name: "Pear", price: 637 },
  ]);

  const columns = useMemo(
    () => [
      {
        name: '🆔 ID',
        prop: 'id',
        filter: ['number', 'slider'],
      },
      {
        name: '🍎 Fruit',
        prop: 'name',
      },
      {
        name: "💰 Price",
        prop: "price",
      },
    ],
    []
  );

  const additionalData = useMemo(
    () => ({
      stretch: 'all',
      filter: {},
    }),
    []
  );

  return (
    <RevoGrid
      ref={gridRef}
      columns={columns}
      source={source}
      additionalData={additionalData}
      hide-attribution
      theme={'compact'}
      plugins={[AdvanceFilterPlugin, ColumnStretchPlugin, FilterHeaderPlugin]}
    />
  );
}

export default HeaderFilter;