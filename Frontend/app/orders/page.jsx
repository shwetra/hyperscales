// app/products/page.js
"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import "./Products.css";

export default function ProductsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  // Get user from cookie and decode token
  useEffect(() => {
    const token = Cookies.get("token");
    if (!token) {
      router.push("/auth");
      return;
    }

    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      const decoded = JSON.parse(jsonPayload);
      setUser(decoded);
      
      fetchProducts(token, decoded.whmcs_client_id);
    } catch (error) {
      console.error("Error decoding token:", error);
      router.push("/auth");
    }
  }, [router]);

  // Fetch products from WHMCS
  const fetchProducts = async (token, clientId) => {
    try {
      setLoading(true);
      setError(null);
      
      console.log("🔍 Fetching products for client:", clientId);
      
      const response = await fetch(`https://prodapi.hyperscales.in/api/whmcs/client/${clientId}/products`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
      });

      const data = await response.json();
      console.log("📦 Products data:", data);

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch products");
      }

      if (data.success && data.data && data.data.products) {
        let productList = data.data.products.product;
        
        if (!Array.isArray(productList)) {
          productList = [productList];
        }

        setProducts(productList);
        setFilteredProducts(productList);
      } else {
        setProducts([]);
        setFilteredProducts([]);
        setError("No products found");
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      setError(error.message || "Failed to load products");
      setProducts([]);
      setFilteredProducts([]);
    } finally {
      setLoading(false);
    }
  };

  // Filter products
  useEffect(() => {
    let result = products;

    if (filter !== "all") {
      result = result.filter(product => 
        product.status?.toLowerCase() === filter.toLowerCase()
      );
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(product =>
        product.name?.toLowerCase().includes(term) ||
        product.domain?.toLowerCase().includes(term) ||
        product.groupname?.toLowerCase().includes(term) ||
        product.status?.toLowerCase().includes(term)
      );
    }

    setFilteredProducts(result);
    setCurrentPage(1);
  }, [filter, searchTerm, products]);

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Get status color
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "active": return "status-active";
      case "pending": return "status-pending";
      case "terminated": return "status-terminated";
      case "cancelled": return "status-cancelled";
      case "suspended": return "status-suspended";
      default: return "status-default";
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "active": return "✅";
      case "pending": return "⏳";
      case "terminated": return "❌";
      case "cancelled": return "🚫";
      case "suspended": return "⛔";
      default: return "📦";
    }
  };

  const formatDate = (date) => {
    if (!date || date === "0000-00-00") return "N/A";
    return new Date(date).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  const formatPrice = (amount, currency = "USD") => {
    if (!amount || amount === "0.00") return "Free";
    const symbols = { USD: "$", INR: "₹", EUR: "€", GBP: "£" };
    const symbol = symbols[currency] || "$";
    return `${symbol}${parseFloat(amount).toFixed(2)} ${currency}`;
  };

  // View product details
  const viewProductDetails = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
  };

  // Close modal
  const closeModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
    document.body.style.overflow = 'unset';
  };

  // Handle VPS Actions
  const handleVpsAction = async (action, productId) => {
    try {
      setActionLoading(true);
      const token = Cookies.get("token");
      
      const response = await fetch(`https://prodapi.hyperscales.in/api/whmcs/vps/${action}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({ productId }),
      });

      const data = await response.json();
      
      if (data.success) {
        toast.success(`✅ ${action} initiated successfully!`);
        // Refresh products
        const token = Cookies.get("token");
        const decoded = JSON.parse(atob(token.split('.')[1]));
        fetchProducts(token, decoded.whmcs_client_id);
      } else {
        toast.error(`❌ Failed to ${action}: ${data.message}`);
      }
    } catch (error) {
      toast.error(`❌ Error: ${error.message}`);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="products-loading">
        <div className="loader"></div>
        <p>Loading your products...</p>
      </div>
    );
  }

  return (
    <>
      <div className="products-page">
     

        <div className="container">
          {/* Filters */}
          <div className="products-filters">
            <div className="filter-group">
              <button
                className={`filter-btn ${filter === "all" ? "active" : ""}`}
                onClick={() => setFilter("all")}
              >
                All ({products.length})
              </button>
              <button
                className={`filter-btn ${filter === "active" ? "active" : ""}`}
                onClick={() => setFilter("active")}
              >
                Active ({products.filter(p => p.status?.toLowerCase() === "active").length})
              </button>
              <button
                className={`filter-btn ${filter === "pending" ? "active" : ""}`}
                onClick={() => setFilter("pending")}
              >
                Pending ({products.filter(p => p.status?.toLowerCase() === "pending").length})
              </button>
              <button
                className={`filter-btn ${filter === "terminated" ? "active" : ""}`}
                onClick={() => setFilter("terminated")}
              >
                Terminated ({products.filter(p => p.status?.toLowerCase() === "terminated").length})
              </button>
            </div>

            <div className="search-group">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </div>

          {/* Products Table */}
          {currentItems.length === 0 ? (
            <div className="no-products">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
              </svg>
              <h3>No Products Found</h3>
              <p>
                {searchTerm 
                  ? "No products match your search criteria." 
                  : "You don't have any products yet."}
              </p>
              {!searchTerm && (
                <Link href="/" className="browse-products-btn">
                  Browse Products
                </Link>
              )}
            </div>
          ) : (
            <>
              <div className="table-container">
                <table className="products-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Product Name</th>
                      <th>Group</th>
                      {/* <th>Domain</th> */}
                      <th>Status</th>
                      <th>Price</th>
                      <th>Billing Cycle</th>
                      <th>Next Due Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentItems.map((product, index) => (
                      <tr key={product.id || index}>
                        <td>{indexOfFirstItem + index + 1}</td>
                        <td>
                          <div className="product-name-cell">
                            <span className="product-icon-small">
                              {product.groupname?.includes("Hosting") ? "🌐" :
                               product.groupname?.includes("Cloud") ? "☁️" :
                               product.groupname?.includes("Backup") ? "💾" :
                               product.groupname?.includes("VPS") ? "🖥️" : "📦"}
                            </span>
                            {product.name || "Unnamed"}
                          </div>
                        </td>
                        <td>{product.groupname || "N/A"}</td>
                        {/* <td>{product.domain || "N/A"}</td> */}
                        <td>
                          <span className={`status-badge ${getStatusColor(product.status)}`}>
                            {getStatusIcon(product.status)} {product.status || "Unknown"}
                          </span>
                        </td>
                        <td>{formatPrice(product.firstpaymentamount)}</td>
                        <td>{product.billingcycle || "N/A"}</td>
                        <td>{formatDate(product.nextduedate)}</td>
                        <td>
                          <button 
                            className="view-btn"
                            onClick={() => viewProductDetails(product)}
                            title="View Details"
                          >
                            👁️
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pagination">
                  <button 
                    onClick={() => paginate(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="page-btn"
                  >
                    Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                    <button
                      key={number}
                      onClick={() => paginate(number)}
                      className={`page-btn ${currentPage === number ? 'active' : ''}`}
                    >
                      {number}
                    </button>
                  ))}
                  <button 
                    onClick={() => paginate(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="page-btn"
                  >
                    Next
                  </button>
                </div>
              )}

              <div className="products-summary">
                <p>
                  Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredProducts.length)} of {filteredProducts.length} products
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Product Details Modal */}
      {showModal && selectedProduct && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>✕</button>
            
            <div className="modal-header">
              <h2 className="modal-title">{selectedProduct.name}</h2>
              <span className={`status-badge ${getStatusColor(selectedProduct.status)}`}>
                {getStatusIcon(selectedProduct.status)} {selectedProduct.status}
              </span>
            </div>

            <div className="modal-body">
              {/* Product Info */}
              <div className="info-section">
                <h4>Product Information</h4>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Group</span>
                    <span className="info-value">{selectedProduct.groupname || "N/A"}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Registration Date</span>
                    <span className="info-value">{formatDate(selectedProduct.regdate)}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Recurring Amount</span>
                    <span className="info-value">{formatPrice(selectedProduct.recurringamount)}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Billing Cycle</span>
                    <span className="info-value">{selectedProduct.billingcycle || "N/A"}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Next Due Date</span>
                    <span className="info-value">{formatDate(selectedProduct.nextduedate)}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Payment Method</span>
                    <span className="info-value">{selectedProduct.paymentmethodname || "N/A"}</span>
                  </div>
                </div>
              </div>

              {/* Server Information */}
              <div className="info-section">
                <h4>Server Information</h4>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Hostname</span>
                    <span className="info-value">{selectedProduct.domain || "N/A"}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Primary IP</span>
                    <span className="info-value">{selectedProduct.dedicatedip || "N/A"}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Server</span>
                    <span className="info-value">{selectedProduct.serverhostname || "N/A"}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Nameservers</span>
                    <span className="info-value">
                      {selectedProduct.ns1 || "N/A"}
                      {selectedProduct.ns2 && `, ${selectedProduct.ns2}`}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Username</span>
                    <span className="info-value">{selectedProduct.username || "N/A"}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Password</span>
                    <span className="info-value password-field">
                      <span className="password-dots">••••••••</span>
                      <button 
                        className="show-password-btn"
                        onClick={() => {
                          const span = document.querySelector('.password-dots');
                          if (span) {
                            span.textContent = span.textContent === '••••••••' 
                              ? selectedProduct.password 
                              : '••••••••';
                          }
                        }}
                      >
                        Show
                      </button>
                    </span>
                  </div>
                </div>
              </div>

              {/* Configurable Options */}
              {selectedProduct.configoptions?.configoption && 
               Array.isArray(selectedProduct.configoptions.configoption) && 
               selectedProduct.configoptions.configoption.length > 0 && (
                <div className="info-section">
                  <h4>Configurable Options</h4>
                  <div className="config-grid-modal">
                    {selectedProduct.configoptions.configoption.map((opt, idx) => (
                      <div key={idx} className="config-item-modal">
                        <span className="config-label">{opt.option}</span>
                        <span className="config-value">{opt.value || "N/A"}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Additional Information */}
              <div className="info-section">
                <h4>Additional Information</h4>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Order ID</span>
                    <span className="info-value">{selectedProduct.orderid || "N/A"}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Order Number</span>
                    <span className="info-value">{selectedProduct.ordernumber || "N/A"}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Product ID</span>
                    <span className="info-value">{selectedProduct.pid || "N/A"}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Quantity</span>
                    <span className="info-value">{selectedProduct.qty || 1}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="info-section actions-section">
                <h4>Actions</h4>
                <div className="actions-grid">
                  <button 
                    className="action-btn change-password"
                    onClick={() => handleVpsAction('change-password', selectedProduct.id)}
                    disabled={actionLoading}
                  >
                    🔑 Change Password
                  </button>
                  <button 
                    className="action-btn start"
                    onClick={() => handleVpsAction('start', selectedProduct.id)}
                    disabled={actionLoading}
                  >
                    ▶️ Start VPS
                  </button>
                  <button 
                    className="action-btn reboot"
                    onClick={() => handleVpsAction('reboot', selectedProduct.id)}
                    disabled={actionLoading}
                  >
                    🔄 Reboot VPS
                  </button>
                  <button 
                    className="action-btn stop"
                    onClick={() => handleVpsAction('stop', selectedProduct.id)}
                    disabled={actionLoading}
                  >
                    ⏹️ Stop VPS
                  </button>
                  <button 
                    className="action-btn poweroff"
                    onClick={() => handleVpsAction('poweroff', selectedProduct.id)}
                    disabled={actionLoading}
                  >
                    ⚡ Poweroff VPS
                  </button>
                  <button 
                    className="action-btn upgrade"
                    onClick={() => handleVpsAction('upgrade', selectedProduct.id)}
                    disabled={actionLoading}
                  >
                    ⬆️ Upgrade/Downgrade
                  </button>
                  <button 
                    className="action-btn upgrade-options"
                    onClick={() => handleVpsAction('upgrade-options', selectedProduct.id)}
                    disabled={actionLoading}
                  >
                    ⚙️ Upgrade/Downgrade Options
                  </button>
                  <button 
                    className="action-btn cancel"
                    onClick={() => {
                      if (confirm('Are you sure you want to cancel this service?')) {
                        handleVpsAction('cancel', selectedProduct.id);
                      }
                    }}
                    disabled={actionLoading}
                  >
                    ❌ Request Cancellation
                  </button>
                  <button 
                    className="action-btn panel"
                    onClick={() => window.open(`https://${selectedProduct.domain}/`, '_blank')}
                  >
                    🖥️ Enduser Panel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}