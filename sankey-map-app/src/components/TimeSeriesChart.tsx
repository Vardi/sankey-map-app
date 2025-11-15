import React, { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { YearlyPatientFlow } from '../types';

interface TimeSeriesChartProps {
  data: YearlyPatientFlow[];
  sourceName: string;
  targetName: string;
}

// Calculate linear regression for trend line
const calculateTrendLine = (data: YearlyPatientFlow[]) => {
  const n = data.length;
  if (n === 0) return [];

  // Calculate means
  const meanX = data.reduce((sum, _, i) => sum + i, 0) / n;
  const meanY = data.reduce((sum, d) => sum + d.patients, 0) / n;

  // Calculate slope and intercept
  let numerator = 0;
  let denominator = 0;

  data.forEach((d, i) => {
    numerator += (i - meanX) * (d.patients - meanY);
    denominator += (i - meanX) * (i - meanX);
  });

  const slope = numerator / denominator;
  const intercept = meanY - slope * meanX;

  // Generate trend line points
  return data.map((d, i) => ({
    year: d.year,
    trend: Math.round(slope * i + intercept),
  }));
};

export const TimeSeriesChart: React.FC<TimeSeriesChartProps> = ({
  data,
  sourceName,
  targetName,
}) => {
  const trendData = useMemo(() => calculateTrendLine(data), [data]);

  // Merge actual data with trend data
  const chartData = useMemo(() => {
    return data.map((d, i) => ({
      year: d.year,
      patients: d.patients,
      trend: trendData[i]?.trend || 0,
    }));
  }, [data, trendData]);

  // Calculate statistics
  const stats = useMemo(() => {
    if (data.length < 2) return null;

    const first = data[0].patients;
    const last = data[data.length - 1].patients;
    const change = last - first;
    const percentChange = ((change / first) * 100).toFixed(1);
    const avgAnnualGrowth = (change / (data.length - 1)).toFixed(0);

    return {
      startYear: data[0].year,
      endYear: data[data.length - 1].year,
      startValue: first,
      endValue: last,
      change,
      percentChange,
      avgAnnualGrowth,
    };
  }, [data]);

  return (
    <div className="time-series-chart">
      <h4>
        Historical Patient Flow: {sourceName} → {targetName}
      </h4>

      {stats && (
        <div className="chart-stats">
          <div className="stat-item">
            <span className="stat-label">
              {stats.startYear} - {stats.endYear}:
            </span>
            <span className={`stat-value ${stats.change >= 0 ? 'positive' : 'negative'}`}>
              {stats.change >= 0 ? '+' : ''}
              {stats.change} patients ({stats.percentChange >= '0' ? '+' : ''}
              {stats.percentChange}%)
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Avg. annual change:</span>
            <span className="stat-value">
              {stats.avgAnnualGrowth >= '0' ? '+' : ''}
              {stats.avgAnnualGrowth} patients/year
            </span>
          </div>
        </div>
      )}

      <ResponsiveContainer width="100%" height={250}>
        <LineChart
          data={chartData}
          margin={{ top: 10, right: 10, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
          <XAxis
            dataKey="year"
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => value.toString()}
          />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              background: 'white',
              border: '1px solid #ccc',
              borderRadius: '4px',
              fontSize: '12px',
            }}
            labelFormatter={(value) => `Year: ${value}`}
            formatter={(value: number, name: string) => [
              value.toLocaleString(),
              name === 'patients' ? 'Patients' : 'Trend',
            ]}
          />
          <Legend
            wrapperStyle={{ fontSize: '12px' }}
            iconType="line"
          />
          <Line
            type="monotone"
            dataKey="patients"
            stroke="#339af0"
            strokeWidth={2}
            dot={{ fill: '#339af0', r: 4 }}
            activeDot={{ r: 6 }}
            name="Patients"
          />
          <Line
            type="monotone"
            dataKey="trend"
            stroke="#ff6b6b"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
            name="Trend"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
