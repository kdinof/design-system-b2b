import type { InputHTMLAttributes, ReactNode } from 'react';
import { colors } from '../../tokens/colors';
import { spacing, radii } from '../../tokens/spacing';
import { fontFamily, fontSize, fontWeight, lineHeight } from '../../tokens/typography';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  checked?: boolean;
  label?: ReactNode;
}

const CHECK_SIZE = 24;
const ICON_SIZE = 16;

function CheckIcon({ color }: { color: string }) {
  return (
    <svg
      width={ICON_SIZE}
      height={ICON_SIZE}
      viewBox="0 0 16 16"
      fill="none"
      style={{
        position: 'absolute',
        top: (CHECK_SIZE - ICON_SIZE) / 2,
        left: (CHECK_SIZE - ICON_SIZE) / 2,
      }}
    >
      <path
        d="M3 8l3.5 3.5L13 5"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Checkbox({
  checked = false,
  disabled,
  label,
  style,
  className,
  id,
  ...props
}: CheckboxProps) {
  const boxStyle: React.CSSProperties = {
    position: 'relative',
    width: CHECK_SIZE,
    height: CHECK_SIZE,
    minWidth: CHECK_SIZE,
    minHeight: CHECK_SIZE,
    borderRadius: radii.checkbox,
    flexShrink: 0,
    ...(checked
      ? {
          backgroundColor: disabled ? colors.bg.disabled : colors.bg.accent,
          border: 'none',
        }
      : {
          backgroundColor: 'transparent',
          border: `2px solid ${disabled ? colors.stroke.disabled : colors.stroke.secondary}`,
        }),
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
        gap: spacing[12],
        cursor: disabled ? 'default' : 'pointer',
        ...style,
      }}
      className={className}
    >
      <input
        type="checkbox"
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
      <span style={boxStyle} aria-hidden="true">
        {checked && <CheckIcon color={colors.icon.alwaysWhite} />}
      </span>
      {label && <span style={labelStyle}>{label}</span>}
    </label>
  );
}
