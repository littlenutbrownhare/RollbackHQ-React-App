import { useSelector } from "react-redux";
import "./App.css";

function App() {
  const records = useSelector((state) => state.records);
  const changes = useSelector((state) => state.changes);
  const snapshots = useSelector((state) => state.snapshots);
  const auditLog = useSelector((state) => state.auditLog);

  return (
    <div>
      <h1>RollbackHQ</h1>
      <p>Records: {records.length}</p>
      <p>Changes: {changes.length}</p>
      <p>Snapshots: {snapshots.length}</p>
      <p>Audit entries: {auditLog.length}</p>
    </div>
  );
}
export default App;