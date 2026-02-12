import type { InputHTMLAttributes, ReactNode } from 'react';
import { colors } from '../../tokens/colors';
import { spacing, radii } from '../../tokens/spacing';
import { fontFamily, fontSize, fontWeight, lineHeight } from '../../tokens/typography';

export interface SwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  checked?: boolean;
  label?: ReactNode;
}

const TRACK_WIDTH = 40;
const TRACK_HEIGHT = 24;
const THUMB_SIZE = 16;
const THUMB_OFFSET_OFF = 2;
const THUMB_OFFSET_ON = 20;

export function Switch({
  checked = false,
  disabled,
  label,
  style,
  className,
  id,
  ...props
}: SwitchProps) {
  const isOnState = checked;
  const hasFill = isOnState || (disabled && isOnState);
  const hasBorder = !isOnState;

  const trackStyle: React.CSSProperties = {
    position: 'relative',
    width: TRACK_WIDTH,
    height: TRACK_HEIGHT,
    minHeight: TRACK_HEIGHT,
    borderRadius: radii.full,
    flexShrink: 0,
    ...(hasFill
      ? {
          backgroundColor: disabled ? colors.bg.disabled : colors.bg.accent,
          border: 'none',
        }
      : {
          backgroundColor: 'transparent',
          border: `2px solid ${disabled ? colors.stroke.disabled : colors.stroke.secondary}`,
          boxSizing: 'border-box',
        }),
  };

  const thumbColor = isOnState
    ? colors.icon.alwaysWhite
    : disabled
      ? colors.icon.disabled
      : colors.icon.secondary;

  const thumbLeft = isOnState ? THUMB_OFFSET_ON : THUMB_OFFSET_OFF;
  const thumbTop = isOnState ? 4 : hasBorder ? 2 : 4;

  const thumbStyle: React.CSSProperties = {
    position: 'absolute',
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: radii.full,
    backgroundColor: thumbColor,
    left: thumbLeft,
    top: thumbTop,
    transition: 'left 150ms ease, background-color 150ms ease',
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
        type="checkbox"
        role="switch"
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
      <span style={trackStyle} aria-hidden="true">
        <span style={thumbStyle} />
      </span>
      {label && <span style={labelStyle}>{label}</span>}
    </label>
  );
}
