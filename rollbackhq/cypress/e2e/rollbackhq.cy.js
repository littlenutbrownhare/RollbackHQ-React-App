// E2E tests for RollbackHQ core flows

describe("RollbackHQ", () => {
  beforeEach(() => {
    // Start every test from a clean, predictable state
    cy.clearLocalStorage();
    cy.visit("http://localhost:5173/");
  });

  it("shows the dashboard with KPI cards", () => {
    cy.contains("Protected Records");
    cy.contains("Pending Approval");
    cy.contains("Anomalies Flagged");
    cy.contains("Snapshots Stored");
  });

  it("navigates between pages with the sidebar", () => {
    cy.contains("Snapshots").click();
    cy.contains("h2", "Snapshot History");
    cy.contains("History").click();
    cy.contains("h2", "Audit History");
    cy.contains("Dashboard").click();
    cy.contains("h2", "Dashboard");
  });

  it("simulates an AI change and it appears in the feed", () => {
    // Count rows before, click simulate, expect one more row
    cy.get(".changes-table tbody tr").then(($rows) => {
      const before = $rows.length;
      cy.contains("Simulate AI Change").click();
      cy.get(".changes-table tbody tr").should("have.length", before + 1);
    });
  });

  it("approves a pending change and the record updates", () => {
    cy.contains("AI Changes").click();
    // The seeded mock data always has REC-0871 pending (9300 -> 9355)
    cy.contains(".review-card", "REC-0871").within(() => {
      cy.contains("Approve").click();
    });
    // The card disappears from the review queue
    cy.contains(".review-card", "REC-0871").should("not.exist");
    // And the decision landed in the audit log
    cy.contains("History").click();
    cy.contains("approved");
  });

  it("persists state across a reload", () => {
    cy.contains("Simulate AI Change").click();
    cy.get(".changes-table tbody tr").then(($rows) => {
      const count = $rows.length;
      cy.reload();
      cy.get(".changes-table tbody tr").should("have.length", count);
    });
  });
});