import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Button from "./components/Button";
import Users from "./components/Users";

function App() {
  const [name, setName] = useState("Emon");
  const [count, setCount] = useState(0);

  const incrementValue = () => {
    setCount(count + 1);
  };

  const decrementValue = () => {
    setCount(count - 1);
  };

  return (
    <>
      <Navbar name={name} />

      <div className="container mx-auto py-4 flex justify-between items-center">
        <h1>Count: {count}</h1>
        <div className="flex items-center gap-4">
          <Button btnName="Increment" btnFunction={incrementValue} />
          <Button btnName="Decrement" btnFunction={decrementValue} />
        </div>
      </div>

      <div className="container mx-auto py-4">
        <h1 className="text-2xl font-medium">Users:</h1>
        <Users />
      </div>
    </>
  );
}

export default App;
