import React, { useState } from "react";
import Card from "./card";
function MiniPull() {
  const [options, setOptions] = useState(["React", "Vue", "Svelte"]);
  const [count, setCount] = useState({ React: 0, Vue: 0, Svelte: 0 });
  const [showResults, setShowResult] = useState(false);

  return (
    <>
      <div>hello</div>;
      {options.map((name) => {
        return <Card name={name} setCount={setCount} count={count}></Card>;
      })}
      <div>
        <button onClick={() => setShowResult(!showResults)}>show</button>
      </div>
    </>
  );
}

export default MiniPull;
