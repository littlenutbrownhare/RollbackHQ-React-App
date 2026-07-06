import { useState } from "react";
import { useSelector } from "react-redux";

const FILTERS = ["all", "flagged", "approved", "rejected", "rolled-back"];

function History() {
  const auditLog = useSelector((state) => state.auditLog);

  // BLANK 1: local state for the active filter.
  // Call the state variable `filter`, the setter `setFilter`,
  // and make "all" the starting value.
  const [filter, setFilter] = useState("all");

  // BLANK 2: the visible entries.
  // If filter is "all" -> show every entry.
  // Otherwise -> only entries whose .action equals the filter.
  // Hint: a ternary works nicely:
  const visibleEntries =
    filter === "all"
      ? auditLog
      : auditLog.filter((entry) => entry.action === filter);

  return (
    <div>
      <h2>Audit History</h2>

      <div className="filter-row">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? "filter-active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {visibleEntries.length === 0 && <p>No entries for this filter.</p>}

      <table className="changes-table">
        <thead>
          <tr>
            <th>Record</th>
            <th>Action</th>
            <th>Detail</th>
            <th>When</th>
          </tr>
        </thead>
        <tbody>
          {visibleEntries.map((entry) => (
            <tr key={entry.id}>
              <td>{entry.recordId}</td>
              <td>
                <span className={`badge badge-${entry.action}`}>
                  {entry.action}
                </span>
              </td>
              <td>{entry.detail}</td>
              <td>{new Date(entry.timestamp).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default History;