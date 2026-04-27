# Plasma Deposit Vault

A demo project that indexes BoringVault deposit activity on Ethereum mainnet with [Envio HyperIndex](https://docs.envio.dev) and visualises it in a React dashboard.

## What's in this repo

- `indexer/`: HyperIndex indexer for the BoringVault contract at [`0xd1074E0AE85610dDBA0147e29eBe0D8E5873a000`](https://etherscan.io/address/0xd1074E0AE85610dDBA0147e29eBe0D8E5873a000)
- `vis/`: React + TypeScript dashboard (Recharts, Apollo Client, Tailwind) that queries the indexer's GraphQL API

## What it tracks

The indexer handles the BoringVault `Approval`, `AuthorityUpdated`, `Enter`, `Exit`, `OwnershipTransferred`, and `Transfer` events, with token metadata for DAI, USDC, USDT, and USDS deposits. It derives:

- Per-user totals (shares, deposits, deposit count, first/last deposit timestamps)
- Per-token totals (deposit count, total amount, last deposit timestamp)
- Daily deposit aggregates (count, total amount, USD-normalised amount)

## Run the indexer

```bash
cd indexer
pnpm install
pnpm dev
```

The GraphQL playground is available at http://localhost:8080 (local password: `testing`).

## Run the dashboard

In a second terminal:

```bash
cd vis
npm install
npm start
```

The dashboard is available at http://localhost:3000 and queries the indexer at `http://localhost:8080/v1/graphql`.

## Pre-requisites

- [Node.js v20+](https://nodejs.org/en/download/current)
- [pnpm](https://pnpm.io/installation) (for the indexer)
- [Docker](https://www.docker.com/products/docker-desktop/) or [Podman](https://podman.io/)

## Learn more

- [Envio docs](https://docs.envio.dev)
- [HyperIndex overview](https://docs.envio.dev/docs/HyperIndex/overview)
- [Discord](https://discord.gg/envio)
