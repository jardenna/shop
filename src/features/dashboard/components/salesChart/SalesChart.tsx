import type { SalesStatsResponse } from '../../../../app/api/apiTypes/dashboardApiTypes';
import Card from '../../../../components/cards/Card';
import LineChartComp, {
  type ChartXAxis,
  type ChartYAxis,
} from '../../../../components/reCharts/LineChartComp';
import type { SelectChangeHandler } from '../../../../components/selectbox/Selectbox';
import useDateFormatter from '../../../../hooks/useDateFormatter';
import variables from '../../../../scss/variables.module.scss';
import { kr } from '../../../../shared/constants';
import type { OptionType } from '../../../../shared/types';
import PeriodSelector from '../PeriodSelector';
import './_sales-chart.scss';

interface SalesChartProps {
  data: SalesStatsResponse[];
  labelText: string;
  onSelectPeriod: SelectChangeHandler<OptionType>;
  value: string;
}

const SalesChart = ({
  value,
  onSelectPeriod,
  labelText,
  data,
}: SalesChartProps) => {
  const { formatDate } = useDateFormatter();

  const yAxes: ChartYAxis[] = [
    {
      id: 'orders',
      orientation: 'left',
      domain: [0, 'auto'],
      tickCount: 5,
      allowDecimals: false,
    },
    {
      id: 'revenue',
      orientation: 'right',
      domain: [0, 'auto'],
      tickCount: 5,
      tickFormatter: (value) => `${value.toLocaleString()} ${kr}`,
    },
  ];

  const xAxes: ChartXAxis = {
    dataKey: 'date',
    interval: 4,
    tickFormatter: (value) =>
      formatDate(value, {
        day: 'numeric',
        month: 'short',
      }),
  };

  const tooltipLabelFormatter = (value: string) =>
    formatDate(value, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

  const lines = [
    {
      dataKey: 'revenue',
      color: variables.linechart01,
      yAxisId: 'revenue',
    },
    {
      dataKey: 'orders',
      color: variables.linechart02,
      yAxisId: 'orders',
    },
  ];

  return (
    <Card className="sales-chart">
      <LineChartComp
        data={data}
        lines={lines}
        xAxis={xAxes}
        yAxes={yAxes}
        tooltipLabelFormatter={tooltipLabelFormatter}
        legendControl={
          <PeriodSelector
            onSelectPeriod={onSelectPeriod}
            name="salesPeriod"
            labelText={labelText}
            value={value}
          />
        }
      />
    </Card>
  );
};

export default SalesChart;
