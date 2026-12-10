/*
 * Please refer to https://docs.envio.dev for a thorough guide on all Envio indexer features
 */
import {
  indexer,
  type Approval,
  type AuthorityUpdated,
  type Enter,
  type Exit,
  type OwnershipTransferred,
  type Transfer,
  type Token,
  type User,
} from "envio";
import { getTokenConfig, normalizeAmountToUSD, convertToUSDUnits } from "../tokenConfig";

indexer.onEvent({ contract: "BoringVault", event: "Approval" }, async ({ event, context }) => {
  const entity: Approval = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    owner: event.params.owner,
    spender: event.params.spender,
    amount: event.params.amount,
  };

  context.Approval.set(entity);
});

indexer.onEvent({ contract: "BoringVault", event: "AuthorityUpdated" }, async ({ event, context }) => {
  const entity: AuthorityUpdated = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    user: event.params.user,
    newAuthority: event.params.newAuthority,
  };

  context.AuthorityUpdated.set(entity);
});

indexer.onEvent({ contract: "BoringVault", event: "Enter" }, async ({ event, context }) => {
  // Handle Token entity first
  const tokenConfig = getTokenConfig(event.params.asset);
  let tokenId: string | undefined = undefined;

  if (tokenConfig) {
    tokenId = event.params.asset.toLowerCase();
    let token = await context.Token.get(tokenId);

    if (!token) {
      // Create new token entity
      token = {
        id: tokenId,
        address: event.params.asset,
        name: tokenConfig.name,
        symbol: tokenConfig.symbol,
        decimals: tokenConfig.decimals,
        totalDeposits: normalizeAmountToUSD(event.params.amount, event.params.asset),
        depositCount: 1,
        lastDepositTimestamp: BigInt(event.block.timestamp),
      };
    } else {
      // Update existing token entity
      token = {
        ...token,
        totalDeposits: token.totalDeposits + normalizeAmountToUSD(event.params.amount, event.params.asset),
        depositCount: token.depositCount + 1,
        lastDepositTimestamp: BigInt(event.block.timestamp),
      };
    }

    context.Token.set(token);
  }

  // Handle DailyDepositAggregate
  const date = new Date(Number(event.block.timestamp) * 1000).toISOString().slice(0, 10); // YYYY-MM-DD format
  const dailyAggregateId = date; // Use date as unique ID since all assets are stablecoins

  let dailyAggregate = await context.DailyDepositAggregate.get(dailyAggregateId);

  if (!dailyAggregate) {
    // Create new daily aggregate
    const normalizedAmount = normalizeAmountToUSD(event.params.amount, event.params.asset);
    dailyAggregate = {
      id: dailyAggregateId,
      date: date,
      totalAmount: normalizedAmount,
      totalAmountUSD: convertToUSDUnits(normalizedAmount),
      depositCount: 1,
    };
  } else {
    // Update existing daily aggregate
    const normalizedAmount = normalizeAmountToUSD(event.params.amount, event.params.asset);
    const newTotalAmount = dailyAggregate.totalAmount + normalizedAmount;
    dailyAggregate = {
      ...dailyAggregate,
      totalAmount: newTotalAmount,
      totalAmountUSD: convertToUSDUnits(newTotalAmount),
      depositCount: dailyAggregate.depositCount + 1,
    };
  }

  context.DailyDepositAggregate.set(dailyAggregate);

  // Handle User entity
  const userId = event.params.from.toLowerCase();
  let user = await context.User.get(userId);

  if (!user) {
    // Create new user entity
    user = {
      id: userId,
      address: event.params.from,
      totalShares: event.params.shares,
      totalDeposits: normalizeAmountToUSD(event.params.amount, event.params.asset),
      depositCount: 1,
      firstDepositTimestamp: BigInt(event.block.timestamp),
      lastDepositTimestamp: BigInt(event.block.timestamp),
      tokensDeposited: [event.params.asset.toLowerCase()],
    };
  } else {
    // Update existing user entity
    const tokensDeposited = user.tokensDeposited.includes(event.params.asset.toLowerCase())
      ? user.tokensDeposited
      : [...user.tokensDeposited, event.params.asset.toLowerCase()];

    user = {
      ...user,
      totalShares: user.totalShares + event.params.shares,
      totalDeposits: user.totalDeposits + normalizeAmountToUSD(event.params.amount, event.params.asset),
      depositCount: user.depositCount + 1,
      lastDepositTimestamp: BigInt(event.block.timestamp),
      tokensDeposited: tokensDeposited,
    };
  }

  context.User.set(user);

  const entity: Enter = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    from: event.params.from,
    asset: event.params.asset,
    amount: event.params.amount,
    to: event.params.to,
    shares: event.params.shares,
    timestamp: BigInt(event.block.timestamp),
    token_id: tokenId,
  };

  context.Enter.set(entity);
});

indexer.onEvent({ contract: "BoringVault", event: "Exit" }, async ({ event, context }) => {
  const entity: Exit = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    to: event.params.to,
    asset: event.params.asset,
    amount: event.params.amount,
    from: event.params.from,
    shares: event.params.shares,
  };

  context.Exit.set(entity);
});

indexer.onEvent({ contract: "BoringVault", event: "OwnershipTransferred" }, async ({ event, context }) => {
  const entity: OwnershipTransferred = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    user: event.params.user,
    newOwner: event.params.newOwner,
  };

  context.OwnershipTransferred.set(entity);
});

indexer.onEvent({ contract: "BoringVault", event: "Transfer" }, async ({ event, context }) => {
  const entity: Transfer = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    from: event.params.from,
    to: event.params.to,
    amount: event.params.amount,
  };

  context.Transfer.set(entity);
});
