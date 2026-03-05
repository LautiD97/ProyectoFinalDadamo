import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

function CartWidget() {
  const { getQuantity } = useContext(CartContext);

  const quantity = getQuantity();

  if (quantity === 0) return null;

  return (
    <div style={{ cursor: "pointer" }}>
      🛒 {quantity}
    </div>
  );
}

export default CartWidget;