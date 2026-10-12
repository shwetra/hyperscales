"use client";

import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

interface Pricing {
  monthly: string;
  quarterly: string;
  semiannually: string;
  annually: string;
  biennially: string;
  triennially: string;
}

interface Product {
  pid: number;
  gid: number;
  type: string;
  name: string;
  slug: string;
  product_url: string;
  description: string;
  module: string;
  paytype: string;
  pricing: {
    INR: Pricing;
    USD: Pricing;
    EUR: Pricing;
    AED: Pricing;
  };
}

interface ApiResponse {
  success: boolean;
  data: {
    result: string;
    totalresults: number;
    products: {
      product: Product[];
    };
  };
}

const ProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://api.hyperscales.in/api/whmcs/products");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const json: ApiResponse = await response.json();

        if (json.success && json.data && json.data.products) {
          let productList = json.data.products.product;
          if (!productList) {
            productList = Object.values(json.data.products)[0] as Product[];
          }
          setProducts(productList || []);
        } else {
          setError("Failed to load products");
        }
      } catch (err: any) {
        setError(`Error: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Check if product is active (not test/inactive)
  const isActive = (product: Product): boolean => {
    const name = product.name.toLowerCase();
    const testPatterns = ["test", "xyz", "virt", "demo", "sample", "proxmoxtesting"];
    if (testPatterns.some(p => name.includes(p))) return false;

    const inr = product.pricing?.INR;
    const allNegative = inr && 
      inr.monthly === "-1.00" && 
      inr.annually === "-1.00" &&
      inr.quarterly === "-1.00" &&
      inr.semiannually === "-1.00";
    if (allNegative) return false;

    return true;
  };

  // Get category name based on gid and product type
  const getCategory = (product: Product): string => {
    const name = product.name.toLowerCase();
    
    // Dedicated Servers
    if (product.gid === 10 || name.includes("dedicated") || name.includes("bare metal")) {
      return "Dedicated Servers";
    }
    
    // VPS / Cloud
    if (product.gid === 1 || 
        name.includes("vps") || 
        name.includes("cloud") || 
        name.includes("gold processor") ||
        name.includes("proxmox") ||
        name.includes("virtualizor")) {
      return "VPS & Cloud";
    }
    
    // Web Hosting
    if (product.gid === 2 || 
        name.includes("hosting") || 
        name.includes("plan") ||
        name.includes("website") ||
        name.includes("cpanel")) {
      return "Web Hosting";
    }
    
    // SSL Certificates
    if (product.gid === 4 || 
        name.includes("ssl") || 
        name.includes("rapidssl") || 
        name.includes("geotrust") || 
        name.includes("digicert")) {
      return "SSL Certificates";
    }
    
    // VPN
    if (product.gid === 5 || name.includes("vpn") || name.includes("nordvpn")) {
      return "VPN Services";
    }
    
    // Email Services
    if (product.gid === 6 || name.includes("email") || name.includes("spamexperts") || name.includes("scanning")) {
      return "Email Services";
    }
    
    // Backup Services
    if (product.gid === 7 || name.includes("backup") || name.includes("codeguard")) {
      return "Backup Services";
    }
    
    // Security Services
    if (product.gid === 8 || name.includes("security") || name.includes("sitelock")) {
      return "Security Services";
    }
    
    // Professional Email
    if (product.gid === 9 || name.includes("ox app") || name.includes("professional email")) {
      return "Professional Email";
    }
    
    return "Other Services";
  };

  // Get price
  const getPrice = (product: Product): string => {
    const inr = product.pricing?.INR;
    if (!inr) return "Contact";

    if (product.paytype === "free") return "FREE!";

    const allNegative = inr.monthly === "-1.00" && inr.annually === "-1.00";
    if (allNegative) return "Custom Pricing";

    // For Professional Plan with only annual pricing
    if (inr.annually && inr.annually !== "-1.00" && (inr.monthly === "-1.00" || inr.monthly === "-1")) {
      const monthlyPrice = (parseFloat(inr.annually) / 12).toFixed(2);
      return `From Rs.${monthlyPrice}/mo`;
    }

    if (inr.monthly && inr.monthly !== "-1.00") {
      return `Rs.${inr.monthly}/mo`;
    }
    if (inr.annually && inr.annually !== "-1.00") {
      return `Rs.${inr.annually}/yr`;
    }
    return "Contact";
  };

  // Extract features from description with better formatting for web hosting
  const extractFeatures = (description: string): string[] => {
    if (!description) return [];
    const features: string[] = [];
    
    // For web hosting products with bullet points
    if (description.includes("•") || description.includes("•")) {
      const lines = description
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<[^>]*>/g, "")
        .split("\n")
        .filter(line => line.trim());
      
      lines.forEach((line) => {
        const trimmed = line.trim();
        if (trimmed && !trimmed.includes("You may use HTML") && !trimmed.includes("New line")) {
          // Remove bullet points and clean
          const clean = trimmed.replace(/^[••-]\s*/, "").trim();
          if (clean && clean.length > 3) {
            features.push(clean);
          }
        }
      });
      return features;
    }

    // For other products
    const clean = description
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]*>/g, "")
      .replace(/\*\*/g, "");
    
    const lines = clean.split("\n").filter(line => line.trim());
    
    lines.forEach((line) => {
      const trimmed = line.trim();
      if (
        trimmed &&
        !trimmed.includes("You may use HTML") &&
        !trimmed.includes("New line") &&
        !trimmed.includes("Bold") &&
        !trimmed.includes("Italics") &&
        trimmed.length > 3
      ) {
        features.push(trimmed.replace(/\s+/g, " ").trim());
      }
    });
    
    return features;
  };

  // Get key specs from description
  const getKeySpecs = (description: string): string[] => {
    if (!description) return [];
    const specs: string[] = [];
    const lines = description
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]*>/g, "")
      .split("\n");

    const keywords = ["CPU:", "RAM:", "Storage:", "Bandwidth:", "Data Transfer:", "Websites", "Mailboxes", "NVMe", "GB", "MBPS"];
    lines.forEach((line) => {
      const clean = line.trim();
      if (keywords.some(k => clean.includes(k))) {
        specs.push(clean.replace(/^[•\-]\s*/, "").trim());
      }
    });

    return specs.slice(0, 4);
  };

  // Get tier badge
  const getTier = (name: string): string => {
    const lower = name.toLowerCase();
    if (lower.includes("professional")) return "⭐ Professional";
    if (lower.includes("business")) return "💼 Business";
    if (lower.includes("standard")) return "🔵 Standard";
    if (lower.includes("basic")) return "🟢 Basic";
    if (lower.includes("premium")) return "👑 Premium";
    if (lower.includes("enterprise")) return "🏢 Enterprise";
    return "";
  };

  // Filter active products
  const activeProducts = products.filter(p => isActive(p));

  // Group products by category
  const groupedProducts: { [key: string]: Product[] } = {};
  activeProducts.forEach((product) => {
    const category = getCategory(product);
    if (!groupedProducts[category]) {
      groupedProducts[category] = [];
    }
    groupedProducts[category].push(product);
  });

  // Sort categories
  const categoryOrder = ["VPS & Cloud", "Web Hosting", "Dedicated Servers", "SSL Certificates", "VPN Services", "Email Services", "Backup Services", "Security Services", "Professional Email", "Other Services"];
  const sortedCategories = Object.keys(groupedProducts).sort((a, b) => {
    const aIndex = categoryOrder.indexOf(a);
    const bIndex = categoryOrder.indexOf(b);
    if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
    if (aIndex !== -1) return -1;
    if (bIndex !== -1) return 1;
    return a.localeCompare(b);
  });

  // Sort products within Web Hosting by price
  const sortProducts = (products: Product[], category: string): Product[] => {
    if (category === "Web Hosting") {
      // Sort by price: Free first, then by monthly price
      return [...products].sort((a, b) => {
        const aPrice = parseFloat(a.pricing?.INR?.monthly || a.pricing?.INR?.annually || "999999");
        const bPrice = parseFloat(b.pricing?.INR?.monthly || b.pricing?.INR?.annually || "999999");
        return aPrice - bPrice;
      });
    }
    return products;
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold">
          <span className="text-primary">Hyperscale</span> Products
        </h1>
        <p className="text-muted lead">
          Discover our range of hosting and cloud solutions
        </p>
        <span className="badge bg-primary px-3 py-2">
          {activeProducts.length} Active Products
        </span>
      </div>

      {/* Products by Category */}
      {sortedCategories.map((categoryName) => {
        const categoryProducts = sortProducts(groupedProducts[categoryName] || [], categoryName);
        if (categoryProducts.length === 0) return null;

        // Category Icon
        const getIcon = (name: string) => {
          if (name.includes("VPS") || name.includes("Cloud")) return "☁️";
          if (name.includes("Hosting")) return "🌐";
          if (name.includes("Dedicated")) return "🖥️";
          if (name.includes("SSL")) return "🔒";
          if (name.includes("VPN")) return "🔐";
          if (name.includes("Email")) return "📧";
          if (name.includes("Backup")) return "💾";
          if (name.includes("Security")) return "🛡️";
          return "📦";
        };

        return (
          <div key={categoryName} className="mb-5">
            <h2 className="h3 mb-3 pb-2 border-bottom">
              {getIcon(categoryName)} {categoryName}
              <span className="badge bg-secondary rounded-pill ms-2">
                {categoryProducts.length}
              </span>
            </h2>

            <div className="row g-4">
              {categoryProducts.map((product) => {
                const features = extractFeatures(product.description);
                const price = getPrice(product);
                const isFree = product.paytype === "free";
                const tier = getTier(product.name);
                const keySpecs = getKeySpecs(product.description);
                
                // For Web Hosting, show more features (up to 8)
                const maxFeatures = categoryName === "Web Hosting" ? 8 : 4;
                const displayFeatures = features.slice(0, maxFeatures);
                const hasMoreFeatures = features.length > maxFeatures;

                return (
                  <div key={product.pid} className="col-md-6 col-lg-4">
                    <div className={`card h-100 border-0 shadow-sm hover-card ${isFree ? 'border border-success border-2' : ''}`}>
                      <div className="card-body p-4 d-flex flex-column">
                        {/* Product Name */}
                        <h5 className="card-title fw-bold">{product.name}</h5>

                        {/* Tier Badge */}
                        {tier && (
                          <span className={`badge ${isFree ? 'bg-success' : 'bg-primary'} mb-2`}>
                            {tier}
                          </span>
                        )}

                        {/* Key Specs as badges */}
                        {keySpecs.length > 0 && (
                          <div className="mb-2">
                            {keySpecs.map((spec, idx) => (
                              <span key={idx} className="badge bg-light text-dark me-1 mb-1">
                                {spec}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Price */}
                        <div className="mb-3">
                          <span className="display-6 fw-bold text-primary">{price}</span>
                          {isFree && (
                            <span className="badge bg-success ms-2">Free Forever</span>
                          )}
                          {categoryName === "Web Hosting" && !isFree && (
                            <span className="text-muted small ms-2">per month</span>
                          )}
                        </div>

                        {/* Features */}
                        {displayFeatures.length > 0 && (
                          <ul className="list-unstyled flex-grow-1">
                            {displayFeatures.map((feature, idx) => (
                              <li key={idx} className="d-flex align-items-start gap-2 mb-2">
                                <span className="text-success mt-1">✓</span>
                                <span className="small">{feature}</span>
                              </li>
                            ))}
                            {hasMoreFeatures && (
                              <li className="text-muted small mt-1">
                                + {features.length - maxFeatures} more features
                              </li>
                            )}
                          </ul>
                        )}

                        {/* Action Button */}
                        <div className="d-flex gap-2">
                          <a
                            href={product.product_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`btn ${isFree ? 'btn-success' : 'btn-primary'} flex-grow-1`}
                          >
                            {isFree ? 'Get Started' : 'Order Now'}
                          </a>
                          {!isFree && (
                            <button className="btn btn-outline-secondary">
                              Details
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      <style jsx>{`
        .hover-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .hover-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.1) !important;
        }
        .card {
          background: white;
        }
      `}</style>
    </div>
  );
};

export default ProductsPage;