import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";

function Cart() {
  const { cart, removeItem, clearCart, getTotal } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="cart-container empty-cart">
        <h2>Tu carrito está vacío 🛒</h2>
        <p>Agregá productos para comenzar tu compra.</p>

        <Link to="/" className="add-btn">
          Volver a la tienda
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Tu Carrito</h2>

      <div className="cart-items">
        {cart.map((prod) => (
          <div key={prod.id} className="cart-item">
            <img src={prod.image} alt={prod.title} />

            <div className="cart-info">
              <h3>{prod.title}</h3>
              <p>Cantidad: {prod.quantity}</p>
              <p>Precio unitario: ${prod.price}</p>
              <p className="subtotal">
                Subtotal: ${prod.price * prod.quantity}
              </p>
            </div>

            <button
              className="remove-btn"
              onClick={() => removeItem(prod.id)}
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>Total: ${getTotal()}</h3>

        <div className="cart-actions">
          <button className="clear-btn" onClick={clearCart}>
            Vaciar carrito
          </button>

          <Link to="/checkout" className="checkout-link">
  <button className="checkout-btn">
    Finalizar compra
  </button>
</Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;