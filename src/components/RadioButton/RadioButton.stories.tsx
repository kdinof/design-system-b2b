import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { RadioButton } from './RadioButton';

const meta = {
  title: 'Components/RadioButton',
  component: RadioButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    label: { control: 'text' },
  },
} satisfies Meta<typeof RadioButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Label',
  },
};

export const Checked: Story = {
  args: {
    label: 'Label',
    checked: true,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Label',
    disabled: true,
  },
};

export const CheckedDisabled: Story = {
  args: {
    label: 'Label',
    checked: true,
    disabled: true,
  },
};

export const Interactive: Story = {
  render: function InteractiveRadio() {
    const [value, setValue] = useState('a');
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <RadioButton
          name="option"
          label="Option A"
          checked={value === 'a'}
          onChange={() => setValue('a')}
        />
        <RadioButton
          name="option"
          label="Option B"
          checked={value === 'b'}
          onChange={() => setValue('b')}
        />
        <RadioButton
          name="option"
          label="Option C"
          checked={value === 'c'}
          onChange={() => setValue('c')}
        />
      </div>
    );
  },
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <RadioButton label="Normal" />
      <RadioButton label="Active" checked onChange={() => {}} />
      <RadioButton label="Off Disabled" disabled />
      <RadioButton label="On Disabled" checked disabled onChange={() => {}} />
    </div>
  ),
};
