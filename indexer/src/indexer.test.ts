import { describe, it } from "vitest";
import { createTestIndexer, TestHelpers } from "envio";
const { Addresses } = TestHelpers;

describe("BoringVault", () => {
  it("Approval creates an Approval entity", async (t) => {
    const indexer = createTestIndexer();
    const owner = Addresses.mockAddresses[0]!;
    const spender = Addresses.mockAddresses[1]!;

    await indexer.process({
      chains: {
        1: {
          simulate: [
            { contract: "BoringVault", event: "Approval", params: { owner, spender, amount: 100n } },
          ],
        },
      },
    });

    const approvals = await indexer.Approval.getAll();
    t.expect(approvals.length).toBe(1);
    t.expect(approvals[0]).toMatchObject({ owner, spender, amount: 100n });
  });

  it("Enter of a known stablecoin creates Token, User and daily aggregate", async (t) => {
    const indexer = createTestIndexer();
    const from = Addresses.mockAddresses[0]!;
    const usdc = "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48";

    await indexer.process({
      chains: {
        1: {
          simulate: [
            {
              contract: "BoringVault",
              event: "Enter",
              params: { from, asset: usdc, amount: 1_000_000n, to: from, shares: 1_000_000n },
            },
          ],
        },
      },
    });

    const token = await indexer.Token.getOrThrow(usdc.toLowerCase());
    t.expect(token.symbol).toBe("USDC");
    t.expect(token.depositCount).toBe(1);
    const user = await indexer.User.getOrThrow(from.toLowerCase());
    t.expect(user.depositCount).toBe(1);
    t.expect((await indexer.DailyDepositAggregate.getAll()).length).toBe(1);
  });
});
