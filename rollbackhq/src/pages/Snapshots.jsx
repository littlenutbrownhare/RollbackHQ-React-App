import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateRecordValue } from "../store/recordsSlice";
import { addSnapshot } from "../store/snapshotsSlice";
import { addAuditEntry } from "../store/auditLogSlice";

function Snapshots() {
  const records = useSelector((state) => state.records);
  const snapshots = useSelector((state) => state.snapshots);
  const dispatch = useDispatch();

  // Local UI state: which record is selected in the dropdown
  const [selectedId, setSelectedId] = useState(records[0]?.id || "");

  const selectedRecord = records.find((r) => r.id === selectedId);

  // Only this record's snapshots, newest first
  const recordSnapshots = snapshots
    .filter((s) => s.recordId === selectedId)
    .slice()
    .reverse();

  const handleRestore = (snapshot) => {
    // 1. Put the old value back on the record
    dispatch(
      updateRecordValue({
        recordId: snapshot.recordId,
        newValue: snapshot.value,
      })
    );
    // 2. Rolling back is itself an event - capture it as a new version
    dispatch(
      addSnapshot({
        id: `SNAP-${Date.now()}`,
        recordId: snapshot.recordId,
        version: recordSnapshots.length + 1,
        value: snapshot.value,
        label: "rolled-back",
        capturedAt: new Date().toISOString(),
      })
    );
    // 3. Leave a trace
    dispatch(
      addAuditEntry({
        id: `AUD-${Date.now()}`,
        recordId: snapshot.recordId,
        action: "rolled-back",
        detail: `restored to v${snapshot.version} (${snapshot.value})`,
        timestamp: new Date().toISOString(),
      })
    );
  };

  return (
    <div>
      <h2>Snapshot History</h2>

      <label htmlFor="record-select">Record: </label>
      <select
        id="record-select"
        value={selectedId}
        onChange={(e) => setSelectedId(e.target.value)}
      >
        {records.map((record) => (
          <option key={record.id} value={record.id}>
            {record.id} — {record.name}
          </option>
        ))}
      </select>

      {selectedRecord && (
        <p>
          Current value: <strong>{String(selectedRecord.value)}</strong>
        </p>
      )}

      <div className="timeline">
        {recordSnapshots.length === 0 && (
          <p>No snapshots for this record yet.</p>
        )}

        {recordSnapshots.map((snapshot) => (
          <div key={snapshot.id} className="timeline-item">
            <div className="timeline-info">
              <strong>
                v{snapshot.version} · {snapshot.value}
              </strong>
              <span className={`timeline-label label-${snapshot.label}`}>
                {snapshot.label}
              </span>
              <span className="timeline-time">
                {new Date(snapshot.capturedAt).toLocaleString()}
              </span>
            </div>
            <button
              className="btn btn-restore"
              onClick={() => handleRestore(snapshot)}
            >
              Restore
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Snapshots;