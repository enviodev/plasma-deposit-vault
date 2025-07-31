export interface DailyDepositAggregate {
    id: string;
    date: string;
    totalAmount: string;
    totalAmountUSD: string;
    depositCount: number;
}

export interface Token {
    id: string;
    address: string;
    name: string;
    symbol: string;
    decimals: number;
    totalDeposits: string;
    depositCount: number;
    lastDepositTimestamp: string;
}

export interface User {
    id: string;
    address: string;
    totalShares: string;
    totalDeposits: string;
    depositCount: number;
    firstDepositTimestamp: string;
    lastDepositTimestamp: string;
    tokensDeposited: string[];
}

export interface Enter {
    id: string;
    from: string;
    asset: string;
    amount: string;
    to: string;
    shares: string;
    timestamp: string;
    token_id?: string;
}

export interface DashboardData {
    dailyDeposits: DailyDepositAggregate[];
    tokens: Token[];
    users: User[];
    deposits: Enter[];
} 