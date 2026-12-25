import { Shell } from "./components/shell";

export function App() {
  return (
    <Shell product="Keyring" nav={["Properties", "Tenants", "Repairs", "Settings"]} current="Settings">
      <h1>Notifications</h1>
    </Shell>
  );
}
