import Card from '../../../../components/cards/Card';
import LineChartComp from '../../../../components/reCharts/LineChartComp';
import './_sales-chart.scss';

const SalesChart = () => (
  <Card className="sales-chart">
    <LineChartComp />
  </Card>
);

export default SalesChart;
