
import { RevoGrid } from '@revolist/react-datagrid';
import {
  ColumnCollapsePlugin,
  FilterHeaderPlugin,
  RowSelectPlugin,
  RowOddPlugin,
  columnTypeRenderer,
} from '@revolist/revogrid-pro';

const ColumnCollapse = () => {
  const source = [
    {
      firstName: 'John',
      lastName: 'Doe',
      age: 30,
      street: '123 Main St',
      city: 'New York',
      country: 'USA',
      email: 'john@example.com',
      phone: '123-456-7890',
      mobile: '098-765-4321',
    },
    {
      firstName: 'Jane',
      lastName: 'Smith',
      age: 28,
      street: '456 Oak Ave',
      city: 'São Paulo',
      country: 'Brazil',
      email: 'jane@example.com',
      phone: '234-567-8901',
      mobile: '987-654-3210',
    },
    {
      firstName: 'Bob',
      lastName: 'Johnson',
      age: 35,
      street: '789 Pine Rd',
      city: 'Madrid',
      country: 'Spain',
      email: 'bob@example.com',
      phone: '345-678-9012',
      mobile: '876-543-2109',
    },
  ];

  const columns = [
    {
      name: 'Personal Information',
      collapsible: true,
      collapsed: true,
      columnTemplate: columnTypeRenderer,
      children: [
        {
          prop: 'firstName',
          name: 'First Name',
          size: 125,
        },
        {
          prop: 'lastName',
          name: 'Last Name',
        },
        {
          prop: 'age',
          name: 'Age',
          sealed: true,
          rowSelect: true,
          filterPlaceholder: 'Age?',
        },
      ],
    },
    {
      name: 'Address',
      collapsible: true,
      columnType: 'id',
      columnTemplate: columnTypeRenderer,
      children: [
        {
          prop: 'street',
          name: 'Street',
          size: 155,
          sealed: true,
          filterPlaceholder: 'Where?',
        },
        {
          prop: 'city',
          name: 'City',
          filterPlaceholder: 'Where?',
        },
        {
          prop: 'country',
          name: 'Country',
          filterPlaceholder: 'Where?',
        },
      ],
    },
    {
      name: 'Contact',
      collapsible: true,
      columnType: 'integer',
      columnTemplate: columnTypeRenderer,
      children: [
        {
          prop: 'email',
          name: 'Email',
          sealed: true,
        },
        {
          prop: 'phone',
          name: 'Phone',
        },
        {
          prop: 'mobile',
          name: 'Mobile',
        },
      ],
    },
  ];

  const plugins = [ColumnCollapsePlugin, FilterHeaderPlugin, RowSelectPlugin, RowOddPlugin];

  return (
    <RevoGrid
      className="cell-border"
      source={source}
      columns={columns}
      plugins={plugins}
      resize
      hide-attribution
      style={{ minHeight: '300px' }}
    />
  );
};

export default ColumnCollapse;