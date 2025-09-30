import React from "react";
import ProductCard from "./ProductCard";
import ChevronButton from "./ChevronButton";
import "../styles/slider.scss";

/**
 * Slider Component
 *
 * - Displays a vertical list of product cards with chevron buttons.
 * - Each item in the slider consists of:
 *    1. ProductCard → shows product thumbnail + title.
 *    2. ChevronButton → indicates selectability and highlights if active.
 * - When a product is clicked (via card or chevron), it becomes the selected product.
 *
 * Props:
 *  @param {Array} products - List of product objects from API.
 *  @param {Object|null} selected - Currently selected product object.
 *  @param {Function} onSelect - Callback to update the selected product in parent.
 */

function Slider({ products, selected, onSelect }) {
  return (
    <section className="slider">
      {products.map((p, index) => {
        return (
          <div
            key={p.id}
            className={`slider-item ${selected?.id === p.id ? "active" : ""}`}
          >
            <ProductCard product={p} onClick={() => onSelect(p)} />
            <ChevronButton
              active={selected?.id === p.id}
              onClick={() => onSelect(p)}
            />
          </div>
        );
      })}
    </section>
  );
}

export default Slider;
