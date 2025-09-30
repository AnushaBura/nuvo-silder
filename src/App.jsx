import React, { useState, useEffect } from "react";
import useProducts from "./hooks/useProducts";
import Slider from "./components/Slider";
import ProductDetail from "./components/ProductDetail";
import "./styles/globals.scss";

/**
 * App Component
 *
 * - Root component that ties everything together.
 * - Fetches products from FakeStoreAPI using custom `useProducts` hook.
 * - Manages the currently selected product in local state.
 * - Renders:
 *    1. Header with static SEO-friendly text.
 *    2. Main content area with:
 *        - Slider (product list + chevrons)
 *        - ProductDetail (details of selected product)
 */
function App() {
  const { products, loading, error } = useProducts();
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (products.length > 0) {
      setSelected(products[0]);
    }
  }, [products]);

  if (loading) return <p className="loading">Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="app-container">
      {/* Static SEO heading/description */}
      <header className="app-header">
        <h1>Heading</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis
          architecto neque illum eius error, totam mollitia reiciendis officiis
          quis magnam?
        </p>
      </header>

      <main className="app-body">
        <Slider products={products} selected={selected} onSelect={setSelected} />
        <ProductDetail product={selected} />
      </main>
    </div>
  );
}

export default App;