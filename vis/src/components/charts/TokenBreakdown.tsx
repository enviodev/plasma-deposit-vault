import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Token } from '../../types';

interface TokenBreakdownProps {
    data: Token[];
}

const TokenBreakdown: React.FC<TokenBreakdownProps> = ({ data }) => {
    const COLORS = ['#77BEF0', '#FFCB61', '#FF894F', '#EA5B6F'];

    const chartData = data.map((token, index) => {
        // The totalDeposits field is already normalized to 18 decimals by the indexer
        // We just need to convert from wei to USD units
        const value = parseFloat(token.totalDeposits) / Math.pow(10, 18);

        return {
            name: token.symbol,
            value: value,
            address: token.address,
            depositCount: token.depositCount,
        };
    });

    const formatUSD = (value: number) => `$${value.toLocaleString()}`;

    return (
        <div className="h-96">
            <div className="h-2/3">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                        >
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#333333',
                                border: '1px solid #444444',
                                borderRadius: '6px',
                                color: '#f5f5f5',
                            }}
                            formatter={(value: number, name: string) => [formatUSD(value), name]}
                        />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="h-1/3 space-y-2">
                {chartData.map((token, index) => (
                    <div key={token.address} className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-2">
                            <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: COLORS[index % COLORS.length] }}
                            />
                            <span className="text-terminal-accent">{token.name}</span>
                        </div>
                        <div className="text-terminal-text-dim">
                            {token.depositCount} deposits
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TokenBreakdown; 