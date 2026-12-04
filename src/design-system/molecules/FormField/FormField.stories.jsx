import FormField from './FormField'
import Input from '../../atoms/Input/Input'
import Select from '../../atoms/Select/Select'

export default {
  title: 'Molecules/FormField',
  component: FormField,
  parameters: {
    docs: {
      description: { component: 'Підпис, поле і підказка або помилка.' },
    },
  },
  argTypes: { children: { control: false } },
  args: { label: 'Електронна пошта', children: <Input type="email" placeholder="name@example.com" /> },
}

export const Default = {}

export const WithHint = { args: { hint: 'Ми не надсилаємо спам' } }

export const WithError = {
  args: {
    error: 'Некоректна адреса',
    children: <Input type="email" defaultValue="name@" invalid />,
  },
}

export const WithSelect = {
  args: {
    label: 'Сортування',
    children: (
      <Select
        options={[
          { value: 'new', label: 'Спочатку нові' },
          { value: 'old', label: 'Спочатку старі' },
        ]}
      />
    ),
  },
}
