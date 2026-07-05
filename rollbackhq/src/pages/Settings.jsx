import { useSelector, useDispatch } from "react-redux";
import { setThreshold } from "../store/settingsSlice";

function Settings() {
  const settings = useSelector((state) => state.settings);
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const value = Number(e.target.value);
    if (!Number.isNaN(value) && value > 0) {
      dispatch(setThreshold(value));
    }
  };

  return (
    <div>
      <h2>Settings</h2>

      <div className="settings-card">
        <label htmlFor="threshold">
          Anomaly threshold (% change that triggers a flag)
        </label>
        <input
          id="threshold"
          type="number"
          min="1"
          value={settings.thresholdPercent}
          onChange={handleChange}
        />
        <p className="settings-hint">
          Changes bigger than {settings.thresholdPercent}% will be flagged for
          human approval instead of waiting as pending.
        </p>
      </div>
    </div>
  );
}

export default Settings;