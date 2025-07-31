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
} from "generated";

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
  const entity: BoringVault_Enter = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    from: event.params.from,
    asset: event.params.asset,
    amount: event.params.amount,
    to: event.params.to,
    shares: event.params.shares,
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
