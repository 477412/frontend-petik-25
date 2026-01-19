import { useState } from "react";
import "./Counter.css";

const Counter = () => {
  const [count, setCount] = useState(0);
  return (
    <div className="counter">
      <p>{count}</p>
      <button className="btn btn-kurang" onClick={() => setCount(count - 1)}>
        Kurang
      </button>
      <button className="btn btn-tambah" onClick={() => setCount(count + 1)}>
        Tambah
      </button>
    </div>
  );
};

export default Counter;
