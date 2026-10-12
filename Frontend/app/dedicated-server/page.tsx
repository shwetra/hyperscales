"use client";

import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import ServiceBanner from "../../Components/ServiceBanner";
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
  FaShieldAlt,
  FaMicrochip,
  FaMemory,
  FaHdd,
  FaTachometerAlt
} from "react-icons/fa";
import "./DedicatedServerPage.css";
import LoadingPage from "../../Components/LoadingPage";

const DedicatedServerPage = () => {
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
          
          // Filter for Dedicated Server products - gid: 10
          const dedicatedProducts = productList.filter((p) => {
            return p.gid === 10;
          });
          
          setProducts(dedicatedProducts);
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

  // Check if product is active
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

  // Get price - only monthly on cards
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

  // Extract features from description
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

  // Get tier label with icon
  const getTier = (name) => {
    const lower = name.toLowerCase();
    if (lower.includes("basic")) return { label: "Basic", icon: <FaGem size={14} />, color: "success", class: "bg-success bg-opacity-10 text-success" };
    if (lower.includes("standard")) return { label: "Standard", icon: <FaServer size={14} />, color: "primary", class: "bg-primary bg-opacity-10 text-primary" };
    if (lower.includes("pro")) return { label: "Professional", icon: <FaStar size={14} />, color: "info", class: "bg-info bg-opacity-10 text-info" };
    if (lower.includes("enterprise")) return { label: "Enterprise", icon: <FaCrown size={14} />, color: "danger", class: "bg-danger bg-opacity-10 text-danger" };
    if (lower.includes("premium")) return { label: "Premium", icon: <FaGem size={14} />, color: "warning", class: "bg-warning bg-opacity-10 text-warning" };
    return { label: "", icon: null, color: "", class: "" };
  };

  // Toggle all cards expansion
  const toggleAllCards = (e) => {
    e.stopPropagation();
    setAllExpanded(!allExpanded);
  };

  // ✅ Handle card click - SAME AS VPS (store only PID)
  const handleCardClick = (product) => {
    // ✅ Store only the PID and page type (SAME AS VPS)
    localStorage.setItem('cartItem', JSON.stringify({
      pid: product.pid,
      quantity: 1,
      timestamp: Date.now(),
      page: 'dedicated'  // 👈 Page identifier for Dedicated
    }));
    
    // Trigger cart update event for navbar
    window.dispatchEvent(new Event('cartUpdated'));
    
    // ✅ Redirect to dedicated cart page
    router.push('/cart');
  };

  // Get all active products
  const activeProducts = products.filter(p => isActive(p));
  
  // Sort: Free first, then by price
  const sortedProducts = [...activeProducts].sort((a, b) => {
    if (a.paytype === "free" && b.paytype !== "free") return -1;
    if (a.paytype !== "free" && b.paytype === "free") return 1;
    
    const priceA = parseFloat(a.pricing?.INR?.monthly || a.pricing?.INR?.annually || "999999");
    const priceB = parseFloat(b.pricing?.INR?.monthly || b.pricing?.INR?.annually || "999999");
    return priceA - priceB;
  });

  // Function to get grid classes based on number of products
  const getGridClasses = (count) => {
    if (count === 0) return "justify-content-center";
    if (count === 1) return "justify-content-center";
    if (count === 2) return "justify-content-center";
    if (count === 3) return "justify-content-center";
    return "";
  };

  // Function to get column classes based on number of products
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

      <div className="dedicated-server-page">
        <div className="container py-5">
          {/* Header */}
          <div className="text-center mb-5">
            <span className="badge bg-danger bg-opacity-10 text-danger px-4 py-2 rounded-pill mb-3">
              <FaServer className="me-2" /> Dedicated Servers
            </span>
            <h1 className="display-4 fw-bold">
              <span className="text-danger">Dedicated</span> Server Plans
            </h1>
            <p className="text-muted lead">
              Enterprise-grade dedicated hosting solutions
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
                    className={`dedicated-plan-card card h-100 border-0 shadow-sm w-100 ${!isFree && !isTestProduct ? 'dedicated-plan-premium' : ''} ${isFree && !isTestProduct ? 'dedicated-plan-free' : ''}`}
                    onClick={() => handleCardClick(product)}
                    style={{ cursor: 'pointer' }}
                  >
                    {isFree && !isTestProduct && (
                      <div className="badge-container free-badge">
                        <span className="badge bg-success px-3 py-2 rounded-pill shadow-sm">
                          <FaGift className="me-1" /> FREE
                        </span>
                      </div>
                    )}

                    <div className="card-body p-4 d-flex flex-column">
                      {/* Header */}
                      <div className="mb-2">
                        <h5 className="card-title fw-bold mb-2">{product.name}</h5>
                        {tierInfo.label && tierInfo.icon && (
                          <span className={`badge ${tierInfo.class} px-3 py-1 rounded-pill`}>
                            {tierInfo.icon} {tierInfo.label}
                          </span>
                        )}
                      </div>

                      {/* Price */}
                      <div className="mb-3">
                        <div className="fs-3 fw-bold text-danger">{price}</div>
                        {!isFree && price !== "Custom Pricing" && price !== "Contact" && price !== "FREE!" && (
                          <small className="text-muted d-block">Monthly billing</small>
                        )}
                        {isFree && !isTestProduct && (
                          <small className="text-muted d-block">No credit card required</small>
                        )}
                      </div>

                      {/* Features */}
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

                      {/* View All Button */}
                      {hasMoreFeatures && (
                        <button
                          className="btn btn-link text-danger text-decoration-none p-0 mb-3 text-start view-features-btn"
                          onClick={toggleAllCards}
                        >
                          {allExpanded ? (
                            <><FaEyeSlash className="me-1" /> Show Less on All</>
                          ) : (
                            <><FaEye className="me-1" /> View All Features</>
                          )}
                        </button>
                      )}

                      {/* Expanded Content */}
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

                      {/* Click to add to cart indicator */}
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
              <p className="text-muted">No active dedicated server plans available.</p>
            </div>
          )}

          {/* Comparison Note */}
          <div className="text-center mt-5 p-4 bg-light rounded-3">
            <p className="mb-0 text-muted">
              <FaChevronDown className="me-1" /> Click <strong>"View All Features"</strong> to expand ALL plans and compare side by side.
              <br />
              <FaArrowRight className="me-1" /> Click any card to add to cart and proceed to checkout.
              <br />
              All dedicated servers include DDoS protection, 24/7 support, and 99.9% uptime guarantee.
            </p>
          </div>




          {/* ⬇️⬇️⬇️ NEW DEDICATED SERVER MARKETING SECTION ⬇️⬇️⬇️ */}
