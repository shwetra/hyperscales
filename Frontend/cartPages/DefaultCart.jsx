// app/cart/components/DefaultCart.jsx
"use client";

import React from "react";
import { FaArrowLeft, FaShoppingCart } from "react-icons/fa";
import { useRouter } from "next/navigation";

const DefaultCart = ({ cartItem, onUpdate }) => {
  const router = useRouter();

  if (!cartItem) {
    return (
      <div className="container py-5">
        <div className="text-center py-5">
          <div className="display-1 text-muted mb-3">🛒</div>
          <h3 className="text-muted">Your cart is empty</h3>
          <p className="text-muted">Browse our products and click any card to add to cart.</p>
          <button className="btn btn-primary mt-3" onClick={() => router.back()}>
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="card">
        <div className="card-body">
          <h3>{cartItem.name}</h3>
          <p>Product Type: {cartItem.gid}</p>
          <button className="btn btn-outline-secondary" onClick={() => router.back()}>
            <FaArrowLeft className="me-2" /> Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default DefaultCart;