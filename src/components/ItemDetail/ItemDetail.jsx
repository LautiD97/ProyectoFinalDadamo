import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import ItemCount from "../components/ItemCount";
import { Link } from "react-router-dom";

const ItemDetail = ({ item }) => {

  const { addItem } = useContext(CartContext);

  const [added, setAdded] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleAdd = (quantity) => {

    addItem(item, quantity);
    setAdded(true);

    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  if (!item) return null;

  return (
    <div className="item-detail">

      <img
        src={item.image}
        alt={item.title}
        className="item-detail-img"
      />

      <div className="item-detail-info">
        <h2>{item.title}</h2>
        <p>{item.description}</p>
        <h3>${item.price}</h3>

        {!added ? (
          <ItemCount stock={item.stock} initial={1} onAdd={handleAdd} />
        ) : (
          <Link to="/cart">
            <button className="add-btn">
              Ir al carrito
            </button>
          </Link>
        )}

      </div>

      {showToast && (
        <div className="toast">
          Producto agregado 🛒
        </div>
      )}

    </div>
  );
};

export default ItemDetail;