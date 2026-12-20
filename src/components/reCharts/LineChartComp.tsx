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

// #region Sample data
const data = [
  { date: '2026-12-13', revenue: 4300, orders: 32 },
  { date: '2026-12-14', revenue: 6200, orders: 41 },
  { date: '2026-12-15', revenue: 5100, orders: 28 },
];
// #endregion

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
      data={data}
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
      <YAxis
        yAxisId="orders"
        orientation="left"
        width="auto"
        allowDecimals={false}
      />
      <YAxis
        yAxisId="revenue"
        orientation="right"
        width="auto"
        tickFormatter={(value) => `${value} ${kr}`}
      />
      <Tooltip
        defaultIndex={3}
        contentStyle={{
          boxShadow: 'rgb($color-gray-70, 0.2) 0 2px 8px 0',
          borderRadius: 4,
        }}
        labelStyle={{ margin: 0, fontWeight: 700 }}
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
