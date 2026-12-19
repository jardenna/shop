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

// #region Sample data
const data = [
  { date: '2026-12-13', revenue: 4300, orders: 3200 },
  { date: '2026-12-14', revenue: 6200, orders: 4100 },
  { date: '2026-12-15', revenue: 5100, orders: 2800 },
];
// #endregion

const LINE_COLORS: Record<string, string> = {
  revenue: '#8884d8',
  orders: '#82ca9d',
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
        maxWidth: '500px',
        height: '100%',
        maxHeight: '30vh',
        aspectRatio: 1.618,
      }}
      responsive
      data={data}
      margin={{ top: 5, right: 0, left: 0, bottom: 5 }}
    >
      <CartesianGrid />
      <XAxis dataKey="date" />
      <YAxis width="auto" />
      <Tooltip />
      <Legend onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} />
      {Object.entries(LINE_COLORS).map(([key, color]) => (
        <Line
          key={key}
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
