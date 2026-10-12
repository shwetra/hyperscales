// "use client";

// import React, { useState, useEffect } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import ServiceBanner from "../../Components/ServiceBanner";
// import LoadingPage from "../../Components/LoadingPage"
// import { useRouter } from "next/navigation";
// import { 
//   FaStar, 
//   FaCheck, 
//   FaRocket, 
//   FaCrown, 
//   FaGem, 
//   FaUsers, 
//   FaCloud, 
//   FaServer,
//   FaArrowRight,
//   FaEye,
//   FaEyeSlash,
//   FaGift,
//   FaFire,
//   FaChevronDown,
//   FaShieldAlt
// } from "react-icons/fa";
// import "./VPSHostingPage.css";

// const VPSHostingPage = () => {
//   const router = useRouter();
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [allExpanded, setAllExpanded] = useState(false);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const response = await fetch("https://prodapi.hyperscales.in/api/whmcs/products");
//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`);
//         }
//         const json = await response.json();

//         if (json.success && json.data && json.data.products) {
//           let productList = json.data.products.product;
//           if (!productList) {
//             productList = Object.values(json.data.products)[0];
//           }
          
//           // Filter for VPS/Cloud products - gid: 1
//           const vpsProducts = productList.filter((p) => {
//             return p.gid === 1;
//           });
          
//           setProducts(vpsProducts);
//         } else {
//           setError("Failed to load products");
//         }
//       } catch (err) {
//         setError(`Error: ${err.message}`);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   // Check if product is active - DYNAMIC detection
//   const isActive = (product) => {
//     // Check if all prices are -1.00 (inactive product)
//     const inr = product.pricing?.INR;
//     const allPricesNegative = inr &&
//       inr.monthly === "-1.00" &&
//       inr.quarterly === "-1.00" &&
//       inr.semiannually === "-1.00" &&
//       inr.annually === "-1.00" &&
//       inr.biennially === "-1.00" &&
//       inr.triennially === "-1.00";
    
//     if (allPricesNegative) return false;

//     // Check if paytype is free but all config options are empty (test product)
//     if (product.paytype === "free") {
//       const hasConfigOptions = product.configoptions?.configoption?.length > 0;
//       const hasCustomFields = product.customfields?.customfield?.length > 0;
//       const hasDescription = product.description && product.description.length > 0;
      
//       if (!hasConfigOptions && !hasCustomFields && !hasDescription) {
//         return false;
//       }
//     }

//     return true;
//   };

//   // Get price - EXACTLY as in API (only monthly on cards)
//   const getPrice = (product) => {
//     const inr = product.pricing?.INR;
//     if (!inr) return "Contact";

//     if (product.paytype === "free") return "FREE!";

//     const allNegative = inr.monthly === "-1.00" && inr.annually === "-1.00";
//     if (allNegative) return "Custom Pricing";

//     // Only show monthly price on cards
//     if (inr.monthly && inr.monthly !== "-1.00") {
//       return `₹${inr.monthly}/mo`;
//     }
    
//     return "Contact";
//   };

//   // Extract features from description
//   const extractFeatures = (description) => {
//     if (!description) return [];
//     const features = [];
//     const clean = description
//       .replace(/<br\s*\/?>/gi, "\n")
//       .replace(/<[^>]*>/g, "")
//       .replace(/\*\*/g, "");
    
//     const lines = clean.split("\n").filter(line => line.trim());
    
//     lines.forEach((line) => {
//       const trimmed = line.trim();
//       if (
//         trimmed &&
//         !trimmed.includes("You may use HTML") &&
//         !trimmed.includes("New line") &&
//         !trimmed.includes("Bold") &&
//         !trimmed.includes("Italics") &&
//         trimmed.length > 3
//       ) {
//         features.push(trimmed.replace(/\s+/g, " ").trim());
//       }
//     });
    
//     return features;
//   };

