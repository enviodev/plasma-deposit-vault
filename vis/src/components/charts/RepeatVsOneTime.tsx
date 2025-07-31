import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { User } from '../../types';

interface RepeatVsOneTimeProps {
    data: User[];
}

const RepeatVsOneTime: React.FC<RepeatVsOneTimeProps> = ({ data }) => {
    const oneTimeDepositors = data.filter(user => user.depositCount === 1).length;
    const repeatDepositors = data.filter(user => user.depositCount > 1).length;

    const chartData = [
        { name: 'One-Time', value: oneTimeDepositors, color: '#EA5B6F' },
        { name: 'Repeat', value: repeatDepositors, color: '#77BEF0' },
    ];

    const totalUsers = oneTimeDepositors + repeatDepositors;
    const repeatPercentage = ((repeatDepositors / totalUsers) * 100).toFixed(1);

    return (
        <div className="h-[500px]">
            <div className="h-2/3">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, value, percent }) => `${name}: ${value} (${(percent * 100).toFixed(0)}%)`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                        >
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#333333',
                                border: '1px solid #444444',
                                borderRadius: '6px',
                                color: '#f5f5f5',
                            }}
                            formatter={(value: number, name: string) => [value, name]}
                        />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="h-1/3 space-y-2">
                <div className="text-center">
                    <div className="text-terminal-success text-lg font-bold">
                        {repeatPercentage}%
                    </div>
                    <div className="text-terminal-text-dim text-sm">
                        of users made multiple deposits
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-terminal-surface border border-terminal-border rounded p-3">
                        <div className="text-terminal-error text-2xl font-bold">
                            {oneTimeDepositors}
                        </div>
                        <div className="text-terminal-text-dim text-xs">
                            One-Time Depositors
                        </div>
                    </div>
                    <div className="bg-terminal-surface border border-terminal-border rounded p-3">
                        <div className="text-terminal-success text-2xl font-bold">
                            {repeatDepositors}
                        </div>
                        <div className="text-terminal-text-dim text-xs">
                            Repeat Depositors
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RepeatVsOneTime; 