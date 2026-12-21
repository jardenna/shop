import Card from '../../../../components/cards/Card';
import LineChartComp from '../../../../components/reCharts/LineChartComp';
import { kr } from '../../../../shared/constants';
import './_sales-chart.scss';
import data from './testData.json';

const SalesChart = () => (
  <Card className="sales-chart">
    <LineChartComp
      data={data['30']}
      lines={[
        {
          dataKey: 'revenue',
          color: '#214b63',
          yAxisId: 'revenue',
        },
        {
          dataKey: 'orders',
          color: '#498baf',
          yAxisId: 'orders',
        },
      ]}
      xAxis={{
        dataKey: 'date',
        interval: 4,
        tickFormatter: (value) =>
          new Intl.DateTimeFormat('da-DK', {
            day: 'numeric',
            month: 'short',
          }).format(new Date(`${value}T12:00:00`)),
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
          tickFormatter: (value) => `${value.toLocaleString('da-DK')} ${kr}`,
        },
      ]}
      tooltipLabelFormatter={(value) =>
        new Intl.DateTimeFormat('da-DK', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }).format(new Date(`${value}T12:00:00`))
      }
    />
  </Card>
);

export default SalesChart;
