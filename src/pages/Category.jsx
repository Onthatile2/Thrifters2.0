import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useStore } from "../store/context";
import { addToCart } from "../store/action";

export default function Category() {
  const { category } = useParams();
  const decoded = decodeURIComponent(category);
  const { dispatch } = useStore();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCategory() {
      try {
        setLoading(true);
        setError("");
        const base = import.meta.env.VITE_PRODUCTS_API || "https://fakestoreapi.com/products";
        // If using fakestore default, go to category endpoint; otherwise just fetch base and filter by category if possible
        let url = base;
        if (base.includes("fakestoreapi.com/products")) {
          url = `https://fakestoreapi.com/products/category/${decoded}`;
        }
        const res = await fetch(url);
        const data = await res.json();
        const mapped = Array.isArray(data)
          ? data.map((p) => ({
              id: p.id,
              title: p.title,
              price: p.price,
              image: p.image || p.thumbnail || (p.images && p.images[0]) || "",
              description: p.description,
            }))
          : [];
        setItems(mapped);
      } catch (e) {
        setError("Failed to load category");
      } finally {
        setLoading(false);
      }
    }
    fetchCategory();
  }, [decoded]);

  if (loading) return <p className="text-center">Loading {decoded}...</p>;
  if (error) return <p className="text-center text-danger">{error}</p>;

  return (
    <div>
      <h1 className="black-friday">BLACK FRIDAY!!!!!!!!!!!!! 80% OFF </h1>
      <h2 className="text-center mb-2">Discover more. Spend less.</h2>
      <div className="d-flex justify-content-center gap-2 mb-4 flex-wrap">
        <Link to="/category/men's%20clothing" className="btn btn-outline-secondary btn-sm">Men's Clothing</Link>
        <Link to="/category/women's%20clothing" className="btn btn-outline-secondary btn-sm">Women's Clothing</Link>
        <Link to="/category/jewelery" className="btn btn-outline-secondary btn-sm">Jewellery</Link>
        <Link to="/category/electronics" className="btn btn-outline-secondary btn-sm">Electronics</Link>
      </div>
      <h2 className="text-center mb-3">{decoded}</h2>
      <div className="row">
        {items.map((product) => (
          <div key={product.id} className="col-md-3 mb-4">
            <div className="card h-100 p-3 card-elevated card-product">
              <Link to={`/product/${product.id}`} className="text-decoration-none text-reset">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.title}
                    className="card-img-top"
                    style={{ height: "150px", objectFit: "contain" }}
                  />
                ) : null}
                <h6 className="mt-2">{product.title.slice(0, 40)}{product.title.length > 40 ? "..." : ""}</h6>
              </Link>
              <p className="price-tag mb-2">R{product.price}</p>
              <button
                className="btn btn-sm btn-gradient mt-auto"
                onClick={() => dispatch(addToCart(product))}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
      {items.length === 0 && <p className="text-center">No items found.</p>}
    </div>
  );
}
