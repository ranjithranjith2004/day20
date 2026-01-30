import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const increaseByThree = () => {
    setCount(prev => {
      console.log("Prev:", prev);
      return prev + 1;
    });

    setCount(prev => {
      console.log("Prev:", prev);
      return prev + 1;
    });

    setCount(prev => {
      console.log("Prev:", prev);
      return prev + 1;
    });
  };

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={increaseByThree}>Increase by 3</button>
    </div>
  );
}

export default App;
