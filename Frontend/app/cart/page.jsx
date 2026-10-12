"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import LoadingPage from "../../Components/LoadingPage";
import DefaultCart from "../../cartPages/DefaultCart";
import VPCart from "../../cartPages/VPCart";
import WebHostingCart from "../../cartPages/WebHostingCart";
import Cookies from "js-cookie";
import DedicatedCart from "../../cartPages/Dedicated";

const CartPage = () => {
  const router = useRouter();
  const [cartItem, setCartItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pageType, setPageType] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      setLoading(true);

      let stored = localStorage.getItem('cartItem');
      let items = [];
      
      if (stored) {
        const { pid, page, quantity = 1 } = JSON.parse(stored);
        if (pid) {
          const response = await fetch(`https://prodapi.hyperscales.in/api/whmcs/product/${pid}`);
          if (response.ok) {
            const json = await response.json();
            if (json.success && json.data?.products?.product) {
              const product = json.data.products.product;
              const allPricing = extractPricing(product);
              items = [{
                ...product,
                allPricing: allPricing,
                quantity: quantity,
                addedAt: new Date().toISOString()
              }];
              setPageType(page || 'default');
            }
          }
        }
      } else {
        // Old format - check cartItems
        const oldData = localStorage.getItem('cartItems');
        if (oldData) {
          items = JSON.parse(oldData);
          if (items.length > 0) {
            setPageType('default');
          }
        }
      }
      
      if (items.length > 0) {
        const item = items[0];
        setCartItem(item);
      } else {
        setCartItem(null);
        setPageType(null);
      }
    } catch (error) {
      console.error('Error loading cart:', error);
      setError(error.message);
      setCartItem(null);
      setPageType(null);
    } finally {
      setLoading(false);
    }
  };

  const extractPricing = (product) => {
    const inr = product.pricing?.INR;
    if (!inr) return [];

    const prices = [];
    
    if (inr.monthly && inr.monthly !== "-1.00") {
      prices.push({ period: "Monthly", price: `₹${inr.monthly}` });
    }
    if (inr.quarterly && inr.quarterly !== "-1.00") {
      prices.push({ period: "Quarterly", price: `₹${inr.quarterly}` });
    }
    if (inr.semiannually && inr.semiannually !== "-1.00") {
      prices.push({ period: "Semiannually", price: `₹${inr.semiannually}` });
    }
    if (inr.annually && inr.annually !== "-1.00") {
      prices.push({ period: "Annually", price: `₹${inr.annually}` });
    }
    if (inr.biennially && inr.biennially !== "-1.00") {
      prices.push({ period: "Biennially", price: `₹${inr.biennially}` });
    }
    if (inr.triennially && inr.triennially !== "-1.00") {
      prices.push({ period: "Triennially", price: `₹${inr.triennially}` });
    }

    return prices;
  };

  const renderCartComponent = () => {
    if (!cartItem) {
      return <DefaultCart cartItem={null} onUpdate={loadCart} />;
    }

    switch (pageType) {
      case 'vps':
        return <VPCart cartItem={cartItem} onUpdate={loadCart} />;
      case 'webhosting':
        return <WebHostingCart cartItem={cartItem} onUpdate={loadCart} />;
      case 'dedicated':
        return <DedicatedCart cartItem={cartItem} onUpdate={loadCart} />;
      default:
        switch (cartItem.gid) {
          case 1:
            return <VPCart cartItem={cartItem} onUpdate={loadCart} />;
          case 2:
            return <WebHostingCart cartItem={cartItem} onUpdate={loadCart} />;
          case 10:
            return <DedicatedCart cartItem={cartItem} onUpdate={loadCart} />;
          default:
            return <DefaultCart cartItem={cartItem} onUpdate={loadCart} />;
        }
    }
  };

  const retryLoad = () => {
    setError(null);
    setLoading(true);
    loadCart();
  };

  if (loading) {
    return <LoadingPage />;
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="text-center py-5">
          <div className="display-1 text-danger mb-3">⚠️</div>
          <h4 className="text-danger">{error}</h4>
          <p className="text-muted">There was an error loading your cart. Please try again.</p>
          <div className="d-flex gap-2 justify-content-center mt-3">
            <button className="btn btn-primary" onClick={retryLoad}>
              Retry
            </button>
            <button className="btn btn-outline-secondary" onClick={() => {
              localStorage.removeItem('cartItem');
              localStorage.removeItem('cartItems');
              router.push('/');
            }}>
              Clear Cart & Browse
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page-wrapper">
      {renderCartComponent()}
    </div>
  );
};

export default CartPage;