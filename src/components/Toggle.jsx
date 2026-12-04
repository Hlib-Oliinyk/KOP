import { useDispatch, useSelector } from 'react-redux'
import { Panel, Switch, Text } from '../design-system'
import { selectIsNormal, setIsNormal } from '../store/settingsSlice'

function Toggle() {
  const isNormal = useSelector(selectIsNormal)
  const dispatch = useDispatch()

  return (
    <Panel title="Одиниці виміру">
      <Switch
        label={isNormal ? 'м / кг' : 'ft / lbs'}
        checked={isNormal}
        onChange={(event) => dispatch(setIsNormal(event.target.checked))}
      />
      <Text size="xs" tone="muted">
        Впливає на зріст і вагу в таблиці, списку та на сторінці покемона
      </Text>
    </Panel>
  )
}

export default Toggle
