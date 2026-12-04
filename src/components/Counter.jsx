import { useState } from 'react'
import { Button, Panel, Stack, Stepper } from '../design-system'

function Counter({ label = 'Розмір команди', min = 0, max = 6 }) {
  const [count, setCount] = useState(min)

  return (
    <Panel title={label}>
      <Stack gap={3} align="start">
        <Stepper value={count} onChange={setCount} min={min} max={max} label={label} />
        <Button size="sm" onClick={() => setCount(min)} disabled={count === min}>
          Скинути
        </Button>
      </Stack>
    </Panel>
  )
}

export default Counter