<section className="dedicated-solutions-section">
  <div className="dedicated-solutions-inner">

    <h2 className="dedicated-title">
      Take Full Control of Your Hosting with Our{" "}
      <span className="dedicated-gradient">Dedicated Server Solutions</span>
    </h2>

    <p className="dedicated-intro">
      Is your business demanding robust security, maximum performance, and
      reliability? Then you need to have a Dedicated server, which is the
      ultimate solution. At Hyperscale Relabel Solutions, we provide
      enterprise-grade dedicated servers specifically designed to handle
      high-traffic websites, complex applications, and mission-critical
      workloads without compromise.
    </p>

    <p>
      For the past few years, we have been offering customized dedicated servers
      tailored to your business needs. So, if you are looking for such
      solutions, look no further than us.
    </p>

    {/* ---- Why Choose ---- */}
    <h3 className="dedicated-h3">Why Choose a Dedicated Server?</h3>

    <div className="dedicated-benefits">
      <div className="dedicated-benefit-card">
        <h4>Total Control &amp; Customization</h4>
        <p>
          Unlike shared hosting or VPS, a dedicated server gives you complete
          control over your hosting environment. There’s no resource sharing,
          slowdowns, or security risks caused by other users.
        </p>
      </div>
      <div className="dedicated-benefit-card">
        <h4>High-Performance Hardware</h4>
        <p>
          Equipped with the latest processors, ultra-fast SSD storage, and
          high-speed RAM, our dedicated servers guarantee lightning-fast
          performance.
        </p>
      </div>
      <div className="dedicated-benefit-card">
        <h4>Robust Security</h4>
        <p>
          Benefit from advanced DDoS protection, firewalls, and 24/7 security
          monitoring to safeguard your data and infrastructure.
        </p>
      </div>
      <div className="dedicated-benefit-card">
        <h4>Guaranteed Uptime</h4>
        <p>
          With a 99.99% uptime guarantee, your business stays online around the
          clock, ensuring seamless operations.
        </p>
      </div>
      <div className="dedicated-benefit-card">
        <h4>Scalability on Demand</h4>
        <p>
          Easily upgrade your server’s resources as your business grows to
          handle increasing traffic and workload demands.
        </p>
      </div>
      <div className="dedicated-benefit-card">
        <h4>24/7 Technical Support</h4>
        <p>
          Our dedicated team of experts is always available to assist you with
          any technical issues, ensuring smooth and uninterrupted performance.
        </p>
      </div>
    </div>

    {/* ---- Who Needs ---- */}
    <h3 className="dedicated-h3">Who Needs a Dedicated Server?</h3>

    <div className="dedicated-who">
      <div className="dedicated-who-card">
        <h4>E-Commerce Websites</h4>
        <p>
          If you are running an e-commerce website, a dedicated server ensures
          smooth shopping experiences with high-speed performance and secure
          transactions. Whatever your business is, your customers will always
          expect fast-loading product pages, seamless checkout processes, and
          robust security to protect their sensitive data. A dedicated server
          offers you the power required to handle high traffic volumes, large
          databases, and secure payment gateways without any sort of technical
          glitches.
        </p>
      </div>
      <div className="dedicated-who-card">
        <h4>Enterprise Applications</h4>
        <p>
          Businesses that rely on complex enterprise applications and databases
          need a more dedicated server solution. The main reason is to ensure
          full control, scalability, and reliability. So, whether you’re
          managing ERP systems, CRM software, or even large-scale internal
          operations, a dedicated server allows you uninterrupted access.
        </p>
      </div>
      <div className="dedicated-who-card">
        <h4>Streaming &amp; Media Platforms</h4>
        <p>
          Even for streaming, it allows you to deliver high-quality content with
          zero buffering and high bandwidth. Those who are dealing with a
          video-on-demand platform, live streaming service, or music streaming
          app, must have high bandwidth, low latency, and uninterrupted
          performance to enhance the viewer experience.
        </p>
      </div>
      <div className="dedicated-who-card">
        <h4>Gaming Servers</h4>
        <p>
          In the gaming industry, you cannot compromise with speed and
          reliability. Therefore, having a dedicated server provides powerful
          resources to support seamless multiplayer gaming, ultra-low latency,
          and high-performance specifications. By this, you can provide a
          seamless gaming experience and have a competitive edge. Moreover,
          dedicated servers allow for complete customization and security, which
          ensures that your users will enjoy a high-performance gaming
          environment.
        </p>
      </div>
    </div>

    {/* ---- Why Hyperscale ---- */}
    <h3 className="dedicated-h3">Why Hyperscale Relabel Solutions?</h3>

    <div className="dedicated-benefits">
      <div className="dedicated-benefit-card">
        <h4>Global Data Centers</h4>
        <p>
          You will get strategically located servers for the best speed and
          redundancy. Our global presence enables seamless performance no matter
          where your audience is located.
        </p>
      </div>
      <div className="dedicated-benefit-card">
        <h4>Cutting-Edge Technology</h4>
        <p>
          We provide the latest-gen hardware for superior performance and
          reliability. At Hyperscale Relabel Solutions, you can get advanced
          networking infrastructure that can provide you superior performance
          and reliability. Our team is committed to innovation and never fails
          to provide robust server solutions.
        </p>
      </div>
      <div className="dedicated-benefit-card">
        <h4>Enterprise-Grade Security</h4>
        <p>
          Our team ensures multi-layered protection for enhanced security and
          compliance. We also help you in real-time monitoring to safeguard your
          business data. Our security protocols also ensure compliance with
          industry standards. Therefore, you don’t need to worry about handling
          sensitive information.
        </p>
      </div>
      <div className="dedicated-benefit-card">
        <h4>100% Ownership &amp; Control</h4>
        <p>
          Yes! With our dedicated servers, you have full control over your
          hosting environment. That means you don’t have to worry about resource
          contention. Your server, your rules, which means you can enjoy
          dedicated resources, complete customization, and unmatched performance
          tailored to your specific needs.
        </p>
      </div>
    </div>

    {/* ---- Comparison table ---- */}
    <h3 className="dedicated-h3">
      Compare Self and Fully Managed Dedicated Servers Hosting
    </h3>
    <p className="dedicated-compare-sub">
      Power up your website with our reliable Dedicated Server Hosting
    </p>

    <div className="dedicated-table-wrapper">
      <table className="dedicated-table">
        <thead>
          <tr>
            <th>Server &amp; Application Setup</th>
            <th>Self Managed</th>
            <th>Fully Managed</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["Basic server setup with pre-installed control panel", "Yes", "Yes"],
            ["Configured core services", "Yes", "Yes"],
            ["Configured local & offshore backup", "No", "Yes"],
            ["Third-party application installations", "No", "Yes"],
            ["Assistance to configure FTP and email clients in their local system", "No", "Yes"],
            ["Assistance to transfer contents between cPanels", "No", "Yes"],
            ["Improve server security by disabling direct root login, change default SSH port etc", "No", "Yes"],
            ["Basic firewall tweaking and on-demand configuration like blocking IP addresses, closing unused ports etc to tighten server security", "No", "Yes"],
            ["Installation of security patches and updates provided by the control panel provider", "Yes", "Yes"],
            ["Perform weekly/monthly security audit to find malware on the server", "No", "Yes"],
            ["On demand email spam review and IP delist process", "No", "Yes"],
            ["Tweak core services like Apache, MySQL, PHP for improved performance", "No", "Yes"],
            ["Regular disk space audit to prevent full disk utilization", "No", "Yes"],
            ["Monitors the core services like HTTP(S), MySQL, FTP, POP, IMAP, SSH, DNS", "No", "Yes"],
            ["Monitors server load & disk space utilization", "No", "Yes"],
            ["Extended Support assistance, on-demand phone assistance by T2/T3 Support Engineer", "No", "Yes"],
            ["Assistance for hardware & network issues", "Yes", "Yes"],
            ["Website & database restoration from the backup", "No", "Yes"],
            ["Assistance for troubleshooting coding related issues", "No", "No"],
          ].map(([label, self, managed], i) => (
            <tr key={i}>
              <td>{label}</td>
              <td className={self === "Yes" ? "dedicated-yes" : "dedicated-no"}>{self}</td>
              <td className={managed === "Yes" ? "dedicated-yes" : "dedicated-no"}>{managed}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* ---- FAQ ---- */}
    <h3 className="dedicated-h3">Frequently Asked Questions</h3>

    <div className="dedicated-faq">
      {[
        {
          q: "What is a Dedicated Server?",
          a: "A dedicated server is a type of remote server that is dedicated to an individual, organization, or application. A customer leases the whole server along with all its resources, unlike Shared Hosting where a customer shares a server with multiple customers.",
        },
        {
          q: "How does Dedicated Server Hosting work?",
          a: "Dedicated Server Hosting allows you to have a whole server dedicated to you. The server is not shared with anyone else, and you have complete control over its resources and configuration.",
        },
        {
          q: "What all services & products are covered under Managed VPS Servers?",
          a: "Managed VPS Servers typically offer services like server management, security updates, backups, monitoring, and full support for application configurations.",
        },
        {
          q: "Do I need a Dedicated Server?",
          a: "If you have high traffic, resource-heavy applications, or need complete control over your server, a dedicated server might be ideal for you.",
        },
        {
          q: "What is Fully Managed Dedicated Server Hosting?",
          a: "Fully Managed Dedicated Server Hosting means that the hosting provider takes care of all aspects of server management, including installation, maintenance, security updates, backups, and technical support. You don't need to worry about the day-to-day operations of your server.",
        },
        {
          q: 'What does "fully managed" mean?',
          a: '"Fully managed" refers to a hosting service where the hosting provider takes full responsibility for the technical aspects of server management, including security, performance optimization, backups, and troubleshooting. You receive comprehensive support without having to manage these tasks yourself.',
        },
        {
          q: "What is the difference between Self-Managed Dedicated Server Hosting and Fully Managed Dedicated Server Hosting?",
          a: "The main difference is the level of support and responsibility. With Self-Managed Dedicated Server Hosting, you handle most of the server management tasks yourself (such as updates, security patches, backups, etc.). On the other hand, Fully Managed Dedicated Server Hosting means the hosting provider takes care of all these tasks, allowing you to focus on your business.",
        },
      ].map((item, i) => (
        <details key={i} className="dedicated-faq-item">
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>

    {/* ---- CTA ---- */}
    <div className="dedicated-cta">
      <h3 className="dedicated-cta-title">
        Get Started with a Dedicated Server Today!
      </h3>
      <p>
        It’s time to power your business with our Dedicated Server hosting. So,
        whether you need enhanced security, full control, or unbeatable
        performance, we have the right solution for you.
      </p>
      <p>
        What are you waiting for? Contact us today and take your hosting
        experience to the next level!
      </p>
    </div>

  </div>
</section>
{/* ⬆️⬆️⬆️ END NEW DEDICATED SERVER MARKETING SECTION ⬆️⬆️⬆️ */}
        </div>
      </div>
    </>
  );
};

export default DedicatedServerPage;