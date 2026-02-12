import type { InputHTMLAttributes, ReactNode } from 'react';
import { colors } from '../../tokens/colors';
import { spacing, radii } from '../../tokens/spacing';
import { fontFamily, fontSize, fontWeight, lineHeight } from '../../tokens/typography';

export interface RadioButtonProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  checked?: boolean;
  label?: ReactNode;
}

const RADIO_SIZE = 24;
const DOT_SIZE = 16;

export function RadioButton({
  checked = false,
  disabled,
  label,
  style,
  className,
  id,
  ...props
}: RadioButtonProps) {
  const borderColor = disabled
    ? colors.stroke.disabled
    : checked
      ? colors.stroke.accent
      : colors.stroke.secondary;

  const dotColor = disabled ? colors.icon.disabled : colors.icon.accent;

  const circleStyle: React.CSSProperties = {
    position: 'relative',
    width: RADIO_SIZE,
    height: RADIO_SIZE,
    minWidth: RADIO_SIZE,
    minHeight: RADIO_SIZE,
    borderRadius: radii.full,
    border: `2px solid ${borderColor}`,
    flexShrink: 0,
    boxSizing: 'border-box',
  };

  const dotStyle: React.CSSProperties = {
    position: 'absolute',
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: radii.full,
    backgroundColor: dotColor,
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: fontFamily.sans,
    fontSize: fontSize.body2,
    fontWeight: fontWeight.regular,
    lineHeight: lineHeight.body2,
    color: colors.text.primary,
    cursor: disabled ? 'default' : 'pointer',
  };

  return (
    <label
      htmlFor={id}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: spacing[8],
        cursor: disabled ? 'default' : 'pointer',
        ...style,
      }}
      className={className}
    >
      <input
        type="radio"
        id={id}
        checked={checked}
        disabled={disabled}
        readOnly={!props.onChange}
        style={{
          position: 'absolute',
          width: 1,
          height: 1,
          overflow: 'hidden',
          clip: 'rect(0 0 0 0)',
          whiteSpace: 'nowrap',
          border: 0,
          padding: 0,
          margin: -1,
        }}
        {...props}
      />
      <span style={circleStyle} aria-hidden="true">
        {checked && <span style={dotStyle} />}
      </span>
      {label && <span style={labelStyle}>{label}</span>}
    </label>
  );
}
