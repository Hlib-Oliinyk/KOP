import StatCard from './StatCard'
import Grid from '../../atoms/Grid/Grid'

export default {
  title: 'Molecules/StatCard',
  component: StatCard,
  parameters: {
    docs: {
      description: { component: 'KPI-картка.' },
    },
  },
  argTypes: { trend: { control: 'inline-radio', options: ['neutral', 'up', 'down'] } },
  args: { label: 'Виручка', value: '12 400 грн', caption: 'за останній тиждень', trend: 'neutral' },
}

export const Neutral = {}

export const Up = { args: { caption: '+12% до минулого тижня', trend: 'up' } }

export const Down = { args: { caption: '-4% до минулого тижня', trend: 'down' } }

export const Row = {
  render: () => (
    <Grid minItemWidth="sm">
      <StatCard label="Користувачі" value={1284} caption="+8%" trend="up" />
      <StatCard label="Замовлення" value={312} caption="-2%" trend="down" />
      <StatCard label="Конверсія" value="3.1%" caption="без змін" />
    </Grid>
  ),
}
