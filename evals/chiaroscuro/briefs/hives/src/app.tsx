import { Shell } from "./components/shell";

export function App() {
  return (
    <Shell product="Skep" nav={["Hives", "Inspections", "Harvest"]} current="Hives">
      <h1>Hives</h1>
    </Shell>
  );
}
