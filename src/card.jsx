import React from "react";

function Card({ name, setCount, count }) {
  function add() {
    setCount({ ...count, [name]: (count[name] += 1) });
  }
  return (
    <div>
      <button onClick={add}>{`${name} ${count[name]}`}</button>
    </div>
  );
}

export default Card;