//   // Get tier label with icon
//   const getTier = (name) => {
//     const lower = name.toLowerCase();
//     if (lower.includes("gold processor")) {
//       const num = parseInt(name.replace(/\D/g, ""));
//       if (num <= 2) return { label: "Starter", icon: <FaRocket size={14} />, color: "success", class: "bg-success bg-opacity-10 text-success" };
//       if (num <= 3) return { label: "Standard", icon: <FaServer size={14} />, color: "primary", class: "bg-primary bg-opacity-10 text-primary" };
//       if (num <= 4) return { label: "Advanced", icon: <FaStar size={14} />, color: "info", class: "bg-info bg-opacity-10 text-info" };
//       if (num <= 6) return { label: "Premium", icon: <FaCrown size={14} />, color: "warning", class: "bg-warning bg-opacity-10 text-warning" };
//       return { label: "Enterprise", icon: <FaGem size={14} />, color: "danger", class: "bg-danger bg-opacity-10 text-danger" };
//     }
//     if (lower.includes("hyperscale cloud")) return { label: "Custom", icon: <FaCloud size={14} />, color: "info", class: "bg-info bg-opacity-10 text-info" };
//     return { label: "", icon: null, color: "", class: "" };
//   };

//   // Toggle all cards expansion
//   const toggleAllCards = (e) => {
//     e.stopPropagation();
//     setAllExpanded(!allExpanded);
//   };

//   // ✅ SECURE: Store ONLY the product ID and page type
//   const handleCardClick = (product) => {
//     // ✅ Store only the PID and page identifier - NO price, NO product data
//     localStorage.setItem('cartItem', JSON.stringify({
//       pid: product.pid,
//       quantity: 1,
//       timestamp: Date.now(),
//       page: 'vps'  // 👈 Page identifier for VPS
//     }));
    
//     // Trigger cart update event for navbar
//     window.dispatchEvent(new Event('cartUpdated'));
    
//     // Redirect to cart page
//     router.push('/cart');
//   };

//   // Get all active products
//   const activeProducts = products.filter(p => isActive(p));
  
//   // Sort: Free first, then by price
//   const sortedProducts = [...activeProducts].sort((a, b) => {
//     if (a.paytype === "free" && b.paytype !== "free") return -1;
//     if (a.paytype !== "free" && b.paytype === "free") return 1;
    
//     const priceA = parseFloat(a.pricing?.INR?.monthly || a.pricing?.INR?.annually || "999999");
//     const priceB = parseFloat(b.pricing?.INR?.monthly || b.pricing?.INR?.annually || "999999");
//     return priceA - priceB;
//   });

//   // Function to get grid classes based on number of products
//   const getGridClasses = (count) => {
//     if (count === 0) return "justify-content-center";
//     if (count === 1) return "justify-content-center";
//     if (count === 2) return "justify-content-center";
//     if (count === 3) return "justify-content-center";
//     return ""; // 4 or more cards - default grid
//   };

//   // Function to get column classes based on number of products
//   const getColumnClasses = (count) => {
//     if (count === 1) return "col-lg-4 col-md-6"; // Centered single card
//     if (count === 2) return "col-lg-4 col-md-6"; // Two cards side by side
//     if (count === 3) return "col-lg-4 col-md-6"; // Three cards in a row
//     return "col-lg-3 col-md-6"; // Four or more cards
//   };

//   if (loading) {
//     return <LoadingPage />;
//   }

//   if (error) {
//     return (
//       <div className="container mt-4">
//         <div className="alert alert-danger">{error}</div>
//       </div>
//     );
//   }

//   const productCount = sortedProducts.length;

//   return (
//     <>
//       <ServiceBanner />

//       <div className="vps-hosting-page">
//         <div className="container py-5">
//           {/* Header */}
//           <div className="text-center mb-5">
//             <span className="badge bg-primary bg-opacity-10 text-primary px-4 py-2 rounded-pill mb-3">
//               <FaCloud className="me-2" /> VPS & Cloud
//             </span>
//             <h1 className="display-4 fw-bold">
//               <span className="text-primary">VPS</span> Hosting Plans
//             </h1>
//             <p className="text-muted lead">
//               Scalable VPS solutions with dedicated resources
//             </p>
//             <div className="d-flex justify-content-center gap-3 mt-3 flex-wrap">
//               <span className="badge bg-light text-dark px-3 py-2">
//                 {productCount} Active Plans
//               </span>
//               <span className="badge bg-light text-dark px-3 py-2">
//                 <FaRocket className="me-1" /> Instant Setup
//               </span>
//               <span className="badge bg-light text-dark px-3 py-2">
//                 <FaShieldAlt className="me-1" /> DDoS Protection
//               </span>
//             </div>
//           </div>

