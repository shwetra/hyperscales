"use client";

import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import ServiceBanner from "../../Components/ServiceBanner.jsx";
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
  FaChevronDown
} from "react-icons/fa";
import "./WebHostingPage.css";
import LoadingPage from "../../Components/LoadingPage.jsx";

const WebHostingPage = () => {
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

          const hostingProducts = productList.filter((p) => {
            return p.gid === 2;
          });

          setProducts(hostingProducts);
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
    const name = product.name.toLowerCase();
    const testPatterns = ["test", "xyz", "virt", "demo", "sample"];
    if (testPatterns.some(p => name.includes(p))) return false;
    if (product.paytype === "free") return false;

    const inr = product.pricing?.INR;
    if (!inr) return false;
    const hasValidPrice = 
      (inr.monthly && inr.monthly !== "-1.00") ||
      (inr.annually && inr.annually !== "-1.00") ||
      (inr.quarterly && inr.quarterly !== "-1.00") ||
      (inr.semiannually && inr.semiannually !== "-1.00") ||
      (inr.biennially && inr.biennially !== "-1.00") ||
      (inr.triennially && inr.triennially !== "-1.00");

    if (!hasValidPrice) return false;

    return true;
  };

  const getPrice = (product) => {
    const inr = product.pricing?.INR;
    if (!inr) return "Contact";

    if (product.paytype === "free") return "FREE!";

    const allNegative = inr.monthly === "-1.00" && inr.annually === "-1.00";
    if (allNegative) return "Custom Pricing";

    const prices = [];
    
    if (inr.monthly && inr.monthly !== "-1.00") {
      prices.push(`₹${inr.monthly}/mo`);
    }
    if (inr.quarterly && inr.quarterly !== "-1.00") {
      prices.push(`₹${inr.quarterly}/qtr`);
    }
    if (inr.semiannually && inr.semiannually !== "-1.00") {
      prices.push(`₹${inr.semiannually}/6mo`);
    }
    if (inr.annually && inr.annually !== "-1.00") {
      prices.push(`₹${inr.annually}/yr`);
    }
    if (inr.biennially && inr.biennially !== "-1.00") {
      prices.push(`₹${inr.biennially}/2yr`);
    }
    if (inr.triennially && inr.triennially !== "-1.00") {
      prices.push(`₹${inr.triennially}/3yr`);
    }

    if (prices.length === 0) return "Contact";
    
    return prices.join(" | ");
  };

  const parseDescription = (description) => {
    if (!description) return { features: [], sections: {} };

    const lines = description
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]*>/g, "")
      .replace(/\*\*/g, "")
      .split("\n")
      .map(line => line.trim())
      .filter(line => line && line.length > 0);

    const features = [];
    const sections = {};
    let currentSection = "Features";

    lines.forEach((line) => {
      if (line.match(/^[A-Z][a-z]+\s+[A-Z][a-z]+:$/) ||
          line.match(/^[A-Z][a-z]+:$/) ||
          line.match(/^[A-Z\s]+$/) ||
          line.includes("Tools Included") ||
          line.includes("Features") ||
          line.includes("Details") ||
          line.includes("Support") ||
          line.includes("Security") ||
          line.includes("Protection") ||
          line.includes("Access")) {
        currentSection = line.replace(/[:]$/, "").trim();
        if (!sections[currentSection]) {
          sections[currentSection] = [];
        }
      } else if (line.startsWith("•") || line.startsWith("-") || line.match(/^\d/)) {
        const cleanLine = line.replace(/^[•\-]\s*/, "").trim();
        if (cleanLine) {
          features.push(cleanLine);
          if (!sections[currentSection]) {
            sections[currentSection] = [];
          }
          sections[currentSection].push(cleanLine);
        }
      } else if (line.match(/^[A-Za-z]/) && !line.includes("You may use HTML") && !line.includes("New line")) {
        const cleanLine = line.replace(/^[•\-]\s*/, "").trim();
        if (cleanLine && !cleanLine.includes("Bold") && !cleanLine.includes("Italics")) {
          features.push(cleanLine);
          if (!sections[currentSection]) {
            sections[currentSection] = [];
          }
          sections[currentSection].push(cleanLine);
        }
      }
    });

    return { features, sections };
  };

  const getTier = (name) => {
    const lower = name.toLowerCase();
    if (lower.includes("basic")) return { label: "Starter", icon: <FaRocket size={14} />, color: "success", class: "wh-tier-success" };
    if (lower.includes("standard")) return { label: "Standard", icon: <FaServer size={14} />, color: "primary", class: "wh-tier-primary" };
    if (lower.includes("business")) return { label: "Business", icon: <FaUsers size={14} />, color: "warning", class: "wh-tier-warning" };
    if (lower.includes("professional")) return { label: "Professional", icon: <FaStar size={14} />, color: "info", class: "wh-tier-info" };
    if (lower.includes("premium")) return { label: "Premium", icon: <FaCrown size={14} />, color: "danger", class: "wh-tier-danger" };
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
      page: 'webhosting'
    }));
    
    window.dispatchEvent(new Event('cartUpdated'));
    router.push('/cart');
  };

  const activeProducts = products.filter(p => isActive(p));
  
  const sortedProducts = [...activeProducts].sort((a, b) => {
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

      <div className="wh-page">
        <div className="container py-5">
          {/* Header */}
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary px-4 py-2 rounded-pill mb-3">
              <FaCloud className="me-2" /> Web Hosting
            </span>
            <h1 className="display-4 fw-bold">
              Choose Your <span className="text-primary">Perfect Plan</span>
            </h1>
            <p className="text-muted lead">
              Scalable hosting solutions for every stage of your journey
            </p>
            <div className="d-flex justify-content-center gap-3 mt-3 flex-wrap">
              <span className="badge bg-light text-dark px-3 py-2">
                {productCount} Active Plans
              </span>
              <span className="badge bg-light text-dark px-3 py-2">
                <FaRocket className="me-1" /> Instant Setup
              </span>
              <span className="badge bg-light text-dark px-3 py-2">
                🔒 Free SSL
              </span>
            </div>
          </div>

          {/* Plans Grid */}
          <div className={`row g-4 ${getGridClasses(productCount)}`}>
            {sortedProducts.map((product) => {
              const { features, sections } = parseDescription(product.description);
              const price = getPrice(product);
              const tierInfo = getTier(product.name);
              const isFree = product.paytype === "free";
              const isExpanded = allExpanded;

              const sectionKeys = Object.keys(sections);
              const displayFeatures = isExpanded ? features : features.slice(0, 3);
              const hasMoreFeatures = features.length > 3;

              const productNameLower = product.name.toLowerCase();
              const isPopular = productNameLower.includes("standard") && !isFree;
              const isProfessional = productNameLower.includes("professional") && !isFree;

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
                  {/* ✅ UNIQUE CLASS NAMES - wh-card */}
                  <div 
                    className={`wh-card card h-100 border-0 shadow-sm w-100 ${isFree ? 'wh-card-free' : ''} ${isPopular ? 'wh-card-popular' : ''} ${isProfessional ? 'wh-card-professional' : ''}`}
                    onClick={() => handleCardClick(product)}
                    style={{ position: 'relative', cursor: 'pointer' }}
                  >
                    {/* ✅ UNIQUE BADGE CLASSES - wh-badge */}
                    {isPopular && (
                      <div className="wh-badge wh-badge-popular">
                        <span className="wh-badge-label">
                          <FaFire className="me-1" /> MOST POPULAR
                        </span>
                      </div>
                    )}

                    {isFree && (
                      <div className="wh-badge wh-badge-free">
                        <span className="wh-badge-label">
                          <FaGift className="me-1" /> FREE
                        </span>
                      </div>
                    )}

                    <div className="card-body p-4 d-flex flex-column">
                      {/* Header */}
                      <div className="mb-2">
                        <h5 className="card-title fw-bold mb-2">{product.name}</h5>
                        {tierInfo.label && tierInfo.icon && (
                          <span className={` ${tierInfo.class} px-3 py-1 rounded-pill`}>
                            {tierInfo.icon} {tierInfo.label}
                          </span>
                        )}
                      </div>

                      {/* Price */}
                      <div className="mb-3">
                        <div className="fs-3 fw-bold text-primary">{price}</div>
                        {!isFree && price !== "Custom Pricing" && price !== "Contact" && price !== "FREE!" && (
                          <small className="text-muted d-block">Multiple billing options available</small>
                        )}
                        {isFree && (
                          <small className="text-muted d-block">No credit card required</small>
                        )}
                      </div>

                      {/* Features - UNIQUE CLASS wh-features-list */}
                      <ul className="wh-features-list list-unstyled flex-grow-1 mb-3">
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

                      {/* View All Button - UNIQUE CLASS wh-view-btn */}
                      {hasMoreFeatures && (
                        <button
                          className="wh-view-btn btn btn-link text-primary text-decoration-none p-0 mb-3 text-start"
                          onClick={toggleAllCards}
                        >
                          {allExpanded ? (
                            <><FaEyeSlash className="me-1" /> Show Less on All</>
                          ) : (
                            <><FaEye className="me-1" /> View All Features</>
                          )}
                        </button>
                      )}

                      {/* Expanded Features - UNIQUE CLASS wh-expanded */}
                      {isExpanded && sectionKeys.length > 0 && (
                        <div className="wh-expanded mb-3" onClick={(e) => e.stopPropagation()}>
                          {sectionKeys.map((sectionName) => {
                            const sectionItems = sections[sectionName] || [];
                            if (sectionItems.length === 0) return null;
                            return (
                              <div key={sectionName} className="mb-2">
                                <h6 className="fw-bold text-primary small mb-1">{sectionName}</h6>
                                <ul className="wh-features-list list-unstyled ms-2">
                                  {sectionItems.map((item, idx) => (
                                    <li key={idx} className="d-flex align-items-start gap-2 mb-1">
                                      <FaCheck className="text-success mt-1" size={10} style={{ minWidth: '10px' }} />
                                      <span className="small">{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            );
                          })}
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
              <p className="text-muted">No active hosting plans available.</p>
            </div>
          )}

          {/* Comparison Note */}
          <div className="text-center mt-5 p-4 bg-light rounded-3">
            <p className="mb-0 text-muted">
              <FaChevronDown className="me-1" /> Click <strong>"View All Features"</strong> to expand ALL plans and compare side by side.
              <br />
              <FaArrowRight className="me-1" /> Click any card to add to cart and proceed to checkout.
              <br />
              All plans include 24/7 support, 99.9% uptime, and free SSL certificates.
            </p>
          </div>



            <section className="future-proof-section">
            <div className="future-proof-inner">
              <h2 className="future-proof-title">
                Future-Proof Your Digital Presence with Our{" "}
                <span className="future-proof-gradient">Web Hosting Solutions</span>
              </h2>

              <p className="future-proof-intro">
                In today’s fast-paced digital era, every business is searching for a
                reliable, scalable, and secure hosting environment to thrive and have
                a competitive edge. Keeping note of this, the{" "}
                <strong>Hyperscale Relabel Hosting</strong> team brings you advanced
                Web Hosting solutions and VPS Server options at the best affordable
                prices. We ensure seamless business continuity and high performance.
              </p>

              <p>
                So, whether you need Web Hosting, a dedicated server, a Public Cloud,
                or Cyber Security solutions, we’ve got you covered with cutting-edge
                advanced solutions and round-the-clock support. All you have to do is
                discuss your needs and we will provide you with a dedicated
                infrastructure.
              </p>

              <h3 className="future-proof-h3">
                Tailored Web Hosting Solutions for Every Business Need
              </h3>
              <p>
                Whether your business needs Web Hosting, a Dedicated Server, a Public
                Cloud, or Cyber Security solutions, we have covered it all for you.
                The Hyper-Scale Relabel team is a call away from you to provide you
                with cutting-edge solutions. Our team specializes in designing
                hosting environments according to the specific needs of the business.
              </p>
              <p>
                You can have words with our team and discuss your business goals, we
                will offer customized hosting solutions that align with your growth
                strategy. With us, you don’t have to worry about getting a dedicated
                infrastructure that ensures seamless operations.
              </p>

              <h3 className="future-proof-h3">
                Why Choose Our Web Hosting Solutions?
              </h3>
              <p>
                With the ever-increasing & continuous demand for high availability,
                Web Hosting has become one of the preferred business choices. It has
                gained popularity due to its flexibility and reliability. At
                Hyperscale Relabel Hosting, we are always ready to offer scalable
                cloud solutions powered by AI-driven optimization. Moreover, we also
                ensure faster load times and minimal downtime.
              </p>
              <p>
                If you are going to invest in our Web Hosting solutions, you might be
                wondering why us. Well, our Cloud & Infrastructure services provide:
              </p>

              <div className="future-proof-grid">
                <div className="future-proof-item">Scalability – Upgrade or downgrade resources based on your specific business needs.</div>
                <div className="future-proof-item">Security – Advanced Cyber Security measures to keep your data safe & secure.</div>
                <div className="future-proof-item">Cost-Effectiveness – Pay only for the resources you use, so offering cost-effective solutions.</div>
                <div className="future-proof-item">24/7 Monitoring – Expert support to handle any issue or glitches instantly.</div>
              </div>

              <h3 className="future-proof-h3">
                VPS Hosting: Power & Performance Without the Price Tag
              </h3>
              <p>
                For businesses that are continuously searching for dedicated
                resources without the high cost of a dedicated server, VPS hosting is
                the ideal solution. You can gain full control over your hosting
                environment with:
              </p>
              <ul className="future-proof-list">
                <li><strong>Full Root Access</strong> – Options to customize your server environment.</li>
                <li><strong>High-Speed Performance</strong> – Optimized for speed, uptime, and reliability.</li>
                <li><strong>Enhanced Security</strong> – Isolated resources for better protection & enhanced security.</li>
                <li><strong>India-Based Data Centers</strong> – Reduced latency for faster response times.</li>
              </ul>

              <h3 className="future-proof-h3">
                Managed Cloud Services: Let Us Handle the Heavy Lifting
              </h3>
              <p>
                We understand that managing cloud infrastructure can be challenging.
                Our Managed Cloud Services ensure your Web Hosting is always
                optimized, secure, and running smoothly. The main motive to provide
                such solutions is that you can focus on growing your business and the
                rest of our team will handle your Web Hosting.
              </p>
              <div className="future-proof-grid">
                <div className="future-proof-item">Proactive Monitoring – AI-powered alerts & issue resolution.</div>
                <div className="future-proof-item">Performance Optimization – Continuous tuning for enhanced efficiency.</div>
                <div className="future-proof-item">24/7 Expert Support – Technical guidance at any time.</div>
              </div>

              <h3 className="future-proof-h3">
                Hybrid Cloud Solutions: The Best of Both Hosting
              </h3>
              <p>
                If you are looking for a flexible and customized hosting environment?
                Our Hybrid Cloud Solutions integrate both private and public cloud
                infrastructure. We are providing such solutions to provide
                scalability, security, and cost savings.
              </p>
              <ul className="future-proof-list">
                <li><strong>Seamless Integration</strong> – Combine on-premise and cloud environments.</li>
                <li><strong>Data Compliance & Security</strong> – Control sensitive workloads.</li>
                <li><strong>Optimized Costs</strong> – Balance between performance and budget.</li>
              </ul>

              <h3 className="future-proof-h3">
                Hana Hosting: Powering Next-Gen Cloud Solutions
              </h3>
              <p>
                For businesses that are looking for cutting-edge performance,
                security, and scalability, we also offer Hana Hosting solutions. It
                delivers the advanced cloud infrastructure specially designed to
                handle high-traffic workloads effortlessly.
              </p>
              <p>
                Moreover, Hana Hosting ensures that your digital assets remain fast,
                secure, and always accessible. So, your investment in Hana hosting
                will also be worth it.
              </p>

              <h3 className="future-proof-h3">
                Why Hyperscale Relabel Hosting Stands Out in the Hosting Industry?
              </h3>
              <div className="future-proof-grid">
                <div className="future-proof-item">State-of-the-Art Data Center in India – Our team ensures you faster speeds and lower latency.</div>
                <div className="future-proof-item">AI-Powered Optimization – Hyperscale Relabel Hosting guarantees you enhanced performance and security.</div>
                <div className="future-proof-item">Comprehensive Cloud & Infrastructure Solutions – You will get customized hosting solutions tailored to all business sizes.</div>
                <div className="future-proof-item">Unmatched Customer Support – Our technical team is always available to assist you.</div>
              </div>

              <div className="future-proof-cta">
                <h3 className="future-proof-cta-title">
                  Get Started with Hyperscale Relabel Hosting Today!
                </h3>
                <p>
                  Are you still looking for the best Web Hosting, VPS Server, or
                  Backup & Disaster Solutions? We are proud to share that thousands
                  of businesses trust Hyperscale Relabel Hosting for reliable,
                  secure, and high-performance hosting services.
                </p>
                <p>
                  So, whether you need a Dedicated Server, Public Cloud, or enhanced
                  Cyber Security, we have the perfect solution for you. Simply,
                  contact us today to discuss your hosting needs and get the best
                  plan for your business!
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default WebHostingPage;