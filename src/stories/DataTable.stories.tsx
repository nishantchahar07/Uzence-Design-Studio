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
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Name' },
  { key: 'age', label: 'Age' },
  { key: 'city', label: 'City' },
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
  label: 'Actions',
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

export const WithCustomRender: Story = {
  args: {
    data: sampleData,
    columns: [...sampleColumns, actionsColumn],
  },
};
