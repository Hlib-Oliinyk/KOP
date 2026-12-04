import { useState } from 'react'
import Switch from './Switch'

export default {
  title: 'Atoms/Forms/Switch',
  component: Switch,
  parameters: {
    docs: {
      description: { component: 'Перемикач увімк. / вимк.' },
    },
  },
  args: { label: 'Сповіщення', disabled: false },
  render: function SwitchStory(args) {
    const [checked, setChecked] = useState(args.checked ?? false)
    return <Switch {...args} checked={checked} onChange={(event) => setChecked(event.target.checked)} />
  },
}

export const Off = {}

export const On = { args: { checked: true } }

export const Disabled = { args: { disabled: true } }
