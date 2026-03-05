import { useState } from "react";

const ItemCount = ({ stock, initial, onAdd }) => {

  const [count, setCount] = useState(initial);

  const increase = () => {
    if (count < stock) setCount(count + 1);
  };

  const decrease = () => {
    if (count > 1) setCount(count - 1);
  };

  return (
    <div className="item-count">

      <div className="counter">

        <button onClick={decrease}>-</button>

        <span>{count}</span>

        <button onClick={increase}>+</button>

      </div>

      <button
        className="add-btn"
        onClick={() => onAdd(count)}
      >
        Agregar al carrito
      </button>

    </div>
  );
};

export default ItemCount;