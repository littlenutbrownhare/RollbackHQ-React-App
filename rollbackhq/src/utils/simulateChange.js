// Simulates an AI system proposing a change to a random record.
// Returns { change, snapshot } ready to be dispatched.

const THRESHOLD_PERCENT = 500; // flag changes bigger than this

export function simulateChange(records, snapshots, thresholdPercent, forceCrazy = false) {
  // 1. Pick a random record with a numeric value
  const numericRecords = records.filter((r) => typeof r.value === "number");
  const record =
    numericRecords[Math.floor(Math.random() * numericRecords.length)];

  // 2. Propose a new value: usually small tweak, sometimes a wild error
  const isCrazy = forceCrazy || Math.random() < 0.3;; // 30% chance of a faulty AI output
  let newValue;
  if (isCrazy) {
    newValue = record.value * (10 + Math.floor(Math.random() * 90)); // 10x-100x
  } else {
    const tweak = 1 + (Math.random() * 0.2 - 0.1); // -10% to +10%
    newValue = Math.round(record.value * tweak);
  }

  // 3. Rule check: percent change vs threshold
  const percent = Math.abs(((newValue - record.value) / record.value) * 100);
  const isFlagged = percent > THRESHOLD_PERCENT;

  const now = new Date().toISOString();
  const stamp = Date.now();

  // 4. Snapshot of the CURRENT value, captured before anything else
  const existingVersions = snapshots.filter(
    (s) => s.recordId === record.id
  ).length;

  const snapshot = {
    id: `SNAP-${stamp}`,
    recordId: record.id,
    version: existingVersions + 1,
    value: record.value,
    label: "auto-captured",
    capturedAt: now,
  };

  // 5. The change request itself
  const change = {
    id: `CHG-${stamp}`,
    recordId: record.id,
    field: record.field,
    oldValue: record.value,
    newValue: newValue,
    status: isFlagged ? "flagged" : "pending",
    reason: isFlagged
      ? `Change of ${Math.round(percent)}% exceeds ${THRESHOLD_PERCENT}% threshold — likely AI error`
      : null,
    createdAt: now,
  };

  return { change, snapshot };
}