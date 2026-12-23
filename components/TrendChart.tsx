import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendPoint } from '../types';

interface LineConfig {
    dataKey: string;
    name: string;
    stroke: string;
    strokeDasharray?: string;
}
interface TrendChartProps {
  data: TrendPoint[];
  title: string;
  lines: LineConfig[];
}

const TrendChart: React.FC<TrendChartProps> = ({ data, title, lines }) => {
  return (
    <div className="bg-brand-surface border border-brand-border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-brand-secondary mb-4">{title}</h3>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
            <XAxis dataKey="month" stroke="#8B949E" />
            <YAxis stroke="#8B949E" />
            <Tooltip
                contentStyle={{ 
                    backgroundColor: '#161B22', 
                    borderColor: '#30363D',
                    color: '#C9D1D9'
                }}
            />
            <Legend wrapperStyle={{color: '#C9D1D9'}}/>
            {lines.map(line => (
                <Line 
                    key={line.dataKey}
                    type="monotone" 
                    dataKey={line.dataKey} 
                    name={line.name}
                    stroke={line.stroke} 
                    strokeDasharray={line.strokeDasharray}
                    strokeWidth={2} 
                    dot={{ r: 4, fill: line.stroke }} 
                    activeDot={{ r: 8 }} 
                />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TrendChart;