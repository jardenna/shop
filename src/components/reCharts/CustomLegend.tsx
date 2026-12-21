import type { LegendPayload } from 'recharts/types/component/DefaultLegendContent';

interface CustomLegendProps {
  legendControl?: React.ReactNode;
  payload?: readonly LegendPayload[];
  onMouseEnter: (item: LegendPayload) => void;
  onMouseLeave: () => void;
}

const CustomLegend = ({
  payload,
  legendControl,
  onMouseEnter,
  onMouseLeave,
}: CustomLegendProps) => (
  <div className="chart-legend">
    <div className="chart-legend-items">
      {payload?.map((item) => (
        <span
          key={String(item.dataKey)}
          className="chart-legend-item"
          onMouseEnter={() => {
            onMouseEnter(item);
          }}
          onMouseLeave={onMouseLeave}
        >
          <span
            className="chart-legend-icon"
            style={{ backgroundColor: String(item.color) }}
          />
          {item.value}
        </span>
      ))}
    </div>
    {legendControl}
  </div>
);

export default CustomLegend;