//           {/* Plans Grid - Dynamic centering based on count */}
//           <div className={`row g-4 ${getGridClasses(productCount)}`}>
//             {sortedProducts.map((product) => {
//               const features = extractFeatures(product.description);
//               const price = getPrice(product);
//               const tierInfo = getTier(product.name);
//               const isFree = product.paytype === "free";
//               const isExpanded = allExpanded;
//               const isCustom = product.name.includes("Hyperscale Cloud");

//               const displayFeatures = isExpanded ? features : features.slice(0, 3);
//               const hasMoreFeatures = features.length > 3;

//               // Check if it's a test product
//               const isTestProduct = !product.description && 
//                 (!product.configoptions?.configoption || product.configoptions.configoption.length === 0);

//               return (
//                 <div 
//                   key={product.pid} 
//                   className={`${getColumnClasses(productCount)} d-flex`}
//                   style={{ 
//                     maxWidth: productCount === 1 ? "400px" : "",
//                     marginLeft: productCount === 1 ? "auto" : "",
//                     marginRight: productCount === 1 ? "auto" : ""
//                   }}
//                 >
//                   <div 
//                     className={`vps-plan-card card h-100 border-0 shadow-sm w-100 ${isFree && !isCustom && !isTestProduct ? 'vps-plan-free' : ''} ${isCustom ? 'vps-plan-custom' : ''}`}
//                     onClick={() => handleCardClick(product)}
//                   >
//                     {/* Badges */}
//                     {isFree && !isCustom && !isTestProduct && (
//                       <div className="badge-container free-badge">
//                         <span className="badge bg-success px-3 py-2 rounded-pill shadow-sm">
//                           <FaGift className="me-1" /> FREE
//                         </span>
//                       </div>
//                     )}

//                     {isCustom && (
//                       <div className="badge-container custom-badge">
//                         <span className="badge bg-info text-white px-3 py-2 rounded-pill shadow-sm">
//                           <FaServer className="me-1" /> Custom Config
//                         </span>
//                       </div>
//                     )}

//                     <div className="card-body p-4 d-flex flex-column">
//                       {/* Header */}
//                       <div className="mb-2">
//                         <h5 className="card-title fw-bold mb-2">{product.name}</h5>
//                         {tierInfo.label && tierInfo.icon && (
//                           <span className={`badge ${tierInfo.class} px-3 py-1 rounded-pill`}>
//                             {tierInfo.icon} {tierInfo.label}
//                           </span>
//                         )}
//                       </div>

//                       {/* Price - Only Monthly */}
//                       <div className="mb-3">
//                         <div className="fs-3 fw-bold text-primary">{price}</div>
//                         {!isFree && price !== "Custom Pricing" && price !== "Contact" && price !== "FREE!" && (
//                           <small className="text-muted d-block">Monthly billing</small>
//                         )}
//                         {isFree && !isCustom && !isTestProduct && (
//                           <small className="text-muted d-block">No credit card required</small>
//                         )}
//                         {isCustom && (
//                           <small className="text-muted d-block">Pay for what you use</small>
//                         )}
//                       </div>

//                       {/* Features */}
//                       <ul className="list-unstyled flex-grow-1 mb-3">
//                         {displayFeatures.length > 0 ? (
//                           displayFeatures.map((feature, idx) => (
//                             <li key={idx} className="d-flex align-items-start gap-2 mb-2">
//                               <FaCheck className="text-success mt-1" size={14} style={{ minWidth: '14px' }} />
//                               <span className="small">{feature}</span>
//                             </li>
//                           ))
//                         ) : (
//                           <li className="text-muted small">No features listed</li>
//                         )}
//                       </ul>

//                       {/* View All Button */}
//                       {hasMoreFeatures && (
//                         <button
//                           className="btn btn-link text-primary text-decoration-none p-0 mb-3 text-start view-features-btn"
//                           onClick={toggleAllCards}
//                         >
//                           {allExpanded ? (
//                             <><FaEyeSlash className="me-1" /> Show Less on All</>
//                           ) : (
//                             <><FaEye className="me-1" /> View All Features</>
//                           )}
//                         </button>
//                       )}

