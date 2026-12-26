import { Shell } from "./components/shell";

export function App() {
  return (
    <Shell product="Headrace" nav={["Energy", "Costs", "Members"]} current="Energy">
      <h1>Energy</h1>
    </Shell>
  );
}
