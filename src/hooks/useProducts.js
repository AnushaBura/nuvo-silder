import { useState, useEffect } from "react";

/**
 * useProducts - Custom React Hook
 *
 * Purpose:
 * - Encapsulates fetching logic for products from the FakeStoreAPI.
 * - Manages loading state, error handling, and cleanup automatically.
 * - Returns data in a reusable format so multiple components can use it.
 *
 * @param {number} limit - Number of products to fetch (default = 3).
 *
 * Returns:
 * - products: Array of fetched product objects
 * - loading: Boolean flag for loading state
 * - error: Error message string if the request fails
 */
export default function useProducts(limit = 3) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchData() {
      try {
        setLoading(true);
        const res = await fetch(`https://fakestoreapi.com/products?limit=${limit}`);
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        if (isMounted) setProducts(data);
      } catch (err) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchData();

    return () => {
      isMounted = false; // cleanup
    };
  }, [limit]);

  return { products, loading, error };
}