//                       {/* Expanded Content - All Features */}
//                       {isExpanded && features.length > 3 && (
//                         <div className="mb-3 expanded-features" onClick={(e) => e.stopPropagation()}>
//                           {features.slice(3).map((feature, idx) => (
//                             <li key={idx} className="d-flex align-items-start gap-2 mb-1">
//                               <FaCheck className="text-success mt-1" size={10} style={{ minWidth: '10px' }} />
//                               <span className="small">{feature}</span>
//                             </li>
//                           ))}
//                         </div>
//                       )}

//                       {/* Click to add to cart indicator */}
//                       <div className="text-center mt-2 pt-2 border-top">
//                         <small className="text-muted">
//                           <FaArrowRight className="me-1" /> Click to add to cart
//                         </small>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           {sortedProducts.length === 0 && (
//             <div className="text-center py-5">
//               <p className="text-muted">No active VPS plans available.</p>
//             </div>
//           )}

//           {/* Comparison Note */}
//           <div className="text-center mt-5 p-4 bg-light rounded-3">
//             <p className="mb-0 text-muted">
//               <FaChevronDown className="me-1" /> Click <strong>"View All Features"</strong> to expand ALL plans and compare side by side.
//               <br />
//               <FaArrowRight className="me-1" /> Click any card to add to cart and proceed to checkout.
//               <br />
//               All VPS plans include DDoS protection, 24/7 support, and 99.9% uptime guarantee.
//             </p>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default VPSHostingPage;


















"use client";

import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import ServiceBanner from "../../Components/ServiceBanner";
import LoadingPage from "../../Components/LoadingPage"
import { useRouter } from "next/navigation";
import { 
  FaStar, 
  FaCheck, 
  FaRocket, 
  FaCrown, 
  FaGem, 
  FaUsers, 
  FaCloud, 
  FaServer,
  FaArrowRight,
  FaEye,
  FaEyeSlash,
  FaGift,
  FaFire,
  FaChevronDown,
  FaShieldAlt
} from "react-icons/fa";
import "./VPSHostingPage.css";
import "./VPSHostingPage.css"; // 👈 NEW

