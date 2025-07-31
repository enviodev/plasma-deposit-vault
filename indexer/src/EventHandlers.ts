/*
 * Please refer to https://docs.envio.dev for a thorough guide on all Envio indexer features
 */
import {
  BoringVault,
  BoringVault_Approval,
  BoringVault_AuthorityUpdated,
  BoringVault_Enter,
  BoringVault_Exit,
  BoringVault_OwnershipTransferred,
  BoringVault_Transfer,
  Token,
} from "generated";
import { getTokenConfig } from "./tokenConfig";

BoringVault.Approval.handler(async ({ event, context }) => {
  const entity: BoringVault_Approval = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    owner: event.params.owner,
    spender: event.params.spender,
    amount: event.params.amount,
  };

  context.BoringVault_Approval.set(entity);
});

BoringVault.AuthorityUpdated.handler(async ({ event, context }) => {
  const entity: BoringVault_AuthorityUpdated = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    user: event.params.user,
    newAuthority: event.params.newAuthority,
  };

  context.BoringVault_AuthorityUpdated.set(entity);
});

BoringVault.Enter.handler(async ({ event, context }) => {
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
        totalDeposits: event.params.amount,
        depositCount: 1,
        lastDepositTimestamp: BigInt(event.block.timestamp),
      };
    } else {
      // Update existing token entity
      token = {
        ...token,
        totalDeposits: token.totalDeposits + event.params.amount,
        depositCount: token.depositCount + 1,
        lastDepositTimestamp: BigInt(event.block.timestamp),
      };
    }

    context.Token.set(token);
  }

  // Handle DailyDepositAggregate
  const date = new Date(Number(event.block.timestamp) * 1000).toISOString().split('T')[0]; // YYYY-MM-DD format
  const dailyAggregateId = `${date}_${event.params.asset.toLowerCase()}`;

  let dailyAggregate = await context.DailyDepositAggregate.get(dailyAggregateId);

  if (!dailyAggregate) {
    // Create new daily aggregate
    dailyAggregate = {
      id: dailyAggregateId,
      date: date,
      asset: event.params.asset,
      totalAmount: event.params.amount,
      depositCount: 1,
    };
  } else {
    // Update existing daily aggregate
    dailyAggregate = {
      ...dailyAggregate,
      totalAmount: dailyAggregate.totalAmount + event.params.amount,
      depositCount: dailyAggregate.depositCount + 1,
    };
  }

  context.DailyDepositAggregate.set(dailyAggregate);

  const entity: BoringVault_Enter = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    from: event.params.from,
    asset: event.params.asset,
    amount: event.params.amount,
    to: event.params.to,
    shares: event.params.shares,
    token_id: tokenId,
  };

  context.BoringVault_Enter.set(entity);
});

BoringVault.Exit.handler(async ({ event, context }) => {
  const entity: BoringVault_Exit = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    to: event.params.to,
    asset: event.params.asset,
    amount: event.params.amount,
    from: event.params.from,
    shares: event.params.shares,
  };

  context.BoringVault_Exit.set(entity);
});

BoringVault.OwnershipTransferred.handler(async ({ event, context }) => {
  const entity: BoringVault_OwnershipTransferred = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    user: event.params.user,
    newOwner: event.params.newOwner,
  };

  context.BoringVault_OwnershipTransferred.set(entity);
});

BoringVault.Transfer.handler(async ({ event, context }) => {
  const entity: BoringVault_Transfer = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    from: event.params.from,
    to: event.params.to,
    amount: event.params.amount,
  };

  context.BoringVault_Transfer.set(entity);
});
