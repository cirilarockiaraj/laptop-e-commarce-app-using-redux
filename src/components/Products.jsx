import React from "react";
import { Link } from "react-router-dom";
import Product from "./Product";

const Products = ({products, dispatch}) => {
  return (
    <div className="products">
      <div className="header">
        <h2>Featured laptops</h2>
        <Link>View all →</Link>
      </div>
      <div className="contents">
        {
          products.map((product) => (
            <Product key={product.id} product={product} dispatch={dispatch} />
          ))
        }
      </div>
    </div>
  );
};

export default Products;