const VPSHostingPage = () => {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [allExpanded, setAllExpanded] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://prodapi.hyperscales.in/api/whmcs/products");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const json = await response.json();

        if (json.success && json.data && json.data.products) {
          let productList = json.data.products.product;
          if (!productList) {
            productList = Object.values(json.data.products)[0];
          }
          
          const vpsProducts = productList.filter((p) => {
            return p.gid === 1;
          });
          
          setProducts(vpsProducts);
        } else {
          setError("Failed to load products");
        }
      } catch (err) {
        setError(`Error: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const isActive = (product) => {
    const inr = product.pricing?.INR;
    const allPricesNegative = inr &&
      inr.monthly === "-1.00" &&
      inr.quarterly === "-1.00" &&
      inr.semiannually === "-1.00" &&
      inr.annually === "-1.00" &&
      inr.biennially === "-1.00" &&
      inr.triennially === "-1.00";
    
    if (allPricesNegative) return false;

    if (product.paytype === "free") {
      const hasConfigOptions = product.configoptions?.configoption?.length > 0;
      const hasCustomFields = product.customfields?.customfield?.length > 0;
      const hasDescription = product.description && product.description.length > 0;
      
      if (!hasConfigOptions && !hasCustomFields && !hasDescription) {
        return false;
      }
    }

    return true;
  };

  const getPrice = (product) => {
    const inr = product.pricing?.INR;
    if (!inr) return "Contact";

    if (product.paytype === "free") return "FREE!";

    const allNegative = inr.monthly === "-1.00" && inr.annually === "-1.00";
    if (allNegative) return "Custom Pricing";

    if (inr.monthly && inr.monthly !== "-1.00") {
      return `₹${inr.monthly}/mo`;
    }
    
    return "Contact";
  };

  const extractFeatures = (description) => {
    if (!description) return [];
    const features = [];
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

  const getTier = (name) => {
    const lower = name.toLowerCase();
    if (lower.includes("gold processor")) {
      const num = parseInt(name.replace(/\D/g, ""));
      if (num <= 2) return { label: "Starter", icon: <FaRocket size={14} />, color: "success", class: "bg-success bg-opacity-10 text-success" };
      if (num <= 3) return { label: "Standard", icon: <FaServer size={14} />, color: "primary", class: "bg-primary bg-opacity-10 text-primary" };
      if (num <= 4) return { label: "Advanced", icon: <FaStar size={14} />, color: "info", class: "bg-info bg-opacity-10 text-info" };
      if (num <= 6) return { label: "Premium", icon: <FaCrown size={14} />, color: "warning", class: "bg-warning bg-opacity-10 text-warning" };
      return { label: "Enterprise", icon: <FaGem size={14} />, color: "danger", class: "bg-danger bg-opacity-10 text-danger" };
    }
    if (lower.includes("hyperscale cloud")) return { label: "Custom", icon: <FaCloud size={14} />, color: "info", class: "bg-info bg-opacity-10 text-info" };
    return { label: "", icon: null, color: "", class: "" };
  };

  const toggleAllCards = (e) => {
    e.stopPropagation();
    setAllExpanded(!allExpanded);
  };

  const handleCardClick = (product) => {
    localStorage.setItem('cartItem', JSON.stringify({
      pid: product.pid,
      quantity: 1,
      timestamp: Date.now(),
      page: 'vps'
    }));
    
    window.dispatchEvent(new Event('cartUpdated'));
    
    router.push('/cart');
  };

  const activeProducts = products.filter(p => isActive(p));
  
  const sortedProducts = [...activeProducts].sort((a, b) => {
    if (a.paytype === "free" && b.paytype !== "free") return -1;
    if (a.paytype !== "free" && b.paytype === "free") return 1;
    
    const priceA = parseFloat(a.pricing?.INR?.monthly || a.pricing?.INR?.annually || "999999");
    const priceB = parseFloat(b.pricing?.INR?.monthly || b.pricing?.INR?.annually || "999999");
    return priceA - priceB;
  });

  const getGridClasses = (count) => {
    if (count === 0) return "justify-content-center";
    if (count === 1) return "justify-content-center";
    if (count === 2) return "justify-content-center";
    if (count === 3) return "justify-content-center";
    return "";
  };

  const getColumnClasses = (count) => {
    if (count === 1) return "col-lg-4 col-md-6";
    if (count === 2) return "col-lg-4 col-md-6";
    if (count === 3) return "col-lg-4 col-md-6";
    return "col-lg-3 col-md-6";
  };

  if (loading) {
    return <LoadingPage />;
  }

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  const productCount = sortedProducts.length;

  return (
    <>
      <ServiceBanner />

      <div className="vps-hosting-page">
        <div className="container py-5">
          {/* Header */}
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary px-4 py-2 rounded-pill mb-3">
              <FaCloud className="me-2" /> VPS & Cloud
            </span>
            <h1 className="display-4 fw-bold">
              <span className="text-primary">VPS</span> Hosting Plans
            </h1>
            <p className="text-muted lead">
              Scalable VPS solutions with dedicated resources
            </p>
            <div className="d-flex justify-content-center gap-3 mt-3 flex-wrap">
              <span className="badge bg-light text-dark px-3 py-2">
                {productCount} Active Plans
              </span>
              <span className="badge bg-light text-dark px-3 py-2">
                <FaRocket className="me-1" /> Instant Setup
              </span>
              <span className="badge bg-light text-dark px-3 py-2">
                <FaShieldAlt className="me-1" /> DDoS Protection
              </span>
            </div>
          </div>

          {/* Plans Grid */}
          <div className={`row g-4 ${getGridClasses(productCount)}`}>
            {sortedProducts.map((product) => {
              const features = extractFeatures(product.description);
              const price = getPrice(product);
              const tierInfo = getTier(product.name);
              const isFree = product.paytype === "free";
              const isExpanded = allExpanded;
              const isCustom = product.name.includes("Hyperscale Cloud");

              const displayFeatures = isExpanded ? features : features.slice(0, 3);
              const hasMoreFeatures = features.length > 3;

              const isTestProduct = !product.description && 
                (!product.configoptions?.configoption || product.configoptions.configoption.length === 0);

              return (
                <div 
                  key={product.pid} 
                  className={`${getColumnClasses(productCount)} d-flex`}
                  style={{ 
                    maxWidth: productCount === 1 ? "400px" : "",
                    marginLeft: productCount === 1 ? "auto" : "",
                    marginRight: productCount === 1 ? "auto" : ""
                  }}
                >
                  <div 
                    className={`vps-plan-card card h-100 border-0 shadow-sm w-100 ${isFree && !isCustom && !isTestProduct ? 'vps-plan-free' : ''} ${isCustom ? 'vps-plan-custom' : ''}`}
                    onClick={() => handleCardClick(product)}
                  >
                    {isFree && !isCustom && !isTestProduct && (
                      <div className="badge-container free-badge">
                        <span className="badge bg-success px-3 py-2 rounded-pill shadow-sm">
                          <FaGift className="me-1" /> FREE
                        </span>
                      </div>
                    )}

                    {isCustom && (
                      <div className="badge-container custom-badge">
                        <span className="badge bg-info text-white px-3 py-2 rounded-pill shadow-sm">
                          <FaServer className="me-1" /> Custom Config
                        </span>
                      </div>
                    )}

                    <div className="card-body p-4 d-flex flex-column">
                      <div className="mb-2">
                        <h5 className="card-title fw-bold mb-2">{product.name}</h5>
                        {tierInfo.label && tierInfo.icon && (
                          <span className={`badge ${tierInfo.class} px-3 py-1 rounded-pill`}>
                            {tierInfo.icon} {tierInfo.label}
                          </span>
                        )}
                      </div>

                      <div className="mb-3">
                        <div className="fs-3 fw-bold text-primary">{price}</div>
                        {!isFree && price !== "Custom Pricing" && price !== "Contact" && price !== "FREE!" && (
                          <small className="text-muted d-block">Monthly billing</small>
                        )}
                        {isFree && !isCustom && !isTestProduct && (
                          <small className="text-muted d-block">No credit card required</small>
                        )}
                        {isCustom && (
                          <small className="text-muted d-block">Pay for what you use</small>
                        )}
                      </div>

                      <ul className="list-unstyled flex-grow-1 mb-3">
                        {displayFeatures.length > 0 ? (
                          displayFeatures.map((feature, idx) => (
                            <li key={idx} className="d-flex align-items-start gap-2 mb-2">
                              <FaCheck className="text-success mt-1" size={14} style={{ minWidth: '14px' }} />
                              <span className="small">{feature}</span>
                            </li>
                          ))
                        ) : (
                          <li className="text-muted small">No features listed</li>
                        )}
                      </ul>

                      {hasMoreFeatures && (
                        <button
                          className="btn btn-link text-primary text-decoration-none p-0 mb-3 text-start view-features-btn"
                          onClick={toggleAllCards}
                        >
                          {allExpanded ? (
                            <><FaEyeSlash className="me-1" /> Show Less on All</>
                          ) : (
                            <><FaEye className="me-1" /> View All Features</>
                          )}
                        </button>
                      )}

                      {isExpanded && features.length > 3 && (
                        <div className="mb-3 expanded-features" onClick={(e) => e.stopPropagation()}>
                          {features.slice(3).map((feature, idx) => (
                            <li key={idx} className="d-flex align-items-start gap-2 mb-1">
                              <FaCheck className="text-success mt-1" size={10} style={{ minWidth: '10px' }} />
                              <span className="small">{feature}</span>
                            </li>
                          ))}
                        </div>
                      )}

                      <div className="text-center mt-2 pt-2 border-top">
                        <small className="text-muted">
                          <FaArrowRight className="me-1" /> Click to add to cart
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {sortedProducts.length === 0 && (
            <div className="text-center py-5">
              <p className="text-muted">No active VPS plans available.</p>
            </div>
          )}

          {/* Comparison Note */}
          <div className="text-center mt-5 p-4 bg-light rounded-3">
            <p className="mb-0 text-muted">
              <FaChevronDown className="me-1" /> Click <strong>"View All Features"</strong> to expand ALL plans and compare side by side.
              <br />
              <FaArrowRight className="me-1" /> Click any card to add to cart and proceed to checkout.
              <br />
              All VPS plans include DDoS protection, 24/7 support, and 99.9% uptime guarantee.
            </p>
          </div>

        {/* ⬇️⬇️⬇️ NEW CLOUD MARKETING SECTION ⬇️⬇️⬇️ */}
<section className="cloud-solutions-section">
  <div className="cloud-solutions-inner">

    <h2 className="cloud-title">
      Boost Your Business with{" "}
      <span className="cloud-gradient">Hyperscale Relabel Cloud Solutions</span>
    </h2>

    <p className="cloud-intro">
      In today’s dynamic digital landscape, almost every business not only needs
      hosting solutions, but they also look for scalable, secure, and
      high-performance cloud infrastructure.
    </p>

    <p>
      At Hyperscale Relabel Solutions, we are providing the best cloud hosting
      services that are specially designed to meet the demands of modern
      businesses. We are providing exceptional services to help our clients in
      the best possible way.
    </p>

    <p>
      So, whether you're a startup, enterprise, or eCommerce store, you can
      invest in our reliable and flexible cloud solutions. We ensure seamless
      performance, enhanced security, and 24/7 availability, and that too at
      budget-friendly prices.
    </p>

    {/* ---- Why choose ---- */}
    <h3 className="cloud-h3">
      Why Choose Hyperscale Relabel Cloud Solutions?
    </h3>
    <p>
      We understand that choosing the right cloud hosting provider is crucial
      for the success of your online presence. However, with Hyperscale Relabel
      Solutions, you don’t need to worry anymore. You will get the following
      benefits:
    </p>

    <div className="cloud-benefits">
      <div className="cloud-benefit-card">
        <h4>Scalable &amp; Flexible Infrastructure</h4>
        <p>
          Our cloud solutions can easily adapt to your business growth. We
          provide solutions that allow you to upgrade or downgrade resources
          instantly based on your specific demand. So, no more worrying about
          server limitations or downtime during peak traffic! We are here to
          provide you with the best solutions.
        </p>
      </div>

      <div className="cloud-benefit-card">
        <h4>Unmatched Security &amp; Data Protection</h4>
        <p>
          Being the best cloud service provider, we prioritize the safety of
          your sensitive data with enterprise-grade security, DDoS protection,
          and AI-driven threat detection. When you invest in our cloud
          solutions, we ensure your sensitive business information remains
          secure from cyber threats at all times.
        </p>
      </div>

      <div className="cloud-benefit-card">
        <h4>Lightning-Fast Performance &amp; 99.99% Uptime</h4>
        <p>
          There is no doubt in the fact that slow websites drive customers away!
          Therefore, our cloud hosting infrastructure is optimized for ultra-fast
          load times with SSD storage, load balancing, and high-speed networks.
          Thus, we ensure a seamless user experience. So, why wait more to
          invest in our cloud solutions?
        </p>
      </div>

      <div className="cloud-benefit-card">
        <h4>Cost-effective, Pay-as-You-Go Pricing</h4>
        <p>
          Why pay for resources you don’t use or have limited use? Our flexible
          pricing model allows you to scale as needed. That’s why, the best part
          is that you only pay for what you use.
        </p>
      </div>

      <div className="cloud-benefit-card">
        <h4>24/7 Expert Support</h4>
        <p>
          Your business needs to adapt to the changing needs. You need timely
          solutions. So, we are ready to provide you with round-the-clock
          services. Also, our expert support team is always ready to assist with
          any technical issues. We guarantee smooth operations without
          interruptions.
        </p>
      </div>
    </div>

    {/* ---- Comparison table ---- */}
    <h3 className="cloud-h3">
      Compare Self and Fully Managed VPS Plans
    </h3>
    <p className="cloud-compare-sub">
      Choose the best VPS Hosting plan for your needs
    </p>

    <div className="cloud-table-wrapper">
      <table className="cloud-table">
        <thead>
          <tr>
            <th>Server &amp; Application Setup</th>
            <th>Self Managed VPS</th>
            <th>Fully Managed VPS</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["Basic server setup with pre-installed control panel", "Yes", "Yes"],
            ["Configured core services", "Yes", "Yes"],
            ["Configured local & offshore backup", "Yes", "Yes"],
            ["Third-party application installations", "No", "Yes"],
            ["Assistance to configure FTP and email clients in their local system", "No", "Yes"],
            ["Assistance to transfer contents between cPanels", "No", "Yes"],
            ["Improve server security by disabling direct root login, change default SSH port etc.", "No", "Yes"],
            ["Basic firewall tweaking and on-demand configuration like blocking IP addresses, closing unused ports etc.", "No", "Yes"],
            ["Installation of security patches and updates provided by the control panel provider", "Yes", "Yes"],
            ["Perform weekly/monthly security audits to find malware on the server", "No", "Yes"],
            ["On-demand email spam review and IP delist process", "No", "Yes"],
            ["Tweak core services like Apache, MySQL, PHP for improved performance", "No", "Yes"],
            ["Regular disk space audit to prevent full disk utilization", "No", "Yes"],
            ["Monitors the core services like HTTP(S), MySQL, FTP, POP, IMAP, SSH, DNS", "No", "Yes"],
            ["Monitors server load & disk space utilization", "No", "Yes"],
            ["Extended Support assistance, on-demand phone assistance by T2/T3 Support Engineer", "No", "Yes"],
            ["Assistance for hardware & network issues", "Yes", "Yes"],
            ["Website & database restoration from the backup", "No", "Yes"],
            ["Assistance for troubleshooting coding-related issues", "No", "No"],
          ].map(([label, self, managed], i) => (
            <tr key={i}>
              <td>{label}</td>
              <td className={self === "Yes" ? "cloud-yes" : "cloud-no"}>{self}</td>
              <td className={managed === "Yes" ? "cloud-yes" : "cloud-no"}>{managed}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* ---- FAQ ---- */}
    <h3 className="cloud-h3">Frequently Asked Questions – VPS Hosting</h3>

    <div className="cloud-faq">
      {[
        {
          q: "What is VPS Server Hosting?",
          a: "Using a technology called Virtualization, isolated virtual machines are created. These come with dedicated resources and full root access, which give you all the features and functions of a dedicated server at no additional cost. This is known as Virtual Private Server (VPS) Hosting.",
        },
        {
          q: "Why Should I Choose VPS Hosting Solutions?",
          a: "VPS hosting provides you with more control and flexibility than shared hosting, offering dedicated resources like CPU, RAM, and disk space, which are all ideal for growing websites or applications that require more power.",
        },
        {
          q: "What's the difference between Self-Managed and Fully Managed VPS Hosting? How do I decide which is best for me?",
          a: "With Self-Managed VPS Hosting, you're responsible for managing the server, updates, and configurations. With Fully Managed VPS Hosting, the hosting provider takes care of all aspects, such as updates, security, and server management. If you're not tech-savvy, Fully Managed is a better choice.",
        },
        {
          q: "Can I increase storage space on my VPS Hosting plan?",
          a: "Yes, VPS hosting plans are scalable, and you can upgrade your storage space as your needs grow.",
        },
        {
          q: "When is the right time to upgrade to virtual server web hosting?",
          a: "If your website is outgrowing shared hosting, needs more control, or experiences increased traffic, it may be time to upgrade to VPS hosting.",
        },
        {
          q: "Can I install cPanel on my VPS Server package?",
          a: "Yes, you can install cPanel on your VPS Server to manage your hosting account with an easy-to-use interface.",
        },
        {
          q: "Do you have a backup & recovery solution for VPS Hosting?",
          a: "Yes, we offer backup and recovery solutions to protect your data and ensure your site can be restored in case of any issues.",
        },
        {
          q: "Do you have a refund policy?",
          a: "Yes, we offer a 30-day money-back guarantee if you're not satisfied with your VPS hosting plan.",
        },
      ].map((item, i) => (
        <details key={i} className="cloud-faq-item">
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>

    {/* ---- CTA ---- */}
    <div className="cloud-cta">
      <h3 className="cloud-cta-title">
        Get Started with Hyperscale Relabel Solutions Today!
      </h3>
      <p>
        Are you ready to take your business to the next level with scalable,
        secure, and high-performance cloud hosting? If yes, connect with
        Hyperscale Relabel Solutions and get all of your cloud infrastructure
        needs at reasonable prices.
      </p>
      <p>
        Contact us today to discuss your hosting requirements and get the best
        cloud solution tailored for your business!
      </p>
    </div>

  </div>
</section>
{/* ⬆️⬆️⬆️ END NEW CLOUD MARKETING SECTION ⬆️⬆️⬆️ */}
        </div>
      </div>
    </>
  );
};

export default VPSHostingPage;