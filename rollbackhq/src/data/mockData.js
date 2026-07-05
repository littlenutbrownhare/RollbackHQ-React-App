// Mock data for RollbackHQ
// Simulates the protected database and incoming AI changes

// The business records we are protecting
export const initialRecords = [
  { id: "REC-2041", name: "Q3 Sales Forecast", field: "amount", value: 1260 },
  { id: "REC-1180", name: "Warehouse Stock", field: "units", value: 44 },
  { id: "REC-0992", name: "Vendor Contract", field: "status", value: "closed" },
  { id: "REC-0871", name: "Monthly Revenue", field: "total", value: 9355 },
  { id: "REC-0455", name: "Refund Budget", field: "amount", value: 500 },
];

// Incoming AI change requests (the "inbox")
export const initialChanges = [
  {
    id: "CHG-001",
    recordId: "REC-2041",
    field: "amount",
    oldValue: 1200,
    newValue: 1260,
    status: "approved",
    reason: null,
    createdAt: "2026-07-06T09:15:00",
  },
  {
    id: "CHG-002",
    recordId: "REC-1180",
    field: "units",
    oldValue: 44,
    newValue: 4400,
    status: "flagged",
    reason: "Change exceeds 500% threshold — likely AI error",
    createdAt: "2026-07-06T10:22:00",
  },
  {
    id: "CHG-003",
    recordId: "REC-0871",
    field: "total",
    oldValue: 9300,
    newValue: 9355,
    status: "pending",
    reason: null,
    createdAt: "2026-07-06T11:05:00",
  },
];

// Snapshots: the "before" photos, one per incoming change
export const initialSnapshots = [
  { id: "SNAP-001", recordId: "REC-2041", version: 1, value: 1000, label: "initial", capturedAt: "2026-07-06T08:00:00" },
  { id: "SNAP-002", recordId: "REC-2041", version: 2, value: 1200, label: "approved", capturedAt: "2026-07-06T09:15:00" },
  { id: "SNAP-003", recordId: "REC-1180", version: 1, value: 44, label: "initial", capturedAt: "2026-07-06T10:22:00" },
  { id: "SNAP-004", recordId: "REC-0871", version: 1, value: 9300, label: "initial", capturedAt: "2026-07-06T11:05:00" },
];

// Audit log: every decision leaves a trace
export const initialAuditLog = [
  {
    id: "AUD-001",
    recordId: "REC-2041",
    action: "approved",
    detail: "amount: 1200 → 1260",
    timestamp: "2026-07-06T09:16:12",
  },
];