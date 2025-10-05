import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import InputField from '../components/InputField/InputField';
import type { InputFieldProps } from '../components/InputField/InputField';

const meta: Meta<typeof InputField> = {
  title: 'Components/InputField',
  component: InputField,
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
      options: ['sm', 'md', 'lg'],
    },
    type: {
      control: { type: 'select' },
      options: ['text', 'password', 'email', 'number'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const Template: Story = {
  render: (args) => {
    return <InputFieldWrapper {...args} />;
  },
};

const InputFieldWrapper: React.FC<InputFieldProps> = (args) => {
  const [value, setValue] = useState(args.value || '');
  return <InputField {...args} value={value} onChange={setValue} />;
};

export const Default: Story = {
  ...Template,
  args: {
    placeholder: 'Enter text',
  },
};

export const WithLabel: Story = {
  ...Template,
  args: {
    label: 'Email Address',
    placeholder: 'example@email.com',
    type: 'email',
  },
};

export const FilledVariant: Story = {
  ...Template,
  args: {
    variant: 'filled',
    placeholder: 'Filled input',
  },
};

export const OutlinedVariant: Story = {
  ...Template,
  args: {
    variant: 'outlined',
    placeholder: 'Outlined input',
  },
};

export const GhostVariant: Story = {
  ...Template,
  args: {
    variant: 'ghost',
    placeholder: 'Ghost input',
  },
};

export const SmallSize: Story = {
  ...Template,
  args: {
    size: 'sm',
    placeholder: 'Small input',
  },
};

export const LargeSize: Story = {
  ...Template,
  args: {
    size: 'lg',
    placeholder: 'Large input',
  },
};

export const WithHelperText: Story = {
  ...Template,
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter password',
    helperText: 'Password must be at least 8 characters',
  },
};

export const WithError: Story = {
  ...Template,
  args: {
    label: 'Username',
    placeholder: 'Enter username',
    errorMessage: 'Username is required',
    invalid: true,
  },
};

export const Disabled: Story = {
  ...Template,
  args: {
    placeholder: 'Disabled input',
    disabled: true,
    value: 'Disabled value',
  },
};

export const Clearable: Story = {
  ...Template,
  args: {
    placeholder: 'Type something',
    clearable: true,
    value: 'Clear me',
  },
};

export const Loading: Story = {
  ...Template,
  args: {
    placeholder: 'Loading...',
    loading: true,
  },
};

export const Password: Story = {
  ...Template,
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter password',
  },
};
