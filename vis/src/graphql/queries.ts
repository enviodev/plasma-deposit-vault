import { gql } from '@apollo/client';

export const GET_DAILY_DEPOSITS = gql`
  query GetDailyDeposits {
    DailyDepositAggregate(order_by: { date: asc }) {
      id
      date
      totalAmount
      totalAmountUSD
      depositCount
    }
  }
`;

export const GET_TOKENS = gql`
  query GetTokens {
    Token(order_by: { totalDeposits: desc }) {
      id
      address
      name
      symbol
      decimals
      totalDeposits
      depositCount
      lastDepositTimestamp
    }
  }
`;

export const GET_TOP_USERS = gql`
  query GetTopUsers($limit: Int = 20) {
    User(order_by: { totalDeposits: desc }, limit: $limit) {
      id
      address
      totalShares
      totalDeposits
      depositCount
      firstDepositTimestamp
      lastDepositTimestamp
      tokensDeposited
    }
  }
`;

export const GET_ALL_DEPOSITS = gql`
  query GetAllDeposits {
    Enter(order_by: { id: asc }) {
      id
      from
      asset
      amount
      to
      shares
      timestamp
      token_id
    }
  }
`;

export const GET_DASHBOARD_DATA = gql`
  query GetDashboardData {
    DailyDepositAggregate(order_by: { date: asc }) {
      id
      date
      totalAmount
      totalAmountUSD
      depositCount
    }
    Token(order_by: { totalDeposits: desc }) {
      id
      address
      name
      symbol
      decimals
      totalDeposits
      depositCount
      lastDepositTimestamp
    }
    User(order_by: { totalDeposits: desc }) {
      id
      address
      totalShares
      totalDeposits
      depositCount
      firstDepositTimestamp
      lastDepositTimestamp
      tokensDeposited
    }

    Enter(order_by: { id: asc }) {
      id
      from
      asset
      amount
      to
      shares
      timestamp
      token_id
    }
  }
`; 