import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { RadioButton } from './RadioButton';

describe('RadioButton', () => {
  it('renders with label', () => {
    render(<RadioButton label="Option A" />);
    expect(screen.getByText('Option A')).toBeInTheDocument();
  });

  it('renders unchecked by default', () => {
    render(<RadioButton label="Test" />);
    expect(screen.getByRole('radio')).not.toBeChecked();
  });

  it('renders checked when checked prop is true', () => {
    render(<RadioButton label="Test" checked onChange={() => {}} />);
    expect(screen.getByRole('radio')).toBeChecked();
  });

  it('calls onChange when clicked', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<RadioButton label="Test" onChange={handleChange} />);

    await user.click(screen.getByRole('radio'));
    expect(handleChange).toHaveBeenCalledOnce();
  });

  it('does not call onChange when disabled', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<RadioButton label="Test" disabled onChange={handleChange} />);

    await user.click(screen.getByRole('radio'));
    expect(handleChange).not.toHaveBeenCalled();
  });

  it('applies disabled attribute', () => {
    render(<RadioButton label="Test" disabled />);
    expect(screen.getByRole('radio')).toBeDisabled();
  });
});
