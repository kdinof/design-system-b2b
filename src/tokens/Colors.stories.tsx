import type { Meta, StoryObj } from '@storybook/react-vite';
import { colors, primitiveColorsLight, primitiveColorsDark } from './colors';
import { fontFamily, fontWeight } from './typography';

const meta = {
  title: 'Tokens/Colors',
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
  fontSize: '28px',
  fontWeight: fontWeight.semibold,
  lineHeight: '36px',
  margin: 0,
  color: colors.text.primary,
};

const categoryTitleStyle: React.CSSProperties = {
  fontSize: '20px',
  fontWeight: fontWeight.semibold,
  lineHeight: '24px',
  margin: 0,
  color: colors.text.primary,
};

const gridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
  gap: '16px',
};

const swatchCardStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  borderRadius: '8px',
  overflow: 'hidden',
  border: '1px solid rgba(0,0,0,0.1)',
};

const swatchColorStyle = (color: string): React.CSSProperties => ({
  height: '64px',
  backgroundColor: color,
  position: 'relative',
});

const swatchInfoStyle: React.CSSProperties = {
  padding: '8px 12px',
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
  backgroundColor: '#fff',
};

const swatchNameStyle: React.CSSProperties = {
  fontSize: '13px',
  fontWeight: fontWeight.medium,
  color: colors.text.primary,
  lineHeight: '18px',
};

const swatchValueStyle: React.CSSProperties = {
  fontSize: '12px',
  fontWeight: fontWeight.regular,
  color: colors.text.secondary,
  lineHeight: '16px',
  fontFamily: 'monospace',
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function Swatch({ name, value }: { name: string; value: string }) {
  const checkerboard =
    'linear-gradient(45deg, #e0e0e0 25%, transparent 25%, transparent 75%, #e0e0e0 75%), ' +
    'linear-gradient(45deg, #e0e0e0 25%, transparent 25%, transparent 75%, #e0e0e0 75%)';

  const hasAlpha = value.startsWith('rgba');

  return (
    <div style={swatchCardStyle}>
      <div
        style={{
          ...swatchColorStyle(value),
          ...(hasAlpha
            ? {
                backgroundImage: checkerboard,
                backgroundSize: '12px 12px',
                backgroundPosition: '0 0, 6px 6px',
              }
            : {}),
        }}
      >
        {hasAlpha && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: value,
            }}
          />
        )}
      </div>
      <div style={swatchInfoStyle}>
        <span style={swatchNameStyle}>{name}</span>
        <span style={swatchValueStyle}>{value}</span>
      </div>
    </div>
  );
}

function ColorSection({
  title,
  tokens,
}: {
  title: string;
  tokens: Record<string, string>;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <h3 style={categoryTitleStyle}>{title}</h3>
      <div style={gridStyle}>
        {Object.entries(tokens).map(([name, value]) => (
          <Swatch key={name} name={name} value={value} />
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Stories
// ---------------------------------------------------------------------------

export const SemanticTokens: Story = {
  render: () => (
    <div style={containerStyle}>
      <h2 style={sectionTitleStyle}>Semantic Color Tokens</h2>
      <p
        style={{
          fontSize: '14px',
          lineHeight: '20px',
          color: colors.text.secondary,
          margin: 0,
          maxWidth: '640px',
        }}
      >
        Semantic tokens map primitive colors to UI roles. Use these tokens in
        components instead of raw hex values.
      </p>

      <ColorSection title="Background (bg)" tokens={colors.bg} />
      <ColorSection title="Text" tokens={colors.text} />
      <ColorSection title="Stroke" tokens={colors.stroke} />
      <ColorSection title="Icon" tokens={colors.icon} />
    </div>
  ),
};

export const PrimitiveLightPalette: Story = {
  name: 'Primitive — Light',
  render: () => (
    <div style={containerStyle}>
      <h2 style={sectionTitleStyle}>Primitive Color Light</h2>
      <p
        style={{
          fontSize: '14px',
          lineHeight: '20px',
          color: colors.text.secondary,
          margin: 0,
          maxWidth: '640px',
        }}
      >
        Raw color values for the light theme. These are mapped to semantic
        tokens — prefer using semantic tokens in components.
      </p>

      <div style={gridStyle}>
        {Object.entries(primitiveColorsLight).map(([name, value]) => (
          <Swatch key={name} name={name} value={value} />
        ))}
      </div>
    </div>
  ),
};

export const PrimitiveDarkPalette: Story = {
  name: 'Primitive — Dark',
  render: () => (
    <div style={containerStyle}>
      <h2 style={sectionTitleStyle}>Primitive Color Dark</h2>
      <p
        style={{
          fontSize: '14px',
          lineHeight: '20px',
          color: colors.text.secondary,
          margin: 0,
          maxWidth: '640px',
        }}
      >
        Raw color values for the dark theme. These are mapped to semantic tokens
        — prefer using semantic tokens in components.
      </p>

      <div
        style={{
          ...gridStyle,
          backgroundColor: '#1d1d1d',
          padding: '24px',
          borderRadius: '12px',
        }}
      >
        {Object.entries(primitiveColorsDark).map(([name, value]) => (
          <Swatch key={name} name={name} value={value} />
        ))}
      </div>
    </div>
  ),
};

export const AllTokensTable: Story = {
  name: 'All Tokens — Table',
  render: () => {
    const categories = [
      { label: 'bg', tokens: colors.bg },
      { label: 'text', tokens: colors.text },
      { label: 'stroke', tokens: colors.stroke },
      { label: 'icon', tokens: colors.icon },
    ];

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

    return (
      <div style={containerStyle}>
        <h2 style={sectionTitleStyle}>All Color Tokens</h2>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Token</th>
              <th style={thStyle}>Value</th>
              <th style={thStyle}>Preview</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) =>
              Object.entries(cat.tokens).map(([name, value]) => (
                <tr key={`${cat.label}.${name}`}>
                  <td style={{ ...tdStyle, fontFamily: 'monospace' }}>
                    colors.{cat.label}.{name}
                  </td>
                  <td style={{ ...tdStyle, fontFamily: 'monospace' }}>
                    {value}
                  </td>
                  <td style={tdStyle}>
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '4px',
                        backgroundColor: value,
                        border: '1px solid rgba(0,0,0,0.1)',
                      }}
                    />
                  </td>
                </tr>
              )),
            )}
          </tbody>
        </table>
      </div>
    );
  },
};
