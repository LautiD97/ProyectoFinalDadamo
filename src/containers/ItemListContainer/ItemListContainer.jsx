import { useParams, Link } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "../../context/CartContext";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";
import heroImg from "../../assets/images/hero5.jpeg";

function ItemListContainer() {
  const { categoryId } = useParams();
  const { addItem } = useContext(CartContext);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));

        const items = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setProducts(items);
      } catch (error) {
        console.error("Error trayendo productos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = categoryId
    ? products.filter((product) => product.category === categoryId)
    : products;

  if (loading) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        Cargando productos...
      </h2>
    );
  }

  return (
    <>
      {!categoryId && (
        <section className="hero">
          <img src={heroImg} alt="Hero" className="hero-img" />
          <div className="hero-overlay">
            <h1>Innovación en cada detalle</h1>
            <p>Viví la experiencia TechStore.</p>
            <a href="#productos" className="hero-btn">
              Explorar ahora
            </a>
          </div>
        </section>
      )}

      <section className="products" id="productos">
        <h2>
          {categoryId
            ? `Categoría: ${categoryId}`
            : "Productos Destacados"}
        </h2>

        {filteredProducts.length === 0 ? (
          <h3>No hay productos en esta categoría</h3>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <Link to={`/item/${product.id}`} className="product-link">
                  <img src={product.image} alt={product.title} />
                  <h3>{product.title}</h3>
                </Link>

                <p className="price">${product.price}</p>

                <button
                  className="add-btn"
                  onClick={() => addItem(product, 1)}
                >
                  Agregar al carrito
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default ItemListContainer;