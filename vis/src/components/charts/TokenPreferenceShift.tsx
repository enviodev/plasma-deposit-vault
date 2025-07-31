import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Enter, Token } from '../../types';
import { format } from 'date-fns';

interface TokenPreferenceShiftProps {
    data: Enter[];
    tokens: Token[];
}

const TokenPreferenceShift: React.FC<TokenPreferenceShiftProps> = ({ data, tokens }) => {
    // Group deposits by date and token
    const depositsByDate = data.reduce((acc, deposit) => {
        const date = format(new Date(parseInt(deposit.id.split('_')[1]) * 1000), 'yyyy-MM-dd');
        if (!acc[date]) {
            acc[date] = {};
        }
        const tokenSymbol = tokens.find(t => t.address.toLowerCase() === deposit.asset.toLowerCase())?.symbol || 'Unknown';
        acc[date][tokenSymbol] = (acc[date][tokenSymbol] || 0) + parseFloat(deposit.amount);
        return acc;
    }, {} as Record<string, Record<string, number>>);

    const chartData = Object.entries(depositsByDate)
        .map(([date, tokenAmounts]) => ({
            date,
            ...tokenAmounts,
        }))
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    const formatDate = (date: string) => format(new Date(date), 'MMM dd');
    const formatUSD = (value: number) => `$${value.toLocaleString()}`;

    const COLORS = ['#3b82f6', '#6366f1', '#8b5cf6', '#06b6d4'];

    return (
        <div className="h-80">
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
                            backgroundColor: '#111111',
                            border: '1px solid #1a1a1a',
                            borderRadius: '6px',
                            color: '#f5f5f5',
                        }}
                        labelFormatter={(label) => formatDate(label as string)}
                        formatter={(value: number, name: string) => [formatUSD(value), name]}
                    />
                    <Legend />
                    {tokens.map((token, index) => (
                        <Area
                            key={token.symbol}
                            type="monotone"
                            dataKey={token.symbol}
                            stackId="1"
                            stroke={COLORS[index % COLORS.length]}
                            fill={COLORS[index % COLORS.length]}
                            fillOpacity={0.6}
                        />
                    ))}
                </AreaChart>
            </ResponsiveContainer>
            <div className="mt-4 text-center">
                <div className="text-terminal-text-dim text-sm">
                    Token preference evolution over time
                </div>
            </div>
        </div>
    );
};

export default TokenPreferenceShift; 