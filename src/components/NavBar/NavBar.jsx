import { Link } from "react-router-dom";
import CartWidget from "../CartWidget/CartWidget";

function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/">Tech-Store</Link>
      </div>

      <div className="navbar-links">
        <Link to="/">INICIO</Link>
        <Link to="/category/auriculares">AURICULARES</Link>
        <Link to="/category/smartphones">SMARTPHONE</Link>
        <Link to="/category/tablets">TABLETS</Link>
        <Link to="/category/wearables">SMARTWATCH</Link>
      </div>

      <div className="navbar-cart">
        <Link to="/cart">
          <CartWidget />
        </Link>
      </div>
    </nav>
  );
}

export default NavBar;