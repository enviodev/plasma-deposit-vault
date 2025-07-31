import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DailyDepositAggregate } from '../../types';
import { format } from 'date-fns';

interface CumulativeDepositsProps {
    data: DailyDepositAggregate[];
}

const CumulativeDeposits: React.FC<CumulativeDepositsProps> = ({ data }) => {
    const cumulativeData = data.reduce((acc, item, index) => {
        const previousTotal = index > 0 ? acc[index - 1].cumulative : 0;
        const currentAmount = parseFloat(item.totalAmountUSD);
        acc.push({
            date: item.date,
            cumulative: previousTotal + currentAmount,
            daily: currentAmount,
        });
        return acc;
    }, [] as Array<{ date: string; cumulative: number; daily: number }>);

    const formatUSD = (value: number) => `$${value.toLocaleString()}`;
    const formatDate = (date: string) => format(new Date(date), 'MMM dd');

    return (
        <div className="h-96 pb-8">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={cumulativeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                    <XAxis
                        dataKey="date"
                        tickFormatter={formatDate}
                        stroke="#a0a0a0"
                        fontSize={12}
                    />
                    <YAxis
                        tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
                        stroke="#a0a0a0"
                        fontSize={12}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: '#333333',
                            border: '1px solid #444444',
                            borderRadius: '6px',
                            color: '#f5f5f5',
                        }}
                        labelFormatter={(label) => formatDate(label as string)}
                        formatter={(value: number) => [formatUSD(value), 'Cumulative USD']}
                    />
                    <Line
                        type="monotone"
                        dataKey="cumulative"
                        stroke="#77BEF0"
                        strokeWidth={2}
                        dot={{ fill: '#77BEF0', strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6, stroke: '#77BEF0', strokeWidth: 2 }}
                    />
                </LineChart>
            </ResponsiveContainer>
            <div className="text-center mt-4">
                <div className="text-terminal-text-dim text-sm">
                    Total: ${cumulativeData[cumulativeData.length - 1]?.cumulative.toLocaleString() || 0}
                </div>
            </div>
        </div>
    );
};

export default CumulativeDeposits; 