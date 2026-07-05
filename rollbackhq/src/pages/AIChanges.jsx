import { useSelector, useDispatch } from "react-redux";
import { setChangeStatus } from "../store/changesSlice";
import { updateRecordValue } from "../store/recordsSlice";
import { addAuditEntry } from "../store/auditLogSlice";

function AIChanges() {
  const changes = useSelector((state) => state.changes);
  const dispatch = useDispatch();

  // Only pending and flagged changes need a human decision
  const openChanges = changes.filter(
    (c) => c.status === "pending" || c.status === "flagged"
  );

  // Percent difference between old and new value
  const getPercentChange = (oldValue, newValue) => {
    if (typeof oldValue !== "number" || oldValue === 0) return null;
    const percent = ((newValue - oldValue) / oldValue) * 100;
    return Math.round(percent);
  };

  const handleApprove = (change) => {
    // 1. Commit the new value to the record
    dispatch(
      updateRecordValue({
        recordId: change.recordId,
        newValue: change.newValue,
      })
    );
    // 2. Mark the change as approved
    dispatch(setChangeStatus({ changeId: change.id, status: "approved" }));
    // 3. Leave a trace in the audit log
    dispatch(
      addAuditEntry({
        id: `AUD-${Date.now()}`,
        recordId: change.recordId,
        action: "approved",
        detail: `${change.field}: ${change.oldValue} → ${change.newValue}`,
        timestamp: new Date().toISOString(),
      })
    );
  };

  const handleReject = (change) => {
    // Record value is NOT touched - that's the whole point
    dispatch(setChangeStatus({ changeId: change.id, status: "rejected" }));
    dispatch(
      addAuditEntry({
        id: `AUD-${Date.now()}`,
        recordId: change.recordId,
        action: "rejected",
        detail: `${change.field}: kept ${change.oldValue}, discarded ${change.newValue}`,
        timestamp: new Date().toISOString(),
      })
    );
  };

  return (
    <div>
      <h2>AI Change Review</h2>

      {openChanges.length === 0 && (
        <p>No changes waiting for review. All clear! ✅</p>
      )}

      {openChanges.map((change) => {
        const percent = getPercentChange(change.oldValue, change.newValue);

        return (
          <div key={change.id} className="review-card">
            <div className="review-header">
              <strong>
                {change.recordId} · field: {change.field}
              </strong>
              {change.status === "flagged" && (
                <span className="badge badge-flagged">⚠ ANOMALY FLAGGED</span>
              )}
            </div>

            <div className="diff-row">
              <div className="diff-box diff-before">
                <span className="diff-label">BEFORE (snapshot)</span>
                <span className="diff-value">{String(change.oldValue)}</span>
              </div>
              <span className="diff-arrow">→</span>
              <div className="diff-box diff-after">
                <span className="diff-label">AFTER (AI output)</span>
                <span className="diff-value">{String(change.newValue)}</span>
                {percent !== null && (
                  <span className="diff-percent">
                    {percent > 0 ? "+" : ""}
                    {percent}% change
                  </span>
                )}
              </div>
            </div>

            {change.reason && (
              <p className="rule-warning">Rule triggered: {change.reason}</p>
            )}

            <div className="review-actions">
              <button
                className="btn btn-approve"
                onClick={() => handleApprove(change)}
              >
                Approve
              </button>
              <button
                className="btn btn-reject"
                onClick={() => handleReject(change)}
              >
                Reject
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default AIChanges;