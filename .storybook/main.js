import { defineMain } from '@storybook/react-vite/node'

function normalizeWindowsDriveLetter() {
  const cwd = process.cwd()
  const normalized = cwd.replace(/^[a-z]:/, (drive) => drive.toUpperCase())
  if (normalized !== cwd) process.chdir(normalized)
}

normalizeWindowsDriveLetter()

export default defineMain({
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-themes'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
})
