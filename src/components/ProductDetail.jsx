import React from "react";
import "../styles/product.scss";

/**
 * ProductDetail Component
 *
 * - Displays detailed information for the selected product.
 * - Shows price, description, rating stars, and an "Add to Cart" button.
 * - If no product is selected, a placeholder message is shown.
 *
 * Props:
 *  @param {object} product - The currently selected product (or null if none)
 */


function ProductDetail({ product }) {
  if (!product) return <aside className="detail-box">Select a product</aside>;

  return (
    <aside className="detail-box">
      <h2>${product.price}</h2>
      <p>{product.description}</p>
      <div className="rating">
      <p className="star">  {"★".repeat(Math.round(product.rating?.rate || 0))}</p>
      <p> {"☆".repeat(5 - Math.round(product.rating?.rate || 0))}</p> 
        <span>({product.rating?.count})</span>
      </div>
      <button className="add-btn">Add to Cart</button>
    </aside>
  );
}

export default ProductDetail;