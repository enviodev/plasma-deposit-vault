import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { DailyDepositAggregate } from '../../types';
import { format, subDays } from 'date-fns';

interface FinalRushProps {
    data: DailyDepositAggregate[];
}

const FinalRush: React.FC<FinalRushProps> = ({ data }) => {
    // Get the last 7 days of data
    const last7Days = data.slice(-7);

    const chartData = last7Days.map(item => ({
        date: item.date,
        amount: parseFloat(item.totalAmountUSD),
        count: item.depositCount,
    }));

    const formatUSD = (value: number) => `$${value.toLocaleString()}`;
    const formatDate = (date: string) => format(new Date(date), 'MMM dd');

    const totalLast7Days = chartData.reduce((sum, item) => sum + item.amount, 0);
    const avgDaily = totalLast7Days / 7;

    return (
        <div className="h-96">
            <div className="h-4/5">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                        <XAxis
                            dataKey="date"
                            tickFormatter={formatDate}
                            stroke="#a0a0a0"
                            fontSize={12}
                        />
                        <YAxis
                            tickFormatter={formatUSD}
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
                            formatter={(value: number, name: string) => [
                                formatUSD(value),
                                name === 'amount' ? 'USD Volume' : 'Deposit Count'
                            ]}
                        />
                        <Area
                            type="monotone"
                            dataKey="amount"
                            stroke="#EA5B6F"
                            fill="#EA5B6F"
                            fillOpacity={0.3}
                            strokeWidth={2}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
            <div className="h-1/5 text-center">
                <div className="text-terminal-error text-lg font-bold">
                    ${totalLast7Days.toLocaleString()}
                </div>
                <div className="text-terminal-text-dim text-sm">
                    Total in last 7 days (Avg: ${avgDaily.toLocaleString()}/day)
                </div>
            </div>
        </div>
    );
};

export default FinalRush; 