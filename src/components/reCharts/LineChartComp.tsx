import { useState, type ReactNode } from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart as RechartsLineChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import CustomLegend from './CustomLegend';

interface ChartLine {
  color: string;
  dataKey: string;
  yAxisId: string;
  strokeWidth?: number;
  type?: 'monotone' | 'linear' | 'step';
}

export interface ChartYAxis {
  id: string;
  orientation: 'left' | 'right';
  allowDecimals?: boolean;
  domain?: [number, 'auto' | number];
  tickCount?: number;
  tickFormatter?: (value: number) => string;
}

export interface ChartXAxis {
  dataKey: string;
  interval?: number | 'preserveEnd' | 'preserveStart' | 'preserveStartEnd';
  tickFormatter?: (value: string) => string;
}

interface LineChartProps<T extends Record<keyof T, string | number>> {
  data: T[];
  lines: ChartLine[];
  xAxis: ChartXAxis;
  yAxes: ChartYAxis[];
  legendControl?: ReactNode;
  tooltipLabelFormatter?: (value: string) => string;
}

function LineChartComp<T extends Record<keyof T, string | number>>({
  data,
  lines,
  xAxis,
  yAxes,
  legendControl,
  tooltipLabelFormatter,
}: LineChartProps<T>) {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const handleMouseEnter = (item: {
    dataKey?: string | number | ((obj: unknown) => unknown);
  }) => {
    if (typeof item.dataKey === 'string') {
      setActiveKey(item.dataKey);
    }
  };

  const handleMouseLeave = () => {
    setActiveKey(null);
  };

  return (
    <RechartsLineChart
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
        content={(props) => (
          <CustomLegend
            {...props}
            legendControl={legendControl}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          />
        )}
        wrapperStyle={{
          position: 'static',
          marginBottom: 8,
        }}
      />

      <CartesianGrid />

      <XAxis
        dataKey={xAxis.dataKey}
        interval={xAxis.interval}
        tickFormatter={xAxis.tickFormatter}
      />

      {yAxes.map((axis) => (
        <YAxis
          key={axis.id}
          yAxisId={axis.id}
          orientation={axis.orientation}
          width="auto"
          domain={axis.domain}
          tickCount={axis.tickCount}
          allowDecimals={axis.allowDecimals}
          tickFormatter={axis.tickFormatter}
        />
      ))}

      <Tooltip
        contentStyle={{
          boxShadow: 'rgb($color-gray-70, 0.2) 0 2px 8px 0',
          borderRadius: 4,
        }}
        labelStyle={{ margin: 0, fontWeight: 700 }}
        labelFormatter={(value) =>
          typeof value === 'string'
            ? (tooltipLabelFormatter?.(value) ?? value)
            : ''
        }
      />

      {lines.map((line) => (
        <Line
          key={line.dataKey}
          yAxisId={line.yAxisId}
          type={line.type ?? 'monotone'}
          dataKey={line.dataKey}
          stroke={line.color}
          strokeWidth={line.strokeWidth ?? 1}
          strokeOpacity={activeKey === line.dataKey ? 0.5 : 1}
          zIndex={activeKey === line.dataKey ? 10 : undefined}
        />
      ))}
    </RechartsLineChart>
  );
}

export default LineChartComp;
