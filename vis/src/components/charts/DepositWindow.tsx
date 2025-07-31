import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { User } from '../../types';
import { format, startOfDay, endOfDay } from 'date-fns';

interface DepositWindowProps {
    data: User[];
}

const DepositWindow: React.FC<DepositWindowProps> = ({ data }) => {
    // Group users by their first deposit date
    const depositByDate = data.reduce((acc, user) => {
        const date = format(new Date(parseInt(user.firstDepositTimestamp) * 1000), 'yyyy-MM-dd');
        acc[date] = (acc[date] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const chartData = Object.entries(depositByDate)
        .map(([date, count]) => ({
            date,
            count,
        }))
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    const formatDate = (date: string) => format(new Date(date), 'MMM dd');

    const totalUsers = data.length;
    const peakDay = chartData.reduce((max, item) => item.count > max.count ? item : max, chartData[0]);

    return (
        <div className="h-96">
            <div className="h-3/5">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                        <XAxis
                            dataKey="date"
                            tickFormatter={formatDate}
                            stroke="#a0a0a0"
                            fontSize={12}
                        />
                        <YAxis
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
                            formatter={(value: number) => [value, 'New Users']}
                        />
                        <Bar
                            dataKey="count"
                            fill="#FF894F"
                            radius={[2, 2, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <div className="h-2/5 text-center">
                <div className="text-terminal-info text-lg font-bold">
                    {peakDay?.count || 0}
                </div>
                <div className="text-terminal-text-dim text-sm">
                    Peak new users on {peakDay ? formatDate(peakDay.date) : 'N/A'}
                </div>
                <div className="text-terminal-text-dim text-xs mt-1">
                    Total: {totalUsers} users across {chartData.length} days
                </div>
            </div>
        </div>
    );
};

export default DepositWindow; 