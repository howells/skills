import { Shell } from "./components/shell";

export function App() {
  return (
    <Shell product="Crumb" nav={["Today", "Orders", "Recipes", "Stock"]} current="Today">
      <h1>Today</h1>
    </Shell>
  );
}
