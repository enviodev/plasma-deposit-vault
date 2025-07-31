import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis } from 'recharts';
import { Enter } from '../../types';

interface SharesVsDepositsProps {
    data: Enter[];
}

const SharesVsDeposits: React.FC<SharesVsDepositsProps> = ({ data }) => {
    const chartData = data.map(deposit => ({
        amount: parseFloat(deposit.amount),
        shares: parseFloat(deposit.shares),
        ratio: parseFloat(deposit.shares) / parseFloat(deposit.amount),
        asset: deposit.asset,
    }));

    const formatNumber = (value: number) => value.toLocaleString();
    const formatRatio = (value: number) => value.toFixed(4);

    return (
        <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
                <ScatterChart>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                    <XAxis
                        type="number"
                        dataKey="amount"
                        name="Deposit Amount"
                        stroke="#a0a0a0"
                        fontSize={12}
                        tickFormatter={formatNumber}
                    />
                    <YAxis
                        type="number"
                        dataKey="shares"
                        name="Shares Issued"
                        stroke="#a0a0a0"
                        fontSize={12}
                        tickFormatter={formatNumber}
                    />
                    <ZAxis type="number" dataKey="ratio" range={[20, 400]} />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: '#111111',
                            border: '1px solid #1a1a1a',
                            borderRadius: '6px',
                            color: '#f5f5f5',
                        }}
                        formatter={(value: number, name: string) => [
                            formatNumber(value),
                            name === 'amount' ? 'Amount' : name === 'shares' ? 'Shares' : 'Ratio'
                        ]}
                        labelFormatter={(label) => `Asset: ${label}`}
                    />
                    <Scatter
                        data={chartData}
                        fill="#3b82f6"
                        stroke="#3b82f6"
                        strokeWidth={1}
                    />
                </ScatterChart>
            </ResponsiveContainer>
            <div className="text-center mt-4">
                <div className="text-terminal-text-dim text-sm">
                    Average Ratio: {(chartData.reduce((sum, d) => sum + d.ratio, 0) / chartData.length).toFixed(4)}
                </div>
            </div>
        </div>
    );
};

export default SharesVsDeposits; 