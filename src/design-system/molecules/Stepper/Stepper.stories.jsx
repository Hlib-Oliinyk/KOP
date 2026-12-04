import { useState } from 'react'
import Stepper from './Stepper'

export default {
  title: 'Molecules/Stepper',
  component: Stepper,
  parameters: {
    docs: {
      description: { component: 'Лічильник з кнопками плюс і мінус.' },
    },
  },
  args: { value: 2, min: 0, max: 5, step: 1, label: 'Кількість' },
  render: function StepperStory(args) {
    const [value, setValue] = useState(args.value)
    return <Stepper {...args} value={value} onChange={setValue} />
  },
}

export const Default = {}

export const AtMinimum = { args: { value: 0 } }

export const AtMaximum = { args: { value: 5 } }
