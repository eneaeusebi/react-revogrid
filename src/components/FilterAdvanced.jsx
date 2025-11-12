import { RevoGrid } from "@revolist/react-datagrid";
import {
  AdvanceFilterPlugin,
  EventManagerPlugin
} from "@revolist/revogrid-pro";
import { useCallback, useMemo, useRef, useState } from "react";

  const filterNames = {
    none: 'None_L10N',
    empty: 'Empty_L10N',
    notEmpty: 'Not empty L10N',

    eq: 'Eguale',
    notEq: 'Non eguale',
    begins: 'Comincia con',
    contains: 'Contiene',
    notContains: 'Non contiene',

    eqN: '===',
    neqN: '!=',
    gt: '>',
    gte: '>==',
    lt: '<',
    lte: '<==',
};

function FilterAdvanced() {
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
        name: "🆔 ID",
        prop: "id",
      },
      {
        name: "🍎 Fruit",
        prop: "name",
        filter: ['selection','checkboxList'], // 'checkboxList'
      },
      {
        name: "💰 Price",
        prop: "price",
      },
    ],
    []
  );

  const CustomCheckboxFilter = ({ options, onChange, selectedValues }) => {
    return (
      <div>
        {options.map((option) => (
          <label key={option.value} style={{ display: "block" }}>
            <input
              type="checkbox"
              checked={selectedValues.includes(option.value)}
              onChange={(e) => {
                let newSelected;
                if (e.target.checked) {
                  newSelected = [...selectedValues, option.value];
                } else {
                  newSelected = selectedValues.filter(
                    (v) => v !== option.value
                  );
                }
                onChange(newSelected);
              }}
            />
            {option.label}
          </label>
        ))}
      </div>
    );
  };

  // Custom filter function matching cell value with selected checkboxes
  const checkboxFilterFunc = (cellValue, selectedValues) => {
    if (!selectedValues || selectedValues.length === 0) return true; // no filter
    return selectedValues.includes(cellValue);
  };


  const filterFunc = () => {
    const f = (cellValue, extraValue) => {
      if (!cellValue) {
        return false;
      }
      if (typeof cellValue !== "string") {
        cellValue = JSON.stringify(cellValue);
      }
      return cellValue === "A";
    };
    // if you want extra input field for @extraValue
    f.extra = "input";
    return f;
  };

  const filter = {
    localization: {  //FilterLocalization
      captions: {reset: 'RESET_L10N'},
      filterNames
    },
    include: ["checkboxList","newEqual"],
    customFilters: {
      checkboxList: {
        columnFilterType: "custom",
        name: "Checkbox List Filter",
        func: checkboxFilterFunc,
        renderFilterComponent: CustomCheckboxFilter,
        filterOptions: [
          { label: "Option A", value: "A" },
          { label: "Option B", value: "B" },
          { label: "Option C", value: "C" },
        ],
      },
      newEqual: {
        columnFilterType: "myFilterType", // column filter type id
        name: "UGUALE ad A",
        func: filterFunc(),
      },
    },
  };

  // Another selection filter customization attempt
  // const selectionConfig = {
  //   getSelectionList: (data, prop) => {
  //     const uniqueValues = Array.from(new Set(data.map((row) => row[prop])));
  //     //return uniqueValues.map((value) => ({ label: String(value), value }));
  //     return [{label:'O', value:'O'},{label:'F', value:'F'}]
  //   },
  //   exclude: [], // no excluded values initially
  //   multiSelect: true, // enable multiple checkbox selection
  //   onChange: (selectedValues) => {
  //     console.log("Selection changed:", selectedValues);
  //   },
  // };
  // const filter = {
  //   selection: selectionConfig,
  //   include: ["selection"],
  //   filterNames
  // };

  const additionalData = useMemo(
    () => ({
      stretch: "all",
      filter: {},
    }),
    []
  );

  // Another selection filter customization attempt
  // const advanceFilterPlugin = new AdvanceFilterPlugin({
  // filters: {
  //   selection: selectionFilterHyperFunc, // register custom selection filter
  // },
  // });

  const plugins = useMemo(() => [AdvanceFilterPlugin, EventManagerPlugin], []);
  return (
    <RevoGrid
      ref={gridRef}
      columns={columns}
      source={source}
      //additionalData={additionalData}
      hide-attribution
      plugins={plugins}
      filter={filter}
    />
  );
}

export default FilterAdvanced;
