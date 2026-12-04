import Chart from './Chart'
import { CHART_PALETTE } from '../../tokens/chartPalette'

const sales = [
  { month: 'Січ', online: 40, offline: 24 },
  { month: 'Лют', online: 30, offline: 28 },
  { month: 'Бер', online: 52, offline: 31 },
  { month: 'Кві', online: 47, offline: 35 },
  { month: 'Тра', online: 61, offline: 30 },
]

const shares = [
  { channel: 'Сайт', value: 45 },
  { channel: 'Застосунок', value: 30 },
  { channel: 'Магазин', value: 25, color: CHART_PALETTE[4] },
]

const salesSeries = [
  { key: 'online', label: 'Онлайн' },
  { key: 'offline', label: 'Офлайн' },
]

export default {
  title: 'Organisms/Chart',
  component: Chart,
  parameters: {
    docs: {
      description: { component: 'Графік: bar, line, area, pie.' },
    },
  },
  argTypes: {
    type: { control: 'inline-radio', options: ['bar', 'line', 'area', 'pie'] },
    height: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    data: { control: false },
    series: { control: false },
  },
  args: { type: 'bar', data: sales, xKey: 'month', series: salesSeries, height: 'md', label: 'Продажі' },
}

export const Bar = {}

export const Line = { args: { type: 'line' } }

export const Area = { args: { type: 'area' } }

export const Pie = {
  args: { type: 'pie', data: shares, xKey: 'channel', series: [{ key: 'value', label: 'Частка' }] },
}

export const SingleSeriesWithRowColors = {
  args: {
    data: shares,
    xKey: 'channel',
    series: [{ key: 'value', label: 'Частка' }],
  },
}
