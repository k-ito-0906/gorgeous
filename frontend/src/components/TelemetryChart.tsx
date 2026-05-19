// frontend/src/components/TelemetryChart.tsx
import {
  ResponsiveContainer,
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Line,
} from "recharts";

interface Props {
  data: Array<Record<string, number | string>>;
  dataKey: string;
  color: string;
  unit: string;
}

export function TelemetryChart({ data, dataKey, color, unit }: Props) {
  return (
    <div style={{ width: '100%', height: '160px', marginTop: '16px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#164e63" opacity={0.5} />
          <XAxis 
            dataKey="time" 
            stroke="#0891b2" 
            fontSize={10} 
            tickMargin={5}
          />
          <YAxis 
            stroke="#0891b2" 
            fontSize={10} 
            domain={['auto', 'auto']}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#030712', 
              borderColor: '#164e63',
              color: color
            }}
            itemStyle={{ color: color }}
            formatter={(value: number) => [`${value} ${unit}`, String(dataKey).toUpperCase()]}
          />
          <Line 
            type="monotone" 
            dataKey={dataKey} 
            stroke={color} 
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}