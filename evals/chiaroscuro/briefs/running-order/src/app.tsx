import { Shell } from "./components/shell";

export function App() {
  return (
    <Shell product="Cue" nav={["Running order", "Crew", "Kit"]} current="Running order">
      <h1>Running order</h1>
    </Shell>
  );
}
