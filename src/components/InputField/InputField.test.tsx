import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import InputField from './InputField';

describe('InputField', () => {
  it('renders input with placeholder', () => {
    render(
      <InputField value="" placeholder="Enter text" onChange={() => {}} />,
    );
    expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument();
  });

  it('calls onChange when typing', async () => {
    const user = userEvent.setup();
    const mockOnChange = vi.fn();
    render(<InputField value="" onChange={mockOnChange} />);

    const input = screen.getByRole('textbox');
    await user.type(input, 'hello');

    expect(mockOnChange).toHaveBeenCalledTimes(5);
    expect(mockOnChange).toHaveBeenLastCalledWith('hello');
  });

  it('shows clear button when clearable and has value', () => {
    render(<InputField value="test" onChange={() => {}} clearable />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('clears input when clear button is clicked', async () => {
    const user = userEvent.setup();
    const mockOnChange = vi.fn();
    render(<InputField value="test" onChange={mockOnChange} clearable />);

    const clearButton = screen.getByRole('button');
    await user.click(clearButton);

    expect(mockOnChange).toHaveBeenCalledWith('');
  });

  it('toggles password visibility', async () => {
    const user = userEvent.setup();
    render(<InputField value="" type="password" onChange={() => {}} />);

    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('type', 'password');

    const toggleButton = screen.getAllByRole('button')[0];
    await user.click(toggleButton);

    expect(input).toHaveAttribute('type', 'text');
  });

  it('shows aria-invalid when invalid', () => {
    render(<InputField value="" invalid onChange={() => {}} />);
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('aria-invalid', 'true');
  });

  it('disables input when disabled prop is true', () => {
    render(<InputField value="" disabled onChange={() => {}} />);
    const input = screen.getByRole('textbox');
    expect(input).toBeDisabled();
  });

  it('renders label and associates with input', () => {
    render(
      <InputField
        value=""
        label="Test Label"
        id="test-input"
        onChange={() => {}}
      />,
    );
    const label = screen.getByText('Test Label');
    expect(label).toHaveAttribute('for', 'test-input');
  });

  it('displays helper text', () => {
    render(
      <InputField value="" helperText="Helpful hint" onChange={() => {}} />,
    );
    expect(screen.getByText('Helpful hint')).toBeInTheDocument();
  });

  it('displays error message', () => {
    render(
      <InputField
        value=""
        errorMessage="Error occurred"
        invalid
        onChange={() => {}}
      />,
    );
    expect(screen.getByText('Error occurred')).toBeInTheDocument();
  });
});
