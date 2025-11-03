import React, { useEffect, useMemo, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useStore } from "../store/context";
import { addToCart, setProducts } from "../store/action";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const product = useMemo(() => {
    const pid = Number(id);
    return state.products.find((p) => Number(p.id) === pid);
  }, [state.products, id]);

  useEffect(() => {
    async function ensureData() {
      if (!product) {
        try {
          setLoading(true);
          setError("");
          const base = import.meta.env.VITE_PRODUCTS_API || "https://fakestoreapi.com/products";
          const singleUrl = /products\/$/.test(base) || base.endsWith("/products")
            ? `${base}/${id}`
            : `${base}`;
          const res = await fetch(singleUrl);
          const data = await res.json();

          let item = null;
          if (Array.isArray(data)) {
            item = data.find((p) => Number(p.id) === Number(id));
          } else if (data && typeof data === "object") {
            if (data.id) item = data; // single item shape
            if (!item && data.products) {
              item = (data.products || []).find((p) => Number(p.id) === Number(id));
            }
          }

          if (item) {
            const mapped = {
              id: item.id,
              title: item.title,
              price: item.price,
              image: item.image || item.thumbnail || (item.images && item.images[0]) || "",
              description: item.description || "",
            };
            const exists = state.products.some((p) => Number(p.id) === Number(mapped.id));
            if (!exists) {
              dispatch(setProducts([...state.products, mapped]));
            }
          } else {
            setError("Product not found");
          }
        } catch (e) {
          setError("Failed to load product");
        } finally {
          setLoading(false);
        }
      }
    }
    ensureData();
  }, [product, id, dispatch, state.products]);

  if (loading) return <div className="container py-4"><p>Loading product...</p></div>;
  if (error) return <div className="container py-4"><p className="text-danger">{error}</p></div>;
  if (!product) return null;

  return (
    <div className="row g-4">
      <div className="col-md-5 d-flex align-items-start justify-content-center">
        {product.image ? (
          <img
            src={product.image}
            alt={product.title}
            className="img-fluid mb-3"
            style={{ maxHeight: 400, objectFit: "contain" }}
          />
        ) : null}
      </div>
      <div className="col-md-7">
        <h3>{product.title}</h3>
        {product.description ? (
          <p className="text-muted">{product.description}</p>
        ) : null}
        <p className="price-tag fs-5">R{product.price}</p>
        <div className="d-flex gap-2">
          <button className="btn btn-gradient" onClick={() => dispatch(addToCart(product))}>Add to Cart</button>
          <Link to="/" className="btn btn-ghost">Back to Store</Link>
        </div>
      </div>
    </div>
  );
}
