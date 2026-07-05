import { useSelector } from "react-redux";
import "./App.css";

function App() {
  const records = useSelector((state) => state.records);

  return (
    <div>
      <h1>RollbackHQ</h1>
      <p>Protecting {records.length} records:</p>
      <ul>
        {records.map((record) => (
          <li key={record.id}>
            {record.id} — {record.name}: {record.value}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;