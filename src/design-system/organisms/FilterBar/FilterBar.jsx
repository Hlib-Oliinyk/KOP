import Button from '../../atoms/Button/Button'
import Grid from '../../atoms/Grid/Grid'
import Stack from '../../atoms/Stack/Stack'
import Panel from '../../molecules/Panel/Panel'

function FilterBar({ title, children, onReset, resetLabel = 'Скинути фільтри', canReset = true }) {
  return (
    <Panel as="form" role="search" title={title} onSubmit={(event) => event.preventDefault()}>
      <Grid minItemWidth="sm" gap={3}>
        {children}
      </Grid>
      {onReset && (
        <Stack direction="row">
          <Button onClick={onReset} disabled={!canReset}>
            {resetLabel}
          </Button>
        </Stack>
      )}
    </Panel>
  )
}

export default FilterBar
