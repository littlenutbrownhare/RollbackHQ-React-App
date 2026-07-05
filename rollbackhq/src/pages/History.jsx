import { useState } from "react";
import { useSelector } from "react-redux";

const FILTERS = ["all", "approved", "rejected", "rolled-back"];

function History() {
  const auditLog = useSelector((state) => state.auditLog);

  // BLANK 1: local state for the active filter.
  // Call the state variable `filter`, the setter `setFilter`,
  // and make "all" the starting value.
  // const [ ??? , ??? ] = useState( ??? );

  // BLANK 2: the visible entries.
  // If filter is "all" -> show every entry.
  // Otherwise -> only entries whose .action equals the filter.
  // Hint: a ternary works nicely:
  // const visibleEntries = filter === "all" ? ??? : auditLog.filter( ??? );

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
          {/* BLANK 3: map visibleEntries to table rows.
              Columns: entry.recordId, a status badge like the Dashboard's
              (hint: badge-${entry.action}), entry.detail, and
              new Date(entry.timestamp).toLocaleString().
              Don't forget key={entry.id} on the <tr>. */}
        </tbody>
      </table>
    </div>
  );
}

export default History;