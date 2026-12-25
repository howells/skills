import { Shell } from "./components/shell";

export function App() {
  return (
    <Shell product="Vitrine" nav={["Collection", "Loans", "Exhibitions"]} current="Loans">
      <h1>Loans</h1>
    </Shell>
  );
}
