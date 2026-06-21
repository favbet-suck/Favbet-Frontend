import { Meta, StoryObj } from '@storybook/react-webpack5';
import { DataTable } from './index';

type DataTableRow = {
  first: number;
  second: number;
  third: number;
};

export default {
  title: 'Design System 2.0 / Data Table',
  component: DataTable,
  parameters: {
    componentSubtitle: 'Used for display table with data'
  }
} as Meta;

export const DataTableDefault: StoryObj = {
  args: {
    data: [
      { first: 1.1, second: 1.2, third: 1.3 },
      { first: 2.1, second: 2.2, third: 2.3 },
      { first: 3.1, second: 3.2, third: 3.3 }
    ],
    columns: [
      { Header: 'First Column', accessor: 'first' },
      { Header: 'Second Column', accessor: 'second' },
      { Header: 'Third Column', accessor: 'third' }
    ]
  }
};

export const DataTableWithCellComponent: StoryObj = {
  args: {
    data: [
      { first: 1.1, second: 1.2, third: 1.3 },
      { first: 2.1, second: 2.2, third: 2.3 },
      { first: 3.1, second: 3.2, third: 3.3 }
    ],
    columns: [
      {
        Header: 'Column with component',
        DataComponent: ({
          index,
          row
        }: {
          index: number;
          row: DataTableRow;
        }) => <div>{`${index}.) ${row.first}`}</div>,
        accessor: 'first'
      },
      { Header: 'Second Column', accessor: 'second' },
      { Header: 'Third Column', accessor: 'third' }
    ]
  },
  parameters: {
    docs: { storyDescription: 'DataTable with component in column' }
  }
};

export const DataTableWithEmptyColumn: StoryObj = {
  args: {
    data: [
      { first: 1.1, second: 1.2, third: 1.3 },
      { first: 2.1, second: 2.2, third: 2.3 },
      { first: 3.1, second: 3.2, third: 3.3 }
    ],
    columns: [
      { Header: 'First Column', accessor: 'first' },
      { Header: 'Second Column', accessor: 'second' },
      { Header: 'Empty Column', accessor: '' }
    ]
  },
  parameters: { docs: { storyDescription: 'DataTable with empty in column' } }
};

export const DataTableWithoutHeader: StoryObj = {
  args: {
    data: [
      { first: 1.1, second: 1.2, third: 1.3 },
      { first: 2.1, second: 2.2, third: 2.3 },
      { first: 3.1, second: 3.2, third: 3.3 }
    ],
    columns: [
      { Header: 'First Column', accessor: 'first' },
      { Header: 'Second Column', accessor: 'second' },
      { Header: 'Third Column', accessor: 'third' }
    ],
    withHeader: false
  },
  parameters: { docs: { storyDescription: 'DataTable without header' } }
};
