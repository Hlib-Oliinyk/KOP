import { useDispatch, useSelector } from 'react-redux'
import { Chart, Panel, SegmentedControl } from '../../design-system'
import { CHART_TYPE_LABELS } from '../../constants/charts'
import { selectChartType, setChartType } from '../../store/chartsSlice'

function ChartWidget({ chartId, title, description, types, data, xKey, series }) {
  const savedType = useSelector((state) => selectChartType(state, chartId))
  const dispatch = useDispatch()
  const chartType = types.includes(savedType) ? savedType : types[0]

  const typeOptions = types.map((type) => ({ value: type, label: CHART_TYPE_LABELS[type] }))
  const handleTypeChange = (type) => dispatch(setChartType({ chartId, chartType: type }))

  return (
    <Panel
      title={title}
      description={description}
      actions={
        <SegmentedControl label="Тип графіка" options={typeOptions} value={chartType} onChange={handleTypeChange} />
      }
    >
      <Chart type={chartType} data={data} xKey={xKey} series={series} label={title} />
    </Panel>
  )
}

export default ChartWidget
