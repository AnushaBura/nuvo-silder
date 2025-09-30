import React from "react";

/**
 * ChevronButton Component
 *
 * - Renders a circular button with a chevron (arrow) inside.
 * - The button shows active state when the product is selected.
 * - Direction (left/right) is toggled based on `active` for demo purposes.
 *
 * Props:
 *  @param {boolean} active - Whether the button is currently active (selected product).
 *  @param {function} onClick - Function to handle click events (select product).
 */

function ChevronButton({ active, onClick }) {
  return (
    <button
      className={`chevron-btn ${active ? "active" : ""} ${active ? "right" : "left"}`}
      onClick={onClick}
      aria-label="Select product"
    >
      <span className="chevron"></span>
    </button>
  );
}

export default ChevronButton;