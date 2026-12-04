import { useDispatch, useSelector } from 'react-redux'
import { Button } from '../../design-system'
import { selectTheme, toggleTheme } from '../../store/settingsSlice'

function ThemeToggle() {
  const theme = useSelector(selectTheme)
  const dispatch = useDispatch()
  const isDark = theme === 'dark'

  return (
    <Button size="sm" shape="pill" onClick={() => dispatch(toggleTheme())}>
      {isDark ? 'Світла тема' : 'Темна тема'}
    </Button>
  )
}

export default ThemeToggle
