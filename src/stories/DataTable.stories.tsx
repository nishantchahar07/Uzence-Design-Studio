import type { Meta, StoryObj } from '@storybook/react';
import DataTable, { type Column } from '../components/DataTable/DataTable';

const meta: Meta<typeof DataTable<Record<string, unknown>>> = {
  title: 'Components/DataTable',
  component: DataTable,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['filled', 'outlined', 'ghost'],
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
    },
    loading: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    selectable: {
      control: 'boolean',
    },
    multiple: {
      control: 'boolean',
    },
    emptyText: {
      control: 'text',
    },
    pageSize: {
      control: 'number',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleData = [
  { id: 1, name: 'John Doe', age: 28, city: 'New York' },
  { id: 2, name: 'Jane Smith', age: 32, city: 'Los Angeles' },
  { id: 3, name: 'Bob Johnson', age: 45, city: 'Chicago' },
];

const sampleColumns: Column<Record<string, unknown>>[] = [
  { key: 'id', title: 'ID', sortable: true },
  { key: 'name', title: 'Name', sortable: true },
  { key: 'age', title: 'Age', sortable: true },
  { key: 'city', title: 'City' },
];

export const Default: Story = {
  args: {
    data: sampleData,
    columns: sampleColumns,
  },
};

export const FilledVariant: Story = {
  args: {
    data: sampleData,
    columns: sampleColumns,
    variant: 'filled',
  },
};

export const OutlinedVariant: Story = {
  args: {
    data: sampleData,
    columns: sampleColumns,
    variant: 'outlined',
  },
};

export const GhostVariant: Story = {
  args: {
    data: sampleData,
    columns: sampleColumns,
    variant: 'ghost',
  },
};

const actionsColumn: Column<Record<string, unknown>> = {
  key: 'actions',
  title: 'Actions',
  render: (value, row) => (
    <button className="text-blue-500 hover:text-blue-700">
      Edit {row.id as number}
    </button>
  ),
};

export const SmallSize: Story = {
  args: {
    data: sampleData,
    columns: sampleColumns,
    size: 'small',
  },
};

export const LargeSize: Story = {
  args: {
    data: sampleData,
    columns: sampleColumns,
    size: 'large',
  },
};

export const Loading: Story = {
  args: {
    data: sampleData,
    columns: sampleColumns,
    loading: true,
  },
};

export const Disabled: Story = {
  args: {
    data: sampleData,
    columns: sampleColumns,
    disabled: true,
  },
};

export const Empty: Story = {
  args: {
    data: [],
    columns: sampleColumns,
    emptyText: 'No items found',
  },
};

export const WithPageSize: Story = {
  args: {
    data: sampleData,
    columns: sampleColumns,
    pageSize: 2,
  },
};

export const SelectableMultiple: Story = {
  args: {
    data: sampleData,
    columns: sampleColumns,
    selectable: true,
    multiple: true,
  },
};

export const SelectableSingle: Story = {
  args: {
    data: sampleData,
    columns: sampleColumns,
    selectable: true,
    multiple: false,
  },
};

export const WithCustomRender: Story = {
  args: {
    data: sampleData,
    columns: [...sampleColumns, actionsColumn],
  },
};
