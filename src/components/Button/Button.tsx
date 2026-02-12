import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { colors } from '../../tokens/colors';
import { spacing, radii } from '../../tokens/spacing';
import { fontFamily, fontSize, fontWeight, lineHeight } from '../../tokens/typography';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'md' | 'sm';
  icon?: ReactNode;
  chevron?: boolean;
  loading?: boolean;
  children?: ReactNode;
}

const variantStyles: Record<
  NonNullable<ButtonProps['variant']>,
  { normal: React.CSSProperties; disabled: React.CSSProperties }
> = {
  primary: {
    normal: {
      backgroundColor: colors.bg.accent,
      color: colors.text.alwaysWhite,
    },
    disabled: {
      backgroundColor: colors.bg.disabled,
      color: colors.text.alwaysWhite,
    },
  },
  secondary: {
    normal: {
      backgroundColor: colors.bg.accentAlpha15,
      color: colors.text.accent,
    },
    disabled: {
      backgroundColor: colors.bg.disabled,
      color: colors.text.alwaysWhite,
    },
  },
  ghost: {
    normal: {
      backgroundColor: 'transparent',
      color: colors.text.accent,
    },
    disabled: {
      backgroundColor: 'transparent',
      color: colors.text.disabled,
    },
  },
};

const sizeStyles: Record<NonNullable<ButtonProps['size']>, React.CSSProperties> = {
  md: {
    height: '48px',
    paddingTop: spacing[12],
    paddingBottom: spacing[12],
    paddingLeft: spacing[16],
    paddingRight: spacing[16],
  },
  sm: {
    height: '40px',
    paddingTop: spacing[8],
    paddingBottom: spacing[8],
    paddingLeft: spacing[16],
    paddingRight: spacing[16],
  },
};

const baseStyles: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: spacing[8],
  borderRadius: radii.pill,
  border: 'none',
  fontFamily: fontFamily.sans,
  fontSize: fontSize.body2,
  fontWeight: fontWeight.semibold,
  lineHeight: lineHeight.body2,
  letterSpacing: '0px',
  cursor: 'pointer',
  overflow: 'clip',
  whiteSpace: 'nowrap',
  textOverflow: 'ellipsis',
  transition: 'background-color 150ms, opacity 150ms',
};

const spinnerKeyframes = `
@keyframes button-spin {
  to { transform: rotate(360deg); }
}
`;

function Spinner({ color }: { color: string }) {
  return (
    <>
      <style>{spinnerKeyframes}</style>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        style={{ animation: 'button-spin 1s linear infinite', flexShrink: 0 }}
      >
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke={color}
          strokeOpacity={0.25}
          strokeWidth="3"
          fill="none"
        />
        <path
          d="M12 2a10 10 0 0 1 10 10"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </>
  );
}

function ChevronDown({ color }: { color: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      style={{ flexShrink: 0 }}
    >
      <path d="M6 9l6 6 6-6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  chevron = false,
  loading = false,
  disabled,
  children,
  style,
  ...props
}: ButtonProps) {
  const state = disabled ? 'disabled' : 'normal';
  const variantStyle = variantStyles[variant][state];
  const textColor = variantStyle.color as string;

  return (
    <button
      style={{
        ...baseStyles,
        ...sizeStyles[size],
        ...variantStyle,
        cursor: disabled ? 'not-allowed' : 'pointer',
        ...style,
      }}
      disabled={disabled}
      {...props}
    >
      {loading ? (
        <Spinner color={textColor} />
      ) : (
        <>
          {icon && <span style={{ display: 'flex', flexShrink: 0 }}>{icon}</span>}
          {children && <span>{children}</span>}
          {chevron && <ChevronDown color={textColor} />}
        </>
      )}
    </button>
  );
}
