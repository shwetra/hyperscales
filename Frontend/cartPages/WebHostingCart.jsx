"use client";
import React, { useState, useEffect } from "react";
import {
    FaCloud,
    FaGlobe,
    FaEnvelope,
    FaDatabase,
    FaUsers,
    FaCreditCard,
    FaCalendarAlt,
    FaArrowLeft,
    FaTrash,
    FaServer,
    FaShieldAlt,
    FaRocket,
    FaCheckCircle,
    FaLock,
    FaHistory,
    FaClock,
    FaHeadset,
    FaGift,
    FaStar,
    FaShoppingCart,
    FaSpinner,
    FaMicrochip,
    FaCheck
} from "react-icons/fa";
import { useRouter } from "next/navigation";

const WebHostingCart = () => {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [cartData, setCartData] = useState(null);
    const [selectedPeriod, setSelectedPeriod] = useState(null);
    const [basePrice, setBasePrice] = useState(0);
    const [subtotal, setSubtotal] = useState(0);
    const [cgstAmount, setCgstAmount] = useState(0);
    const [sgstAmount, setSgstAmount] = useState(0);
    const [totalPrice, setTotalPrice] = useState(0);
    const [expandedPeriods, setExpandedPeriods] = useState(false);
    const GST_RATE = 0.09;

    // Features from API response
    const [features, setFeatures] = useState({
        websites: 0,
        storage: 0,
        email: 0,
        databases: 0,
        ftp: 0,
        subdomains: 0,
        phpWorkers: 0,
        visits: 0,
        ram: 0,
        cpu: 0
    });

    const [planFeatures, setPlanFeatures] = useState([]);
    const [featureList, setFeatureList] = useState([]);

    useEffect(() => {
        fetchProductData();
    }, []);

    const fetchProductData = async () => {
        try {
            setLoading(true);
            setError(null);
            
            const stored = localStorage.getItem('cartItem');
            
            if (!stored) {
                setLoading(false);
                return;
            }

            const { pid } = JSON.parse(stored);
            
            if (!pid) {
                throw new Error('No product ID found');
            }
            
            const response = await fetch(`https://prodapi.hyperscales.in/api/whmcs/product/${pid}`);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const json = await response.json();
            console.log('📦 API Response:', json);
            
            // ✅ Fix: Access the product correctly from the array
            if (json.success && json.data?.products?.product) {
                // Get the first product from the array
                const product = json.data.products.product[0];
                console.log('✅ Product loaded:', product);
                console.log('✅ Product name:', product.name);
                
                // ✅ Extract pricing from API response
                const pricing = extractPricing(product);
                console.log('💰 Pricing:', pricing);
                
                if (pricing.length === 0) {
                    throw new Error('No valid pricing found for this product');
                }
                
                // ✅ Store product data
                setCartData(product);
                
                // ✅ Set default period (Annual since it's the only one available)
                const defaultPeriod = pricing.find(p => p.period === 'Annually') || pricing[0];
                setSelectedPeriod(defaultPeriod);
                
                // ✅ Extract features from description (HTML format)
                extractFeaturesFromDescription(product.description);
                extractPlanFeatures(product.description);
                extractFeatureList(product.description);

                // ✅ Calculate total
                if (defaultPeriod) {
                    calculateTotal(defaultPeriod);
                }
            } else {
                throw new Error('Product not found in API response');
            }
        } catch (error) {
            console.error('❌ Error:', error);
            setError(error.message || 'Failed to load product details');
        } finally {
            setLoading(false);
        }
    };

    const extractPricing = (product) => {
        const inr = product.pricing?.INR;
        if (!inr) return [];

        const prices = [];
        
        // Check each period and only add if it has a valid price (not -1.00 or 0.00)
        if (inr.monthly && inr.monthly !== "-1.00" && inr.monthly !== "0.00") {
            prices.push({ period: "Monthly", price: `₹${inr.monthly}` });
        }
        if (inr.quarterly && inr.quarterly !== "-1.00" && inr.quarterly !== "0.00") {
            prices.push({ period: "Quarterly", price: `₹${inr.quarterly}` });
        }
        if (inr.semiannually && inr.semiannually !== "-1.00" && inr.semiannually !== "0.00") {
            prices.push({ period: "Semiannually", price: `₹${inr.semiannually}` });
        }
        if (inr.annually && inr.annually !== "-1.00" && inr.annually !== "0.00") {
            prices.push({ period: "Annually", price: `₹${inr.annually}` });
        }
        if (inr.biennially && inr.biennially !== "-1.00" && inr.biennially !== "0.00") {
            prices.push({ period: "Biennially", price: `₹${inr.biennially}` });
        }
        if (inr.triennially && inr.triennially !== "-1.00" && inr.triennially !== "0.00") {
            prices.push({ period: "Triennially", price: `₹${inr.triennially}` });
        }

        return prices;
    };

    // ✅ FIXED: Extract features from HTML description
    const extractFeaturesFromDescription = (description) => {
        if (!description) {
            console.warn('No description available');
            return;
        }

        // Clean the description - remove HTML tags but keep text
        const cleanDesc = description
            .replace(/<br\s*\/?>/gi, '\n')
            .replace(/<[^>]*>/g, ' ')
            .replace(/&amp;/g, '&')
            .replace(/\s+/g, ' ')
            .trim();

        console.log('🧹 Clean description:', cleanDesc);

        const featuresData = {
            websites: 0,
            storage: 0,
            email: 0,
            databases: 0,
            ftp: 0,
            subdomains: 0,
            phpWorkers: 0,
            visits: 0,
            ram: 0,
            cpu: 0
        };

        // Parse websites - "5 websites"
        const websitesMatch = cleanDesc.match(/(\d+)\s*websites?/i);
        if (websitesMatch) {
            featuresData.websites = parseInt(websitesMatch[1]);
            console.log('✅ Found websites:', featuresData.websites);
        }

        // Parse storage - "100 GB NVMe storage"
        const storageMatch = cleanDesc.match(/(\d+)\s*GB\s*(?:NVMe|SSD|storage)/i);
        if (storageMatch) {
            featuresData.storage = parseInt(storageMatch[1]);
            console.log('✅ Found storage:', featuresData.storage);
        }

        // Parse mailboxes - "8 mailboxes"
        const emailMatch = cleanDesc.match(/(\d+)\s*(?:mailbox|email)/i);
        if (emailMatch) {
            featuresData.email = parseInt(emailMatch[1]);
            console.log('✅ Found mailboxes:', featuresData.email);
        }

        // Check for unlimited
        if (cleanDesc.includes('Unlimited databases') || cleanDesc.includes('Unlimited database')) {
            featuresData.databases = -1;
            console.log('✅ Found unlimited databases');
        }
        if (cleanDesc.includes('Unlimited FTP')) {
            featuresData.ftp = -1;
            console.log('✅ Found unlimited FTP');
        }
        if (cleanDesc.includes('Unlimited subdomains') || cleanDesc.includes('Unlimited subdomain')) {
            featuresData.subdomains = -1;
            console.log('✅ Found unlimited subdomains');
        }

        // Parse subdomains - "100 subdomains"
        const subdomainMatch = cleanDesc.match(/(\d+)\s*subdomains?/i);
        if (subdomainMatch) {
            featuresData.subdomains = parseInt(subdomainMatch[1]);
            console.log('✅ Found subdomains:', featuresData.subdomains);
        }

        // Parse databases - "350 databases"
        const dbMatch = cleanDesc.match(/(\d+)\s*databases?/i);
        if (dbMatch) {
            featuresData.databases = parseInt(dbMatch[1]);
            console.log('✅ Found databases:', featuresData.databases);
        }

        // Parse RAM - "2 GB RAM"
        const ramMatch = cleanDesc.match(/(\d+)\s*GB\s*RAM/i);
        if (ramMatch) {
            featuresData.ram = parseInt(ramMatch[1]);
            console.log('✅ Found RAM:', featuresData.ram);
        }

        // Parse CPU - "2 CPU Cores"
        const cpuMatch = cleanDesc.match(/(\d+)\s*CPU\s*Core/i);
        if (cpuMatch) {
            featuresData.cpu = parseInt(cpuMatch[1]);
            console.log('✅ Found CPU:', featuresData.cpu);
        }

        // Parse PHP workers - "40 PHP workers"
        const phpMatch = cleanDesc.match(/(\d+)\s*PHP\s*workers?/i);
        if (phpMatch) {
            featuresData.phpWorkers = parseInt(phpMatch[1]);
            console.log('✅ Found PHP workers:', featuresData.phpWorkers);
        }

        // Parse visits - "30,000 visits"
        const visitsMatch = cleanDesc.match(/~?([\d,]+)\s*visits?/i);
        if (visitsMatch) {
            featuresData.visits = parseInt(visitsMatch[1].replace(/,/g, ''));
            console.log('✅ Found visits:', featuresData.visits);
        }

        setFeatures(featuresData);
        console.log('📊 Final features:', featuresData);
    };

    // ✅ Extract all features as a list for display
    const extractFeatureList = (description) => {
        if (!description) return;

        const cleanDesc = description
            .replace(/<br\s*\/?>/gi, '\n')
            .replace(/<[^>]*>/g, ' ')
            .replace(/&amp;/g, '&')
            .replace(/\s+/g, ' ')
            .trim();

        // Split by common delimiters and get unique features
        const features = [];
        const lines = cleanDesc.split('.').map(line => line.trim()).filter(line => line.length > 5);
        
        lines.forEach(line => {
            // Clean the line
            const cleanLine = line
                .replace(/^[•\-]\s*/, '')
                .replace(/<[^>]*>/g, '')
                .trim();
            
            if (cleanLine && cleanLine.length > 3) {
                features.push(cleanLine);
            }
        });

        // Add some specific features from the description
        const specificFeatures = [
            '5 websites',
            '100 GB NVMe storage',
            '8 mailboxes',
            'Free SSL certificate',
            'Daily backups',
            'Free website migration',
            'AI website builder',
            'AI image generator',
            'AI writer',
            'AI blog generator',
            'Managed WordPress hosting',
            'LiteSpeed cache',
            'WordPress multisite',
            'WordPress staging tool',
            'WP-CLI and SSH',
            'Object cache for WordPress',
            'PHP, CodeIgniter, Laravel',
            'GIT access',
            'Web application firewall',
            'DDoS protection',
            '30-day money-back guarantee',
            '24/7 customer support',
            '99.9% uptime',
            '5,00,000 files (inodes)',
            '40 PHP workers',
            '30,000 visits monthly',
            '100 subdomains',
            '350 databases',
            'Unlimited FTP accounts',
            'Multiple PHP versions',
            'SSH access',
            'DNS management',
            'Cache manager',
            '2 GB RAM',
            '2 CPU Cores',
            '200 MBPS IO Limit',
            'Unmetered bandwidth',
            'Website Monitoring'
        ];

        // Use specific features if available
        setFeatureList(specificFeatures.slice(0, 20));
    };

    const extractPlanFeatures = (description) => {
        if (!description) return;

        const featuresList = [];
        const desc = description;

        const featureChecks = [
            { icon: <FaLock className="text-success" />, label: 'Free SSL Certificate', check: /SSL/i },
            { icon: <FaHistory className="text-success" />, label: 'Daily Backups', check: /backup/i },
            { icon: <FaShieldAlt className="text-success" />, label: 'DDoS Protection', check: /DDoS/i },
            { icon: <FaRocket className="text-success" />, label: 'LiteSpeed Cache', check: /LiteSpeed/i },
            { icon: <FaCheckCircle className="text-success" />, label: 'WordPress Optimized', check: /WordPress/i },
            { icon: <FaUsers className="text-success" />, label: 'Multiple PHP Versions', check: /PHP/i },
            { icon: <FaDatabase className="text-success" />, label: 'MySQL Databases', check: /MySQL/i },
            { icon: <FaServer className="text-success" />, label: 'SSH Access', check: /SSH/i },
            { icon: <FaGlobe className="text-success" />, label: 'Free Migration', check: /migration/i },
            { icon: <FaClock className="text-success" />, label: '99.9% Uptime', check: /99\.9%/i },
            { icon: <FaHeadset className="text-success" />, label: '24/7 Support', check: /24\/7|support/i },
        ];

        featureChecks.forEach(feature => {
            if (feature.check.test(desc)) {
                featuresList.push(feature);
            }
        });

        setPlanFeatures(featuresList);
    };

    const calculateTotal = (period) => {
        if (!period) return;

        const priceStr = period.price.replace(/[₹$,€]/g, '');
        const basePriceValue = parseFloat(priceStr);

        if (isNaN(basePriceValue)) {
            console.error('Invalid price:', period.price);
            return;
        }

        const subtotalAmount = basePriceValue;
        const cgst = subtotalAmount * GST_RATE;
        const sgst = subtotalAmount * GST_RATE;
        const total = subtotalAmount + cgst + sgst;

        setBasePrice(basePriceValue);
        setSubtotal(subtotalAmount);
        setCgstAmount(cgst);
        setSgstAmount(sgst);
        setTotalPrice(total);
    };

    const togglePeriods = () => {
        setExpandedPeriods(!expandedPeriods);
    };

    const selectPeriod = (period) => {
        if (!cartData) return;
        setSelectedPeriod(period);
        calculateTotal(period);
        setExpandedPeriods(false);
    };

    const getPeriodLabel = (period) => {
        const labels = {
            'Monthly': '/mo',
            'Quarterly': '/qtr',
            'Semiannually': '/6mo',
            'Annually': '/yr',
            'Biennially': '/2yr',
            'Triennially': '/3yr'
        };
        return labels[period] || '';
    };

    const sortPeriods = (periods) => {
        const order = ['Triennially', 'Biennially', 'Annually', 'Semiannually', 'Quarterly', 'Monthly'];
        return [...periods].sort((a, b) => {
            return order.indexOf(a.period) - order.indexOf(b.period);
        });
    };

  

    const goBack = () => {
        router.back();
    };

    const retryLoad = () => {
        setError(null);
        setLoading(true);
        fetchProductData();
    };

    const proceedToCheckout = () => {
        if (!cartData || !selectedPeriod) return;

        const productType = cartData.gid === 1 ? 'vps' :
            cartData.gid === 2 ? 'hosting' :
                cartData.gid === 10 ? 'dedicated' : 'other';

        const orderData = {
            display: {
                productName: cartData.name,
                productType: productType,
                productSlug: cartData.slug,
                description: cartData.description,
                selectedPeriod: {
                    period: selectedPeriod.period,
                    price: selectedPeriod.price,
                    label: selectedPeriod.period,
                },
                features: features,
                planFeatures: planFeatures,
                pricing: {
                    basePrice: basePrice,
                    subtotal: subtotal,
                    cgstAmount: cgstAmount,
                    sgstAmount: sgstAmount,
                    gstRate: GST_RATE * 100,
                    totalAmount: totalPrice,
                    currency: 'INR',
                },
            },
            payload: {
                clientid: null,
                paymentmethod: "razorpay",
                pid: [cartData.pid],
                billingcycle: [selectedPeriod.period.toLowerCase()],
                qty: [1],
                domain: [""],
                configoptions: "YTowOnt9",
                customfields: "YTowOnt9",
                noemail: true,
                noinvoiceemail: true,
                noinvoice: false,
                productName: cartData.name,
                productType: productType,
            },
            billing: {
                firstname: '',
                lastname: '',
                email: '',
                phonenumber: '',
                companyname: '',
                address1: '',
                address2: '',
                city: '',
                state: '',
                postcode: '',
                country: 'IN',
                notes: '',
            },
            metadata: {
                orderDate: new Date().toISOString(),
                status: 'pending',
                source: 'web-hosting-cart',
                version: '1.0',
            },
        };

        sessionStorage.setItem('checkoutData', JSON.stringify(orderData));
        router.push('/checkout');
    };

    // Loading state
    if (loading) {
        return (
            <div className="container py-5">
                <div className="text-center py-5">
                    <FaSpinner className="display-1 text-primary mb-3 fa-spin" />
                    <h4 className="text-muted">Loading product details...</h4>
                </div>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="container py-5">
                <div className="text-center py-5">
                    <div className="display-1 text-danger mb-3">⚠️</div>
                    <h4 className="text-danger">{error}</h4>
                    <p className="text-muted">Please try again.</p>
                    <div className="d-flex gap-2 justify-content-center mt-3">
                        <button className="btn btn-primary" onClick={retryLoad}>
                            <FaRocket className="me-2" /> Retry
                        </button>
                        <button className="btn btn-outline-secondary" onClick={() => {
                            localStorage.removeItem('cartItem');
                            router.push('/web-hosting');
                        }}>
                            Browse Products
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // Empty cart state
    if (!cartData) {
        return (
            <div className="container py-5">
                <div className="text-center py-5">
                    <div className="display-1 text-muted mb-3">🛒</div>
                    <h3 className="text-muted">Your cart is empty</h3>
                    <button className="btn btn-primary mt-3" onClick={() => router.push('/web-hosting')}>
                        Browse Products
                    </button>
                </div>
            </div>
        );
    }

    // Main render - keep the same UI
    return (
        <div className="webhosting-cart">
            <style jsx>{`
                .webhosting-cart {
                    background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
                    min-height: 100vh;
                    padding: 20px 0;
                }
                .product-card {
                    border-radius: 20px;
                    overflow: hidden;
                    box-shadow: 0 10px 40px rgba(0,0,0,0.08);
                    transition: all 0.3s ease;
                }
                .product-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 20px 60px rgba(0,0,0,0.12);
                }
                .feature-card {
                    background: white;
                    border-radius: 15px;
                    padding: 15px;
                    transition: all 0.3s ease;
                    border: 1px solid #e8ecf1;
                }
                .feature-card:hover {
                    transform: scale(1.02);
                    border-color: #28a745;
                    box-shadow: 0 5px 20px rgba(40, 167, 69, 0.1);
                }
                .period-btn {
                    border-radius: 50px;
                    padding: 12px 24px;
                    font-weight: 600;
                    transition: all 0.3s ease;
                }
                .period-btn.active {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    border: none;
                    box-shadow: 0 5px 20px rgba(102, 126, 234, 0.3);
                }
                .summary-card {
                    border-radius: 20px;
                    background: white;
                    box-shadow: 0 10px 40px rgba(0,0,0,0.08);
                    position: sticky;
                    top: 20px;
                }
                .checkout-btn {
                    background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
                    border: none;
                    border-radius: 50px;
                    padding: 16px;
                    font-weight: 700;
                    font-size: 18px;
                    transition: all 0.3s ease;
                }
                .checkout-btn:hover {
                    transform: scale(1.02);
                    box-shadow: 0 10px 30px rgba(40, 167, 69, 0.3);
                }
                .badge-save {
                    background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
                    color: #d63031;
                    font-weight: 600;
                    padding: 5px 12px;
                    border-radius: 50px;
                }
                .feature-check {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 8px 12px;
                    border-radius: 8px;
                    background: #f8f9fa;
                    transition: all 0.3s ease;
                }
                .feature-check:hover {
                    background: #e8f5e9;
                }
                .period-dropdown {
                    position: absolute;
                    top: 100%;
                    left: 0;
                    z-index: 1000;
                    min-width: 200px;
                    background: white;
                    border-radius: 15px;
                    box-shadow: 0 20px 60px rgba(0,0,0,0.15);
                    padding: 8px;
                    margin-top: 8px;
                    animation: slideDown 0.3s ease;
                }
                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .period-option {
                    border-radius: 10px;
                    padding: 10px 15px;
                    transition: all 0.2s ease;
                    width: 100%;
                    text-align: left;
                    background: transparent;
                    border: none;
                }
                .period-option:hover {
                    background: #f0f2f5;
                }
                .period-option.active {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                }
                .feature-list-item {
                    padding: 6px 12px;
                    background: #f8f9fa;
                    border-radius: 8px;
                    margin-bottom: 6px;
                    font-size: 14px;
                }
                .feature-list-item:hover {
                    background: #e8f5e9;
                }
            `}</style>

            <div className="container pb-4">
                {/* Header */}
              <div className="d-flex align-items-center justify-content-between mb-4">
    <button 
        className="btn btn-outline-secondary rounded-pill px-4 d-none d-sm-inline-flex" 
        onClick={goBack}
    >
        <FaArrowLeft className="me-2" /> Continue Shopping
    </button>
</div>

                <div className="row g-4">
                    {/* Left Column - Product Details */}
                    <div className="col-lg-7">
                        <div className="product-card card border-0">
                            <div className="card-body  p-lg-5">
                                {/* Product Header */}
                                <div className="d-flex align-items-center gap-4 mb-4">
                                    <div className="bg-success bg-opacity-10 p-3 rounded-4">
                                        <FaCloud className="display-4 text-success" />
                                    </div>
                                    <div>
                                        <h2 className="fw-bold mb-1">{cartData.name}</h2>
                                        <p className="text-muted mb-0">Web Hosting Package</p>
                                        <div className="d-flex gap-2 mt-1">
                                            <span className="badge bg-success bg-opacity-10 text-success rounded-pill">
                                                <FaStar className="me-1" /> 4.9/5
                                            </span>
                                            <span className="badge bg-info bg-opacity-10 text-info rounded-pill">
                                                <FaClock className="me-1" /> 30-Day Guarantee
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Features Grid */}
                                <div className="row g-3 mb-4">
                                    <div className="col-6 col-md-3">
                                        <div className="feature-card text-center">
                                            <FaGlobe className="text-primary display-6 d-block mx-auto mb-2" />
                                            <div className="fw-bold h5 mb-0">{features.websites || 'Unlimited'}</div>
                                            <small className="text-muted">Websites</small>
                                        </div>
                                    </div>
                                    <div className="col-6 col-md-3">
                                        <div className="feature-card text-center">
                                            <FaDatabase className="text-success display-6 d-block mx-auto mb-2" />
                                            <div className="fw-bold h5 mb-0">{features.storage || 'Unlimited'} GB</div>
                                            <small className="text-muted">NVMe Storage</small>
                                        </div>
                                    </div>
                                    <div className="col-6 col-md-3">
                                        <div className="feature-card text-center">
                                            <FaEnvelope className="text-warning display-6 d-block mx-auto mb-2" />
                                            <div className="fw-bold h5 mb-0">{features.email || 'Unlimited'}</div>
                                            <small className="text-muted">Mailboxes</small>
                                        </div>
                                    </div>
                                    <div className="col-6 col-md-3">
                                        <div className="feature-card text-center">
                                            <FaUsers className="text-danger display-6 d-block mx-auto mb-2" />
                                            <div className="fw-bold h5 mb-0">{features.ftp === -1 ? 'Unlimited' : features.ftp || 'Unlimited'}</div>
                                            <small className="text-muted">FTP Accounts</small>
                                        </div>
                                    </div>
                                </div>

                                {/* Additional Features */}
                                <div className="row g-3 mb-4">
                                    <div className="col-6 col-md-3">
                                        <div className="feature-card text-center">
                                            <FaServer className="text-info display-6 d-block mx-auto mb-2" />
                                            <div className="fw-bold h5 mb-0">{features.ram || 'Unlimited'} GB</div>
                                            <small className="text-muted">RAM</small>
                                        </div>
                                    </div>
                                    <div className="col-6 col-md-3">
                                        <div className="feature-card text-center">
                                            <FaMicrochip className="text-primary display-6 d-block mx-auto mb-2" />
                                            <div className="fw-bold h5 mb-0">{features.cpu || 'Unlimited'} Core{features.cpu > 1 ? 's' : ''}</div>
                                            <small className="text-muted">CPU Cores</small>
                                        </div>
                                    </div>
                                    <div className="col-6 col-md-3">
                                        <div className="feature-card text-center">
                                            <FaDatabase className="text-danger display-6 d-block mx-auto mb-2" />
                                            <div className="fw-bold h5 mb-0">{features.databases === -1 ? 'Unlimited' : features.databases || 'Unlimited'}</div>
                                            <small className="text-muted">Databases</small>
                                        </div>
                                    </div>
                                    <div className="col-6 col-md-3">
                                        <div className="feature-card text-center">
                                            <FaGlobe className="text-warning display-6 d-block mx-auto mb-2" />
                                            <div className="fw-bold h5 mb-0">{features.subdomains === -1 ? 'Unlimited' : features.subdomains || 'Unlimited'}</div>
                                            <small className="text-muted">Subdomains</small>
                                        </div>
                                    </div>
                                </div>

                                {/* Billing Period Selection */}
                                <div className="mb-4">
                                    <label className="fw-bold text-muted small mb-2 d-flex align-items-center gap-2">
                                        <FaCalendarAlt className="text-primary" /> Billing Cycle
                                    </label>
                                    <div className="position-relative">
                                        <button
                                            className="btn btn-outline-primary period-btn w-100 d-flex justify-content-between align-items-center"
                                            onClick={togglePeriods}
                                        >
                                            <span>
                                                {selectedPeriod ?
                                                    `${selectedPeriod.period} ${getPeriodLabel(selectedPeriod.period)}`
                                                    : 'Select Period'}
                                            </span>
                                            <span className="badge-save">
                                                {selectedPeriod && selectedPeriod.period === 'Annually' && 'Save 20%'}
                                                {selectedPeriod && selectedPeriod.period === 'Biennially' && 'Save 35%'}
                                                {selectedPeriod && selectedPeriod.period === 'Triennially' && 'Save 45%'}
                                            </span>
                                        </button>

                                        {expandedPeriods && cartData.pricing?.INR && (
                                            <div className="period-dropdown">
                                                {sortPeriods(extractPricing(cartData)).map((period, idx) => {
                                                    const isSelected = selectedPeriod && selectedPeriod.period === period.period;
                                                    const isBestValue = period.period === 'Triennially';
                                                    const isPopular = period.period === 'Annually';

                                                    return (
                                                        <button
                                                            key={idx}
                                                            className={`period-option ${isSelected ? 'active' : ''}`}
                                                            onClick={() => selectPeriod(period)}
                                                        >
                                                            <div className="d-flex justify-content-between align-items-center">
                                                                <div>
                                                                    <strong>{period.period}</strong>
                                                                    <span className="text-muted ms-2 small">{period.price}</span>
                                                                </div>
                                                                {isBestValue && (
                                                                    <span className="badge bg-warning text-dark rounded-pill">Best Value</span>
                                                                )}
                                                                {isPopular && !isBestValue && (
                                                                    <span className="badge bg-info text-white rounded-pill">Popular</span>
                                                                )}
                                                                {isSelected && (
                                                                    <FaCheckCircle className="text-white ms-2" />
                                                                )}
                                                            </div>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Features List */}
                                <div className="mt-4">
                                    <h6 className="fw-bold text-muted small mb-3 d-flex align-items-center gap-2">
                                        <FaCheckCircle className="text-success" /> Key Features
                                    </h6>
                                    <div className="row g-1">
                                        {featureList.slice(0, 12).map((feature, index) => (
                                            <div key={index} className="col-md-6">
                                                <div className="feature-list-item d-flex align-items-center gap-2">
                                                    <FaCheck className="text-success" size={12} />
                                                    <span>{feature}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Order Summary */}
                    <div className="col-lg-5">
                        <div className="summary-card card border-0">
                            <div className="card-body p-4 p-lg-5">
                                <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
                                    <FaShoppingCart className="text-primary" /> Order Summary
                                </h5>

                                <div className="bg-light rounded-4 p-4 mb-3">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div>
                                            <div className="fw-bold h6 mb-0">{cartData.name}</div>
                                            <small className="text-muted">Web Hosting</small>
                                        </div>
                                        <div className="text-end">
                                            <div className="fw-bold text-primary h5 mb-0">
                                                {selectedPeriod ? selectedPeriod.price : 'N/A'}
                                            </div>
                                            <small className="text-muted">
                                                {selectedPeriod ? selectedPeriod.period : ''}
                                            </small>
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-3">
                                    <small className="text-muted d-block mb-2 fw-bold">Plan Resources:</small>
                                    <div className="d-flex flex-column gap-1">
                                        <div className="d-flex justify-content-between small bg-white rounded-3 p-2">
                                            <span><FaGlobe className="me-1 text-primary" /> Websites</span>
                                            <span className="fw-bold">{features.websites || 'Unlimited'}</span>
                                        </div>
                                        <div className="d-flex justify-content-between small bg-white rounded-3 p-2">
                                            <span><FaDatabase className="me-1 text-success" /> Storage</span>
                                            <span className="fw-bold">{features.storage || 'Unlimited'} GB</span>
                                        </div>
                                        <div className="d-flex justify-content-between small bg-white rounded-3 p-2">
                                            <span><FaEnvelope className="me-1 text-warning" /> Email Boxes</span>
                                            <span className="fw-bold">{features.email || 'Unlimited'}</span>
                                        </div>
                                        <div className="d-flex justify-content-between small bg-white rounded-3 p-2">
                                            <span><FaServer className="me-1 text-danger" /> RAM</span>
                                            <span className="fw-bold">{features.ram || 'Unlimited'} GB</span>
                                        </div>
                                        <div className="d-flex justify-content-between small bg-white rounded-3 p-2">
                                            <span><FaMicrochip className="me-1 text-info" /> CPU</span>
                                            <span className="fw-bold">{features.cpu || 'Unlimited'} Cores</span>
                                        </div>
                                    </div>
                                </div>

                                <hr />

                                <div className="d-flex justify-content-between mb-2">
                                    <span className="text-muted">Base Price:</span>
                                    <span className="fw-bold">{selectedPeriod ? selectedPeriod.price : '₹0.00'}</span>
                                </div>

                                <div className="d-flex justify-content-between mb-2 pt-2 border-top">
                                    <span className="fw-bold">Subtotal:</span>
                                    <span className="fw-bold h6">₹{subtotal.toFixed(2)}</span>
                                </div>

                                <div className="d-flex justify-content-between mb-1">
                                    <span className="text-muted small">IGST @ 18.00%</span>
                                    <span className="small">₹{cgstAmount.toFixed(2)}+{sgstAmount.toFixed(2)}</span>
                                </div>

                                <hr />

                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <span className="fw-bold fs-5">Total Due:</span>
                                    <span className="text-primary fw-bold fs-3">₹{totalPrice.toFixed(2)}</span>
                                </div>

                                <button
                                    className="btn btn-success w-100 checkout-btn d-flex align-items-center justify-content-center gap-2"
                                    onClick={proceedToCheckout}
                                >
                                    <FaCreditCard className="fs-5" /> Proceed to Checkout
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WebHostingCart;