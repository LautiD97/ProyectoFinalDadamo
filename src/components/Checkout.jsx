import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/config";

const Checkout = () => {
  const { cart, getTotal, clearCart } = useContext(CartContext);
  const [orderId, setOrderId] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const order = {
      buyer: {
        name: e.target.name.value,
        email: e.target.email.value,
      },
      items: cart,
      total: getTotal(),
      date: new Date(),
    };

    try {
      const ordersRef = collection(db, "orders");
      const doc = await addDoc(ordersRef, order);

      setOrderId(doc.id);
      clearCart();
    } catch (error) {
      console.log(error);
    }
  };

  if (orderId) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h2>Gracias por tu compra 🙌</h2>
        <p>ID de tu orden:</p>
        <strong>{orderId}</strong>
      </div>
    );
  }

  return (
    <div style={{ padding: "40px" }}>
      <h2>Checkout</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Nombre"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          required
        />

        <button type="submit">
          Confirmar compra
        </button>
      </form>
    </div>
  );
};

export default Checkout;