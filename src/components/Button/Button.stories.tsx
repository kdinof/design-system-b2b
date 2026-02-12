import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const PlusIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost'],
    },
    size: {
      control: 'select',
      options: ['md', 'sm'],
    },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    chevron: { control: 'boolean' },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: 'Button',
    variant: 'primary',
  },
};

export const Secondary: Story = {
  args: {
    children: 'Button',
    variant: 'secondary',
  },
};

export const Ghost: Story = {
  args: {
    children: 'Button',
    variant: 'ghost',
  },
};

export const Small: Story = {
  args: {
    children: 'Button',
    size: 'sm',
  },
};

export const WithIcon: Story = {
  args: {
    children: 'Button',
    icon: <PlusIcon />,
  },
};

export const IconOnly: Story = {
  args: {
    icon: <PlusIcon />,
    'aria-label': 'Add',
  },
};

export const WithChevron: Story = {
  args: {
    children: 'Button',
    chevron: true,
  },
};

export const Loading: Story = {
  args: {
    loading: true,
    'aria-label': 'Loading',
  },
};

export const Disabled: Story = {
  args: {
    children: 'Button',
    disabled: true,
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Button variant="primary">Button</Button>
        <Button variant="secondary">Button</Button>
        <Button variant="ghost">Button</Button>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Button variant="primary" icon={<PlusIcon />}>Button</Button>
        <Button variant="secondary" icon={<PlusIcon />}>Button</Button>
        <Button variant="ghost" icon={<PlusIcon />}>Button</Button>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Button variant="primary" size="sm">Button</Button>
        <Button variant="secondary" size="sm">Button</Button>
        <Button variant="ghost" size="sm">Button</Button>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Button variant="primary" disabled>Button</Button>
        <Button variant="secondary" disabled>Button</Button>
        <Button variant="ghost" disabled>Button</Button>
      </div>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Button variant="primary" loading aria-label="Loading" />
        <Button variant="secondary" loading aria-label="Loading" />
        <Button variant="ghost" loading aria-label="Loading" />
      </div>
    </div>
  ),
};
