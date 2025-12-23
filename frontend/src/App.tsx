import "./App.css";
import { useExampleStore } from "./stores/useExampleStore";

function App() {
  const { count, increment, decrement, reset } = useExampleStore();

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default App;
