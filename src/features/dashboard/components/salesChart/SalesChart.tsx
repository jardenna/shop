import Card from '../../../../components/cards/Card';
import LineChartComp, {
  type ChartXAxis,
  type ChartYAxis,
} from '../../../../components/reCharts/LineChartComp';
import useDateFormatter from '../../../../hooks/useDateFormatter';
import variables from '../../../../scss/variables.module.scss';
import { kr } from '../../../../shared/constants';
import './_sales-chart.scss';
import data from './testData.json';

const SalesChart = () => {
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
        data={data['30']}
        lines={lines}
        xAxis={xAxes}
        yAxes={yAxes}
        tooltipLabelFormatter={tooltipLabelFormatter}
        legendControl={<div>HELLO</div>}
      />
    </Card>
  );
};

export default SalesChart;
