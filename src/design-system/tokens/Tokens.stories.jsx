import Card from '../atoms/Card/Card'
import Grid from '../atoms/Grid/Grid'
import Heading from '../atoms/Heading/Heading'
import Stack from '../atoms/Stack/Stack'
import Text from '../atoms/Text/Text'

const COLOR_GROUPS = {
  Поверхні: ['--color-bg', '--color-surface', '--color-surface-subtle', '--color-surface-sunken', '--color-surface-hover'],
  Межі: ['--color-border', '--color-border-subtle', '--color-border-strong'],
  Текст: ['--color-text', '--color-text-muted', '--color-text-disabled'],
  Семантичні: [
    '--color-primary',
    '--color-primary-soft',
    '--color-neutral',
    '--color-success',
    '--color-warning',
    '--color-danger',
    '--color-danger-border',
  ],
  Графіки: Array.from({ length: 8 }, (_, index) => `--color-chart-${index + 1}`),
}

const FONT_SIZES = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl']
const SPACES = ['0-5', '1', '1-5', '2', '2-5', '3', '4', '5', '6', '8', '10', '16']
const RADII = ['sm', 'md', 'lg', 'full']
const SHADOWS = ['sm', 'md']

function readToken(token) {
  return getComputedStyle(document.documentElement).getPropertyValue(token).trim()
}

function TokenLabel({ token }) {
  return (
    <Stack gap={0}>
      <Text as="code" size="xs">
        {token}
      </Text>
      <Text as="span" size="xs" tone="muted">
        {readToken(token)}
      </Text>
    </Stack>
  )
}

function Swatch({ token }) {
  return (
    <Stack direction="row" gap={2} align="center">
      <span
        style={{
          inlineSize: 'var(--size-control-lg)',
          blockSize: 'var(--size-control-lg)',
          borderRadius: 'var(--radius-md)',
          border: 'var(--border-width-1) solid var(--color-border)',
          background: `var(${token})`,
        }}
      />
      <TokenLabel token={token} />
    </Stack>
  )
}

export default {
  title: 'Foundations/Tokens',
  parameters: {
    docs: {
      description: { component: 'Дизайн-токени: кольори, шрифти, відступи, радіуси, тіні.' },
    },
  },
}

export const Colors = {
  render: () => (
    <Stack gap={6}>
      {Object.entries(COLOR_GROUPS).map(([group, tokens]) => (
        <Stack key={group} gap={3}>
          <Heading level={3}>{group}</Heading>
          <Grid minItemWidth="md" gap={3}>
            {tokens.map((token) => (
              <Swatch key={token} token={token} />
            ))}
          </Grid>
        </Stack>
      ))}
    </Stack>
  ),
}

export const Typography = {
  render: () => (
    <Stack gap={3}>
      {FONT_SIZES.map((size) => (
        <Stack key={size} direction="row" gap={4} align="baseline">
          <TokenLabel token={`--font-size-${size}`} />
          <span style={{ fontSize: `var(--font-size-${size})` }}>Дизайн-система</span>
        </Stack>
      ))}
    </Stack>
  ),
}

export const Spacing = {
  render: () => (
    <Stack gap={2}>
      {SPACES.map((space) => (
        <Stack key={space} direction="row" gap={4} align="center">
          <span
            style={{
              inlineSize: `var(--space-${space})`,
              blockSize: 'var(--space-4)',
              background: 'var(--color-primary)',
            }}
          />
          <TokenLabel token={`--space-${space}`} />
        </Stack>
      ))}
    </Stack>
  ),
}

export const Radii = {
  render: () => (
    <Stack direction="row" gap={6}>
      {RADII.map((radius) => (
        <Stack key={radius} gap={2} align="center">
          <span
            style={{
              inlineSize: 'var(--size-avatar-sm)',
              blockSize: 'var(--size-avatar-sm)',
              borderRadius: `var(--radius-${radius})`,
              background: 'var(--color-primary-soft)',
              border: 'var(--border-width-2) solid var(--color-primary)',
            }}
          />
          <TokenLabel token={`--radius-${radius}`} />
        </Stack>
      ))}
    </Stack>
  ),
}

export const Shadows = {
  render: () => (
    <Stack direction="row" gap={6}>
      {SHADOWS.map((shadow) => (
        <Stack key={shadow} gap={2}>
          <span style={{ boxShadow: `var(--shadow-${shadow})`, borderRadius: 'var(--radius-lg)' }}>
            <Card>
              <Text>shadow-{shadow}</Text>
            </Card>
          </span>
          <TokenLabel token={`--shadow-${shadow}`} />
        </Stack>
      ))}
    </Stack>
  ),
}
