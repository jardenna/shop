import { useCallback, useState } from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { kr } from '../../features/currency/currencyConverterUtil';
import chartData from './testData.json';

const LINE_COLORS: Record<string, string> = {
  revenue: '#214b63',
  orders: '#498baf',
};

const DEFAULT_OPACITY: Record<string, number> = {
  revenue: 1,
  orders: 1,
};

function LineChartComp() {
  const [opacity, setOpacity] = useState(DEFAULT_OPACITY);
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const handleMouseEnter = useCallback(
    (o: { dataKey?: string | number | ((obj: unknown) => unknown) }) => {
      const { dataKey } = o;
      if (typeof dataKey === 'string') {
        setOpacity((prev) => ({ ...prev, [dataKey]: 0.5 }));
        setActiveKey(dataKey);
      }
    },
    [],
  );

  const handleMouseLeave = useCallback(
    (o: { dataKey?: string | number | ((obj: unknown) => unknown) }) => {
      const { dataKey } = o;
      if (typeof dataKey === 'string') {
        setOpacity((prev) => ({ ...prev, [dataKey]: 1 }));
        setActiveKey(null);
      }
    },
    [],
  );

  return (
    <LineChart
      style={{
        width: '100%',
        height: '100%',
        maxHeight: '30vh',
        aspectRatio: 1.618,
      }}
      responsive
      data={chartData['7']}
      margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
    >
      <Legend
        wrapperStyle={{
          position: 'static',
          marginBottom: 8,
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        labelStyle={{
          textTransform: 'uppercase',
        }}
        iconType="circle"
      />
      <CartesianGrid />
      <XAxis dataKey="date" />
      {/* <YAxis
        yAxisId="orders"
        orientation="left"
        width="auto"
        allowDecimals={false}
      /> */}
      <XAxis
        dataKey="date"
        width="auto"
        allowDecimals={false}
        tickFormatter={(value: string) =>
          new Intl.DateTimeFormat('da-DK', {
            day: 'numeric',
            month: 'short',
          }).format(new Date(`${value}T12:00:00`))
        }
      />
      <YAxis
        yAxisId="orders"
        orientation="left"
        width="auto"
        allowDecimals={false}
        domain={[0, 'auto']}
        tickCount={5}
      />
      <YAxis
        yAxisId="revenue"
        orientation="right"
        width="auto"
        domain={[0, 'auto']}
        tickCount={5}
        tickFormatter={(value: number) =>
          `${value.toLocaleString('da-DK')} ${kr}`
        }
      />
      <Tooltip
        defaultIndex={3}
        contentStyle={{
          boxShadow: 'rgb($color-gray-70, 0.2) 0 2px 8px 0',
          borderRadius: 4,
        }}
        labelStyle={{ margin: 0, fontWeight: 700 }}
        labelFormatter={(value) => {
          if (typeof value !== 'string') {
            return '';
          }

          return new Intl.DateTimeFormat('da-DK', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          }).format(new Date(`${value}T12:00:00`));
        }}
      />

      {Object.entries(LINE_COLORS).map(([key, color]) => (
        <Line
          key={key}
          yAxisId={key}
          type="monotone"
          dataKey={key}
          stroke={color}
          strokeOpacity={opacity[key]}
          zIndex={activeKey === key ? 10 : undefined}
        />
      ))}
    </LineChart>
  );
}

export default LineChartComp;
