import type { Meta, StoryObj } from '@storybook/react-vite';
import { fontFamily, fontSize, fontWeight, lineHeight } from './typography';
import { colors } from './colors';

const meta = {
  title: 'Tokens/Typography',
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Shared styles
// ---------------------------------------------------------------------------

const containerStyle: React.CSSProperties = {
  fontFamily: fontFamily.sans,
  display: 'flex',
  flexDirection: 'column',
  gap: '48px',
};

const sectionTitleStyle: React.CSSProperties = {
  fontSize: fontSize.subtitle1,
  fontWeight: fontWeight.semibold,
  lineHeight: lineHeight.subtitle1,
  margin: 0,
  color: colors.text.primary,
};

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

type TextStyle = {
  name: string;
  sizeKey: keyof typeof fontSize;
  lineHeightKey: keyof typeof lineHeight;
};

const textStyles: TextStyle[] = [
  { name: 'H1', sizeKey: 'h1', lineHeightKey: 'h1' },
  { name: 'H2', sizeKey: 'h2', lineHeightKey: 'h2' },
  { name: 'H3', sizeKey: 'h3', lineHeightKey: 'h3' },
  { name: 'Subtitle 1', sizeKey: 'subtitle1', lineHeightKey: 'subtitle1' },
  { name: 'Subtitle 2', sizeKey: 'subtitle2', lineHeightKey: 'subtitle2' },
  { name: 'Body 1', sizeKey: 'body1', lineHeightKey: 'body1' },
  { name: 'Body 2', sizeKey: 'body2', lineHeightKey: 'body2' },
  { name: 'Body 3', sizeKey: 'body3', lineHeightKey: 'body3' },
  { name: 'Caption', sizeKey: 'caption', lineHeightKey: 'caption' },
];

const weights = [
  { label: 'Regular', value: fontWeight.regular },
  { label: 'Medium', value: fontWeight.medium },
  { label: 'SemiBold', value: fontWeight.semibold },
] as const;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function TypeRow({
  style,
  weight,
}: {
  style: TextStyle;
  weight: number;
}) {
  return (
    <div
      style={{
        display: 'flex',
        gap: '32px',
        alignItems: 'center',
        paddingBottom: '16px',
        borderBottom: '1px solid rgba(0,0,0,0.06)',
      }}
    >
      <div
        style={{
          width: '80px',
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          alignItems: 'flex-end',
        }}
      >
        <span
          style={{
            fontSize: '13px',
            color: colors.text.secondary,
            lineHeight: '18px',
          }}
        >
          Size{' '}
          <strong style={{ fontWeight: fontWeight.semibold, color: colors.text.primary }}>
            {parseInt(fontSize[style.sizeKey])}
          </strong>
        </span>
        <span
          style={{
            fontSize: '13px',
            color: colors.text.secondary,
            lineHeight: '18px',
          }}
        >
          Height{' '}
          <strong style={{ fontWeight: fontWeight.semibold, color: colors.text.primary }}>
            {parseInt(lineHeight[style.lineHeightKey])}
          </strong>
        </span>
      </div>
      <span
        style={{
          fontSize: fontSize[style.sizeKey],
          fontWeight: weight,
          lineHeight: lineHeight[style.lineHeightKey],
          color: colors.text.primary,
          flex: 1,
        }}
      >
        {style.name}
      </span>
    </div>
  );
}

function WeightSection({
  label,
  weight,
}: {
  label: string;
  weight: number;
}) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        backgroundColor: colors.bg.ocean,
        borderRadius: '8px',
        padding: '32px',
      }}
    >
      <h3
        style={{
          fontSize: fontSize.subtitle1,
          fontWeight: weight,
          lineHeight: lineHeight.subtitle1,
          margin: 0,
          color: colors.text.primary,
        }}
      >
        {label}
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {textStyles.map((ts) => (
          <TypeRow key={ts.name} style={ts} weight={weight} />
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Stories
// ---------------------------------------------------------------------------

export const TypeScale: Story = {
  render: () => (
    <div style={containerStyle}>
      <div>
        <h2 style={sectionTitleStyle}>Euclid Circular A</h2>
        <p
          style={{
            fontSize: '14px',
            lineHeight: '20px',
            color: colors.text.secondary,
            margin: '8px 0 0',
            maxWidth: '640px',
          }}
        >
          The type scale defines 9 size levels across 3 weights. SemiBold is
          used for headings and accent text; Medium for navigation and labels;
          Regular for body text and paragraphs.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        {weights.map((w) => (
          <WeightSection key={w.label} label={w.label} weight={w.value} />
        ))}
      </div>
    </div>
  ),
};

export const Regular: Story = {
  name: 'Regular (400)',
  render: () => (
    <div style={containerStyle}>
      <WeightSection label="Regular" weight={fontWeight.regular} />
    </div>
  ),
};

export const Medium: Story = {
  name: 'Medium (500)',
  render: () => (
    <div style={containerStyle}>
      <WeightSection label="Medium" weight={fontWeight.medium} />
    </div>
  ),
};

export const SemiBold: Story = {
  name: 'SemiBold (600)',
  render: () => (
    <div style={containerStyle}>
      <WeightSection label="SemiBold" weight={fontWeight.semibold} />
    </div>
  ),
};

export const FontTokensTable: Story = {
  name: 'Font Tokens — Table',
  render: () => {
    const tableStyle: React.CSSProperties = {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: '14px',
      fontFamily: fontFamily.sans,
    };

    const thStyle: React.CSSProperties = {
      textAlign: 'left',
      padding: '8px 12px',
      borderBottom: '2px solid #e0e0e0',
      fontWeight: fontWeight.semibold,
      color: colors.text.primary,
    };

    const tdStyle: React.CSSProperties = {
      padding: '8px 12px',
      borderBottom: '1px solid #f0f0f0',
      color: colors.text.primary,
    };

    const monoTd: React.CSSProperties = { ...tdStyle, fontFamily: 'monospace' };

    return (
      <div style={containerStyle}>
        <h2 style={sectionTitleStyle}>Typography Tokens Reference</h2>

        <div>
          <h3 style={{ ...sectionTitleStyle, fontSize: fontSize.body1 }}>
            Font Sizes
          </h3>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>Token</th>
                <th style={thStyle}>Value</th>
                <th style={thStyle}>Line Height</th>
                <th style={thStyle}>Preview</th>
              </tr>
            </thead>
            <tbody>
              {textStyles.map((ts) => (
                <tr key={ts.sizeKey}>
                  <td style={monoTd}>fontSize.{ts.sizeKey}</td>
                  <td style={monoTd}>{fontSize[ts.sizeKey]}</td>
                  <td style={monoTd}>{lineHeight[ts.lineHeightKey]}</td>
                  <td style={tdStyle}>
                    <span
                      style={{
                        fontSize: fontSize[ts.sizeKey],
                        lineHeight: lineHeight[ts.lineHeightKey],
                      }}
                    >
                      Aa
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <h3 style={{ ...sectionTitleStyle, fontSize: fontSize.body1 }}>
            Font Weights
          </h3>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>Token</th>
                <th style={thStyle}>Value</th>
                <th style={thStyle}>Preview</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(fontWeight).map(([key, value]) => (
                <tr key={key}>
                  <td style={monoTd}>fontWeight.{key}</td>
                  <td style={monoTd}>{value}</td>
                  <td style={tdStyle}>
                    <span
                      style={{
                        fontSize: fontSize.body1,
                        fontWeight: value,
                        lineHeight: lineHeight.body1,
                      }}
                    >
                      Euclid Circular A
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  },
};
