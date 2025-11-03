import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../store/context";
import { setProducts, addToCart } from "../store/action";

export default function Products() {
  const { state, dispatch } = useStore();

  useEffect(() => {
    async function fetchProducts() {
      const API_URL = import.meta.env.VITE_PRODUCTS_API ||
        "https://fakestoreapi.com/products";
      const res = await fetch(API_URL);
      const data = await res.json();

      
      const items = Array.isArray(data)
        ? data
        : (data.products || []).map((p) => ({
            id: p.id,
            title: p.title,
            price: p.price,
            image: p.thumbnail || (p.images && p.images[0]) || "",
          }));

      dispatch(setProducts(items));
    }
    fetchProducts();
  }, [dispatch]);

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
      {state.products.length === 0 ? (
        <p className="text-center">Loading products...</p>
      ) : (
        <div className="row">
          {state.products.map((product) => (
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
      )}
    </div>
  );
}
