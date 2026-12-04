import { useState } from 'react'
import SegmentedControl from './SegmentedControl'

const options = [
  { value: 'day', label: 'День' },
  { value: 'week', label: 'Тиждень' },
  { value: 'month', label: 'Місяць' },
]

export default {
  title: 'Molecules/SegmentedControl',
  component: SegmentedControl,
  parameters: {
    docs: {
      description: { component: 'Перемикач режимів.' },
    },
  },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md'] }, options: { control: false } },
  args: { options, label: 'Період', size: 'sm', value: 'week' },
  render: function SegmentedControlStory(args) {
    const [value, setValue] = useState(args.value)
    return <SegmentedControl {...args} value={value} onChange={setValue} />
  },
}

export const Small = {}

export const Medium = { args: { size: 'md' } }
