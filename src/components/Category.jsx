import React from "react";

const Category = ({ category }) => {
  return (
    <div className="category">
      <h2>Shop by category</h2>
      <div className="card-container">
        {category.map((cata, index) => (
          <div className="card" key={index}>
            <i className={cata.icon}></i>
            <p>{cata.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;
