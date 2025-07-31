import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_DASHBOARD_DATA } from '../graphql/queries';
import CumulativeDeposits from './charts/CumulativeDeposits';
import DailyDepositVolume from './charts/DailyDepositVolume';
import TopDepositors from './charts/TopDepositors';
import TokenBreakdown from './charts/TokenBreakdown';
import TokenPreferenceShift from './charts/TokenPreferenceShift';
import SharesVsDeposits from './charts/SharesVsDeposits';
import FinalRush from './charts/FinalRush';
import DepositWindow from './charts/DepositWindow';
import RepeatVsOneTime from './charts/RepeatVsOneTime';
import LoadingSpinner from './ui/LoadingSpinner';
import ErrorMessage from './ui/ErrorMessage';

const Dashboard: React.FC = () => {
    const { loading, error, data } = useQuery(GET_DASHBOARD_DATA);

    if (loading) return <LoadingSpinner />;
    if (error) return <ErrorMessage error={error} />;

    return (
        <div className="container mx-auto px-4 py-6">
            {/* Header */}
            <div className="mb-8 border-b border-terminal-border pb-4">
                <h1 className="text-4xl font-bold text-terminal-accent mb-2">
                    Plasma Vault Dashboard
                </h1>
                <p className="text-terminal-text-dim">
                    Advanced Analytics for Deposit Behavior Analysis
                </p>
            </div>

            {/* Core Time Series */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold text-terminal-success mb-6">
                    Core Time Series
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-terminal-surface border border-terminal-border rounded-lg p-6">
                        <h3 className="text-lg font-medium text-terminal-accent mb-4">
                            1. Cumulative Deposits Over Time
                        </h3>
                        <CumulativeDeposits data={data.DailyDepositAggregate} />
                    </div>
                    <div className="bg-terminal-surface border border-terminal-border rounded-lg p-6">
                        <h3 className="text-lg font-medium text-terminal-accent mb-4">
                            2. Daily Deposit Volume
                        </h3>
                        <DailyDepositVolume data={data.DailyDepositAggregate} />
                    </div>
                </div>
            </section>

            {/* User Behavior */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold text-terminal-info mb-6">
                    User Behavior
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-terminal-surface border border-terminal-border rounded-lg p-6">
                        <h3 className="text-lg font-medium text-terminal-accent mb-4">
                            3. Top Depositors Leaderboard
                        </h3>
                        <TopDepositors data={data.User} />
                    </div>
                    <div className="bg-terminal-surface border border-terminal-border rounded-lg p-6">
                        <h3 className="text-lg font-medium text-terminal-accent mb-4">
                            4. Repeat vs One-Time Depositors
                        </h3>
                        <RepeatVsOneTime data={data.User} />
                    </div>
                </div>
            </section>

            {/* Token-Specific Behavior */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold text-terminal-warning mb-6">
                    Token-Specific Behavior
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-terminal-surface border border-terminal-border rounded-lg p-6">
                        <h3 className="text-lg font-medium text-terminal-accent mb-4">
                            5. Token Share Breakdown
                        </h3>
                        <TokenBreakdown data={data.Token} />
                    </div>
                    <div className="bg-terminal-surface border border-terminal-border rounded-lg p-6">
                        <h3 className="text-lg font-medium text-terminal-accent mb-4">
                            6. Token Preference Shift Over Time
                        </h3>
                        <TokenPreferenceShift data={data.Enter} tokens={data.Token} />
                    </div>
                </div>
            </section>

            {/* Share Minting Dynamics */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold text-terminal-error mb-6">
                    Share Minting Dynamics
                </h2>
                <div className="grid grid-cols-1 gap-6">
                    <div className="bg-terminal-surface border border-terminal-border rounded-lg p-6">
                        <h3 className="text-lg font-medium text-terminal-accent mb-4">
                            7. Shares vs Deposits
                        </h3>
                        <SharesVsDeposits data={data.Enter} />
                    </div>
                </div>
            </section>

            {/* Advanced Analytics */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold text-terminal-accent mb-6">
                    Advanced Analytics
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="bg-terminal-surface border border-terminal-border rounded-lg p-6">
                        <h3 className="text-lg font-medium text-terminal-accent mb-4">
                            8. The Final Rush
                        </h3>
                        <FinalRush data={data.DailyDepositAggregate} />
                    </div>
                    <div className="bg-terminal-surface border border-terminal-border rounded-lg p-6">
                        <h3 className="text-lg font-medium text-terminal-accent mb-4">
                            9. Deposit Window Footprint
                        </h3>
                        <DepositWindow data={data.User} />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Dashboard; 