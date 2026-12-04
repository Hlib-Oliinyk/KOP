import StatusMessage from './StatusMessage'
import Button from '../../atoms/Button/Button'

export default {
  title: 'Molecules/StatusMessage',
  component: StatusMessage,
  parameters: {
    docs: {
      description: { component: 'Стан екрана: завантаження, порожньо, помилка.' },
    },
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['loading', 'empty', 'error'] },
    titleLevel: { control: 'select', options: [1, 2, 3] },
    action: { control: false },
  },
  args: { variant: 'empty', message: 'Нічого не знайдено' },
}

export const Loading = { args: { variant: 'loading', message: 'Завантаження даних...' } }

export const Empty = {}

export const Failure = {
  args: {
    variant: 'error',
    message: 'Помилка: сервер недоступний',
    action: <Button>Спробувати ще раз</Button>,
  },
}

export const NotFound = {
  args: {
    title: 'Сторінку не знайдено',
    message: 'Такої адреси не існує.',
    action: <Button>На головну</Button>,
  },
}
