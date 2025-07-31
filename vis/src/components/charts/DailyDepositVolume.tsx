import React from 'react';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { DailyDepositAggregate } from '../../types';
import { format } from 'date-fns';

interface DailyDepositVolumeProps {
    data: DailyDepositAggregate[];
}

const DailyDepositVolume: React.FC<DailyDepositVolumeProps> = ({ data }) => {
    const chartData = data.map(item => ({
        date: item.date,
        amount: parseFloat(item.totalAmountUSD),
        count: item.depositCount,
    }));

    const formatUSD = (value: number) => `$${value.toLocaleString()}`;
    const formatDate = (date: string) => format(new Date(date), 'MMM dd');

    return (
        <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                    <XAxis
                        dataKey="date"
                        tickFormatter={formatDate}
                        stroke="#a0a0a0"
                        fontSize={12}
                    />
                    <YAxis
                        yAxisId="left"
                        tickFormatter={formatUSD}
                        stroke="#a0a0a0"
                        fontSize={12}
                    />
                    <YAxis
                        yAxisId="right"
                        orientation="right"
                        stroke="#a0a0a0"
                        fontSize={12}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: '#111111',
                            border: '1px solid #1a1a1a',
                            borderRadius: '6px',
                            color: '#f5f5f5',
                        }}
                        labelFormatter={(label) => formatDate(label as string)}
                        formatter={(value: number, name: string) => [
                            name === 'amount' ? formatUSD(value) : value.toString(),
                            name === 'amount' ? 'USD Volume' : 'Deposit Count'
                        ]}
                    />
                    <Legend />
                    <Bar
                        dataKey="amount"
                        fill="#6366f1"
                        yAxisId="left"
                        radius={[2, 2, 0, 0]}
                    />
                    <Line
                        type="monotone"
                        dataKey="count"
                        stroke="#f59e0b"
                        strokeWidth={2}
                        yAxisId="right"
                        dot={{ fill: '#f59e0b', strokeWidth: 2, r: 3 }}
                        activeDot={{ r: 5, stroke: '#f59e0b', strokeWidth: 2 }}
                    />
                </ComposedChart>
            </ResponsiveContainer>
            <div className="text-center mt-4">
                <div className="text-terminal-text-dim text-sm">
                    Peak Day: ${Math.max(...chartData.map(d => d.amount)).toLocaleString()}
                </div>
            </div>
        </div>
    );
};

export default DailyDepositVolume; 