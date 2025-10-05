import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import DataTable from './DataTable';

const sampleData = [
  { id: 1, name: 'John Doe', age: 28 },
  { id: 2, name: 'Jane Smith', age: 32 },
];

const sampleColumns = [
  { key: 'id', title: 'ID' },
  { key: 'name', title: 'Name' },
  { key: 'age', title: 'Age' },
];

describe('DataTable', () => {
  it('renders table with data', () => {
    render(<DataTable data={sampleData} columns={sampleColumns} />);
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });

  it('displays empty message when no data', () => {
    render(
      <DataTable data={[]} columns={sampleColumns} emptyText="No items" />,
    );
    expect(screen.getByText('No items')).toBeInTheDocument();
  });

  it('shows loading skeletons when loading', () => {
    render(<DataTable data={sampleData} columns={sampleColumns} loading />);
    const skeletons = screen
      .getAllByRole('cell')
      .filter((cell) => cell.querySelector('.animate-pulse'));
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it('applies disabled opacity', () => {
    const { container } = render(
      <DataTable data={sampleData} columns={sampleColumns} disabled />,
    );
    expect(container.firstChild).toHaveClass('opacity-50');
  });

  it('renders with different variants', () => {
    const { rerender } = render(
      <DataTable
        data={sampleData}
        columns={sampleColumns}
        variant="outlined"
      />,
    );
    let table = screen.getByRole('table');
    expect(table).toHaveClass('border');

    rerender(
      <DataTable data={sampleData} columns={sampleColumns} variant="filled" />,
    );
    table = screen.getByRole('table');
    expect(table).toHaveClass('bg-gray-50');
  });

  it('renders with different sizes', () => {
    const { rerender } = render(
      <DataTable data={sampleData} columns={sampleColumns} size="medium" />,
    );
    let cells = screen.getAllByRole('cell');
    expect(cells[0]).toHaveClass('px-4', 'py-3');

    rerender(
      <DataTable data={sampleData} columns={sampleColumns} size="small" />,
    );
    cells = screen.getAllByRole('cell');
    expect(cells[0]).toHaveClass('px-2', 'py-1');
  });

  it('limits data with pageSize', () => {
    render(
      <DataTable data={sampleData} columns={sampleColumns} pageSize={1} />,
    );
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.queryByText('Jane Smith')).not.toBeInTheDocument();
  });
});
