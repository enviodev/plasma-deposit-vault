import assert from "assert";
import { 
  TestHelpers,
  BoringVault_Approval
} from "generated";
const { MockDb, BoringVault } = TestHelpers;

describe("BoringVault contract Approval event tests", () => {
  // Create mock db
  const mockDb = MockDb.createMockDb();

  // Creating mock for BoringVault contract Approval event
  const event = BoringVault.Approval.createMockEvent({/* It mocks event fields with default values. You can overwrite them if you need */});

  it("BoringVault_Approval is created correctly", async () => {
    // Processing the event
    const mockDbUpdated = await BoringVault.Approval.processEvent({
      event,
      mockDb,
    });

    // Getting the actual entity from the mock database
    let actualBoringVaultApproval = mockDbUpdated.entities.BoringVault_Approval.get(
      `${event.chainId}_${event.block.number}_${event.logIndex}`
    );

    // Creating the expected entity
    const expectedBoringVaultApproval: BoringVault_Approval = {
      id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
      owner: event.params.owner,
      spender: event.params.spender,
      amount: event.params.amount,
    };
    // Asserting that the entity in the mock database is the same as the expected entity
    assert.deepEqual(actualBoringVaultApproval, expectedBoringVaultApproval, "Actual BoringVaultApproval should be the same as the expectedBoringVaultApproval");
  });
});
