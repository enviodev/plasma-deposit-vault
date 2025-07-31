import React from 'react';
import { User } from '../../types';
import { format } from 'date-fns';

interface TopDepositorsProps {
    data: User[];
}

const TopDepositors: React.FC<TopDepositorsProps> = ({ data }) => {
    const normalizeWei = (value: string) => parseFloat(value) / Math.pow(10, 18);
    const formatUSD = (value: string) => `$${normalizeWei(value).toLocaleString()}`;
    const formatShares = (value: string) => parseFloat(value).toLocaleString();
    const formatAddress = (address: string) => `${address.slice(0, 6)}...${address.slice(-4)}`;
    const formatDate = (timestamp: string) => format(new Date(parseInt(timestamp) * 1000), 'MMM dd, yyyy');

    return (
        <div className="h-96 overflow-y-auto">
            <div className="space-y-2">
                {data.slice(0, 50).map((user, index) => (
                    <div
                        key={user.id}
                        className="bg-terminal-bg border border-terminal-border rounded p-3 hover:border-terminal-accent transition-colors"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                  ${index === 0 ? 'bg-yellow-500 text-black' : ''}
                  ${index === 1 ? 'bg-gray-400 text-black' : ''}
                  ${index === 2 ? 'bg-amber-600 text-white' : ''}
                  ${index > 2 ? 'bg-terminal-surface text-terminal-text' : ''}
                `}>
                                    #{index + 1}
                                </div>
                                <div>
                                    <a
                                        href={`https://etherscan.com/address/${user.address}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-terminal-accent font-mono text-sm hover:text-terminal-accent-dim transition-colors cursor-pointer"
                                    >
                                        {formatAddress(user.address)}
                                    </a>
                                    <div className="text-terminal-text-dim text-xs">
                                        {user.depositCount} deposit{user.depositCount !== 1 ? 's' : ''}
                                    </div>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-terminal-success font-bold">
                                    {formatUSD(user.totalDeposits)}
                                </div>
                                <div className="text-terminal-text-dim text-xs">
                                    {formatShares(user.totalShares)} shares
                                </div>
                            </div>
                        </div>
                        <div className="mt-2 text-terminal-text-dim text-xs">
                            First: {formatDate(user.firstDepositTimestamp)} |
                            Last: {formatDate(user.lastDepositTimestamp)} |
                            Tokens: {user.tokensDeposited.length}
                        </div>
                    </div>
                ))}
            </div>
            <div className="text-center mt-4">
                <div className="text-terminal-text-dim text-sm">
                    Total Users: {data.length}
                </div>
            </div>
        </div>
    );
};

export default TopDepositors; 