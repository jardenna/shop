import Card from '../../../../components/cards/Card';
import LineChartComp from '../../../../components/reCharts/LineChartComp';
import useDateFormatter from '../../../../hooks/useDateFormatter';
import variables from '../../../../scss/variables.module.scss';
import { kr } from '../../../../shared/constants';
import './_sales-chart.scss';
import data from './testData.json';

const SalesChart = () => {
  const { formatDate } = useDateFormatter();

  return (
    <Card className="sales-chart">
      <LineChartComp
        data={data['30']}
        lines={[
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
        ]}
        xAxis={{
          dataKey: 'date',
          interval: 4,
          tickFormatter: (value) =>
            formatDate(value, {
              day: 'numeric',
              month: 'short',
            }),
        }}
        yAxes={[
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
        ]}
        tooltipLabelFormatter={(value) =>
          formatDate(value, {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })
        }
      />
    </Card>
  );
};

export default SalesChart;
