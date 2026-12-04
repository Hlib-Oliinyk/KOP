import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { CHART_PALETTE } from '../../tokens/chartPalette'
import { cx } from '../../utils/cx'
import './Chart.css'

const CARTESIAN_CHARTS = {
  bar: BarChart,
  line: LineChart,
  area: AreaChart,
}

const CHART_MARGIN = { top: 8, right: 16, bottom: 8, left: -16 }
const BAR_RADIUS = [4, 4, 0, 0]

const TOOLTIP_PROPS = {
  contentStyle: {
    background: 'var(--color-surface)',
    border: 'var(--border-width-1) solid var(--color-border)',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-md)',
  },
  labelStyle: { color: 'var(--color-text)', fontWeight: 'var(--font-weight-semibold)' },
}

function getPaletteColor(index) {
  return CHART_PALETTE[index % CHART_PALETTE.length]
}

function getRowColor(row, index) {
  return row.color ?? getPaletteColor(index)
}

function renderSeries(type, series, data) {
  const useRowColors = series.length === 1 && data.some((row) => row.color)

  return series.map((item, index) => {
    const color = item.color ?? getPaletteColor(index)

    if (type === 'bar') {
      return (
        <Bar key={item.key} dataKey={item.key} name={item.label} fill={color} radius={BAR_RADIUS}>
          {useRowColors && data.map((row, rowIndex) => <Cell key={rowIndex} fill={getRowColor(row, rowIndex)} />)}
        </Bar>
      )
    }

    if (type === 'line') {
      return <Line key={item.key} type="monotone" dataKey={item.key} name={item.label} stroke={color} />
    }

    return <Area key={item.key} type="monotone" dataKey={item.key} name={item.label} stroke={color} fill={color} />
  })
}

function PieChartView({ data, xKey, series }) {
  return (
    <PieChart>
      <Pie data={data} dataKey={series[0].key} nameKey={xKey} name={series[0].label} outerRadius="75%" label>
        {data.map((row, index) => (
          <Cell key={row[xKey]} fill={getRowColor(row, index)} />
        ))}
      </Pie>
      <Tooltip {...TOOLTIP_PROPS} />
      <Legend />
    </PieChart>
  )
}

function CartesianChartView({ type, data, xKey, series }) {
  const ChartComponent = CARTESIAN_CHARTS[type]

  return (
    <ChartComponent data={data} margin={CHART_MARGIN}>
      <CartesianGrid vertical={false} />
      <XAxis dataKey={xKey} tickLine={false} />
      <YAxis allowDecimals={false} tickLine={false} />
      <Tooltip {...TOOLTIP_PROPS} />
      {series.length > 1 && <Legend />}
      {renderSeries(type, series, data)}
    </ChartComponent>
  )
}

function Chart({ type = 'bar', data, xKey, series, height = 'md', label }) {
  return (
    <div className={cx('ds-chart', `ds-chart--${height}`)} role="figure" aria-label={label}>
      <ResponsiveContainer width="100%" height="100%">
        {type === 'pie' ? (
          <PieChartView data={data} xKey={xKey} series={series} />
        ) : (
          <CartesianChartView type={type} data={data} xKey={xKey} series={series} />
        )}
      </ResponsiveContainer>
    </div>
  )
}

export default Chart
