import React from "react";

/**
 * ProductCard Component
 *
 * - Displays a single product thumbnail with image and title.
 * - Clicking on the card will trigger the `onClick` handler
 *   to select this product in the parent component.
 *
 * Props:
 *  @param {object} product - The product data object (image, title, etc.)
 *  @param {function} onClick - Callback function when card is clicked
 */

function ProductCard({ product, onClick }) {
  return (
    <div className="product-card" onClick={onClick}>
      <img src={product.image} alt={product.title} loading="lazy" />
      <h3>{product.title}</h3>
    </div>
  );
}
export default ProductCard;