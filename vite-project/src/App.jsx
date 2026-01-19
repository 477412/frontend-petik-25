import { useState } from "react";
import "./App.css";
import Article from "./componets/Article/Article";
import posts from "./posts.json";
import Counter from "./componets/Counter/Counter";
import Lifecycle from "./componets/Lifecycle/Lifecycle";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Article posts={posts} />
      <h3>Top Author</h3>
      <ol>
        {posts.map((post, index) => {
          return <li key={index}>{post.author}</li>;
        })}
      </ol>
      <Counter />
      <br />
      <button onClick={() => alert("Hello World")}>Click me!</button>
      <Lifecycle />
    </>
  );
}

export default App;
