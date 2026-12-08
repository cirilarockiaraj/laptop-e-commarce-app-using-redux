import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Context from "./Context";
import { useSelector } from "react-redux";

const Header = ({ isCart }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const carts = useSelector((state)=> state.productStore.carts)

  return (
    <nav className="navbar">
      <div className="brand">
        <i className="fa-solid fa-laptop"></i>
        <h3>LaptopHub</h3>
      </div>

      <ul className={`navs ${isOpen ? "nav-mobile" : ""}`}>
        <li>
          <Link>Home</Link>
        </li>
        <li>
          <Link>Shop</Link>
        </li>
        <li>
          <Link>Deals</Link>
        </li>
        <li>
          <Link>About</Link>
        </li>
      </ul>

      <div className="actions">
        {!isCart && (
          <>
            <button aria-label="Search">
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>

            <button onClick={() => navigate("/cart")}>
              <i className="fa-solid fa-cart-shopping"></i>
              <sup className="count">{carts.length}</sup>
            </button>
          </>
        )}

        {isCart && (
          <button className="products-btn" onClick={() => navigate("/")}>
            <i className="fa-solid fa-angles-left"></i>
            Products
          </button>
        )}

        <button
          className="menu-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <i
            className={`fa-solid ${isOpen ? "fa-xmark" : "fa-bars-staggered"}`}
          ></i>
        </button>
      </div>
    </nav>
  );
};

export default Header;
