import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { addChange } from "../store/changesSlice";
import { addSnapshot } from "../store/snapshotsSlice";
import { addAuditEntry } from "../store/auditLogSlice";
import { simulateChange } from "../utils/simulateChange";

function Dashboard() {
  const records = useSelector((state) => state.records);
  const changes = useSelector((state) => state.changes);
  const snapshots = useSelector((state) => state.snapshots);
  const dispatch = useDispatch();
  const settings = useSelector((state) => state.settings);
  

  // Derived counts - calculated from state, not stored
  const pendingCount = changes.filter((c) => c.status === "pending").length;
  const flaggedCount = changes.filter((c) => c.status === "flagged").length;

  const handleSimulate = (forceCrazy = false) => {
    const { change, snapshot } = simulateChange(
      records,
      snapshots,
      settings.thresholdPercent,
      forceCrazy
    );
  dispatch(addSnapshot(snapshot));      // existing: the "before" photo
  dispatch(addChange(change));          // existing: the proposal enters the inbox

  // NEW: the system's own decision is an auditable event too
  if (change.status === "flagged") {
    dispatch(
      addAuditEntry({
        id: `AUD-${Date.now()}`,
        recordId: change.recordId,
        action: "flagged",
        detail: change.reason,
        timestamp: new Date().toISOString(),
      })
    );
  }
};

  return (
    <div>
      <h2>Dashboard</h2>

      <div className="simulate-row">
        <button className="btn btn-simulate" onClick={() => handleSimulate(false)}>
          🤖 Simulate AI Change
        </button>
        
        <button className="btn btn-reject" onClick={() => handleSimulate(true)}>
          ⚡ Simulate Faulty AI
        </button>
      </div>

      <div className="kpi-row">
        <div className="kpi-card">
          <span className="kpi-number">{records.length}</span>
          <span className="kpi-label">Protected Records</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-number kpi-blue">{pendingCount}</span>
          <span className="kpi-label">Pending Approval</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-number kpi-red">{flaggedCount}</span>
          <span className="kpi-label">Anomalies Flagged</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-number kpi-green">{snapshots.length}</span>
          <span className="kpi-label">Snapshots Stored</span>
        </div>
      </div>

      <h3>Recent AI-Driven Changes</h3>
      <table className="changes-table">
        <thead>
          <tr>
            <th>Record</th>
            <th>Field</th>
            <th>Old → New</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {changes.map((change) => (
            <tr key={change.id}>
              <td>{change.recordId}</td>
              <td>{change.field}</td>
              <td>
                {change.oldValue} → {change.newValue}
              </td>
              <td>
                <span className={`badge badge-${change.status}`}
                 title={change.reason || ""}>
                  {change.status}
                </span>
              </td>
              <td>
                <Link to="/ai-changes">Review</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;