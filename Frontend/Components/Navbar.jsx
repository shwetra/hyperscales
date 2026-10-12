// "use client";
// import React from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { useState, useEffect, useRef } from "react";
// import { usePathname, useRouter } from "next/navigation";
// import Cookies from "js-cookie";
// import "./Navbar.css";
// import { FaDoorOpen, FaMoneyBill, FaUser } from "react-icons/fa";
// import { FaBucket, FaDroplet, FaSquareCaretUp, FaTicket } from "react-icons/fa6";

// export default function Navbar() {
//     const [activeCategory, setActiveCategory] = useState(1);
//     const [isOpen, setIsOpen] = useState(false);
//     const [openDropdown, setOpenDropdown] = useState(null);
//     const [showSupportPopup, setShowSupportPopup] = useState(false);
//     const [solutionsData, setSolutionsData] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [user, setUser] = useState(null);
//     const [showUserDropdown, setShowUserDropdown] = useState(false);
//     const [cartCount, setCartCount] = useState(0);
//     const dropdownRef = useRef(null);
//     const navbarRef = useRef(null);
//     const pathname = usePathname();
//     const router = useRouter();

//     // Static contact data
//     const contactData = {
//         phoneNumbers: ["+91 84476 85933"],
//         emails: ["support@hyperscales.in"],
//         socialLinks: ["#", "#", "#", "#"]
//     };

//     // ============================================
//     // UPDATE CART COUNT
//     // ============================================
//   const updateCartCount = () => {
//   const cart = JSON.parse(localStorage.getItem('cartItem') || 'null');

//   setCartCount(cart ? 1 : 0);
// };
//     // ============================================
//     // DECODE JWT TOKEN
//     // ============================================
//     const decodeToken = (token) => {
//         try {
//             const base64Url = token.split('.')[1];
//             const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
//             const jsonPayload = decodeURIComponent(
//                 atob(base64)
//                     .split('')
//                     .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
//                     .join('')
//             );
//             return JSON.parse(jsonPayload);
//         } catch (error) {
//             console.error("Error decoding token:", error);
//             return null;
//         }
//     };

//     // ============================================
//     // GET USER FROM COOKIE
//     // ============================================
//     const getUserFromCookie = () => {
//         const token = Cookies.get("token");
//         if (!token) return null;
        
//         const decoded = decodeToken(token);
//         if (!decoded) return null;
        
//         const exp = decoded.exp;
//         if (exp && Date.now() >= exp * 1000) {
//             Cookies.remove("token");
//             Cookies.remove("user");
//             return null;
//         }
        
//         return decoded;
//     };

//     // ============================================
//     // CHECK LOGIN STATUS
//     // ============================================
//     const isLoggedIn = () => {
//         return getUserFromCookie() !== null;
//     };

//     // ============================================
//     // LOGOUT
//     // ============================================
//     const handleLogout = () => {
//         Cookies.remove("token");
//         Cookies.remove("user");
//         setUser(null);
//         setShowUserDropdown(false);
//         router.push("/auth");
//     };

//     // ============================================
//     // LOAD USER ON MOUNT AND ON ROUTE CHANGE
//     // ============================================
//     useEffect(() => {
//         const userData = getUserFromCookie();
//         setUser(userData);
//         updateCartCount();
//     }, []);

//     useEffect(() => {
//         const userData = getUserFromCookie();
//         setUser(userData);
//     }, [pathname]);

//     // ============================================
//     // CART COUNT LISTENERS
//     // ============================================
//     useEffect(() => {
//         // Update cart count on mount
//         updateCartCount();

//         // Listen for storage changes (other tabs)x
//         const handleStorageChange = (e) => {
//             if (e.key === 'cartItem') {
//                 updateCartCount();
//             }
//         };
//         window.addEventListener('storage', handleStorageChange);

//         // Listen for custom cart updated event
//         const handleCartUpdated = () => {
//             updateCartCount();
//         };
//         window.addEventListener('cartUpdated', handleCartUpdated);

//         return () => {
//             window.removeEventListener('storage', handleStorageChange);
//             window.removeEventListener('cartUpdated', handleCartUpdated);
//         };
//     }, []);

//     // ============================================
//     // CLOSE USER DROPDOWN ON CLICK OUTSIDE
//     // ============================================
//     useEffect(() => {
//         const handleClickOutside = (e) => {
//             if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
//                 setShowUserDropdown(false);
//             }
//         };
//         document.addEventListener('click', handleClickOutside);
//         return () => document.removeEventListener('click', handleClickOutside);
//     }, []);

//     // ============================================
//     // FETCH SOLUTIONS DATA
//     // ============================================
//     useEffect(() => {
//         const fetchSolutions = async () => {
//             try {
//                 const cachedData = sessionStorage.getItem('solutionsData');
//                 if (cachedData) {
//                     const parsedData = JSON.parse(cachedData);
//                     setSolutionsData(parsedData);
//                     setLoading(false);
//                     if (parsedData.length > 0) {
//                         setActiveCategory(parsedData[0].id);
//                     }
//                     return;
//                 }

//                 const response = await fetch('https://prodapi.hyperscales.in/apis/categories/active');
//                 const data = await response.json();
                
//                 if (data.success) {
//                     const formattedData = data.data.map(category => ({
//                         id: category.id,
//                         category: category.name,
//                         slug: category.slug,
//                         subcategories: category.subcategories.map(sub => ({
//                             name: sub.name,
//                             slug: sub.slug,
//                             link: `/solution/${sub.slug}`
//                         }))
//                     }));
                    
//                     sessionStorage.setItem('solutionsData', JSON.stringify(formattedData));
//                     setSolutionsData(formattedData);
//                     setLoading(false);
                    
//                     if (formattedData.length > 0) {
//                         setActiveCategory(formattedData[0].id);
//                     }
//                 }
//             } catch (err) {
//                 console.error('Error fetching solutions:', err);
//                 setLoading(false);
//             }
//         };

//         fetchSolutions();
//     }, []);

//     // ============================================
//     // SET ACTIVE CATEGORY
//     // ============================================
//     useEffect(() => {
//         if (solutionsData.length > 0 && pathname) {
//             const solutionMatch = pathname.match(/^\/solution\/(.+)/);
            
//             if (solutionMatch) {
//                 const slug = solutionMatch[1];
//                 for (const category of solutionsData) {
//                     const foundSub = category.subcategories.find(sub => sub.slug === slug);
//                     if (foundSub) {
//                         setActiveCategory(category.id);
//                         return;
//                     }
//                 }
//                 const foundCategory = solutionsData.find(cat => cat.slug === slug);
//                 if (foundCategory) {
//                     setActiveCategory(foundCategory.id);
//                     return;
//                 }
//             }
            
//             if (pathname === '/') {
//                 setActiveCategory(solutionsData[0]?.id || 1);
//             }
//         }
//     }, [pathname, solutionsData]);

//     // ============================================
//     // TOGGLE FUNCTIONS
//     // ============================================
//     const toggleDropdown = (dropdownName, e) => {
//         if (window.innerWidth <= 991) {
//             e.preventDefault();
//             e.stopPropagation();
//             setShowSupportPopup(false);
//             if (openDropdown === dropdownName) {
//                 setOpenDropdown(null);
//                 document.querySelectorAll('.dropdown.show').forEach(el => {
//                     el.classList.remove('show');
//                 });
//                 document.querySelectorAll('.dropdown-menu.show').forEach(el => {
//                     el.classList.remove('show');
//                 });
//             } else {
//                 document.querySelectorAll('.dropdown.show').forEach(el => {
//                     el.classList.remove('show');
//                 });
//                 document.querySelectorAll('.dropdown-menu.show').forEach(el => {
//                     el.classList.remove('show');
//                 });
//                 setOpenDropdown(dropdownName);
//                 const parent = e.currentTarget.closest('.dropdown');
//                 if (parent) {
//                     parent.classList.add('show');
//                     const menu = parent.querySelector('.dropdown-menu');
//                     if (menu) {
//                         menu.classList.add('show');
//                     }
//                 }
//             }
//         }
//     };

//     const closeAllDropdowns = () => {
//         setShowSupportPopup(false);
//         setShowUserDropdown(false);
//         if (window.innerWidth <= 991) {
//             setIsOpen(false);
//             setOpenDropdown(null);
//             document.querySelectorAll('.dropdown.show').forEach(el => {
//                 el.classList.remove('show');
//             });
//             document.querySelectorAll('.dropdown-menu.show').forEach(el => {
//                 el.classList.remove('show');
//             });
//             const collapseElement = document.getElementById('mainNavbar');
//             if (collapseElement) {
//                 collapseElement.classList.remove('show');
//             }
//         }
//     };

//     const handleNavigation = (e, href) => {
//         e.preventDefault();
//         closeAllDropdowns();
//         window.location.href = href;
//     };

//     const handleCategoryClick = (e, slug) => {
//         e.preventDefault();
//         e.stopPropagation();
//         closeAllDropdowns();
//         window.location.href = `/solution/category/${slug}`;
//     };

//     const handleLogin = () => {
//         closeAllDropdowns();
//         router.push("/auth");
//     };

//     const handleUserIconClick = () => {
//         setShowUserDropdown(!showUserDropdown);
//     };

//     // ============================================
//     // SUPPORT FUNCTIONS
//     // ============================================
//     const handleSupportClick = (e) => {
//         e.preventDefault();
//         e.stopPropagation();
//         if (window.innerWidth <= 991) {
//             setOpenDropdown(null);
//             document.querySelectorAll('.dropdown.show').forEach(el => {
//                 el.classList.remove('show');
//             });
//         }
//         setShowSupportPopup(!showSupportPopup);
//     };

//     const handleSupportHover = () => {
//         if (window.innerWidth > 991) {
//             setOpenDropdown(null);
//             setShowSupportPopup(true);
//         }
//     };

//     const handleSupportLeave = () => {
//         if (window.innerWidth > 991) {
//             setShowSupportPopup(false);
//         }
//     };

//     useEffect(() => {
//         const handleClickOutside = (e) => {
//             if (showSupportPopup && !e.target.closest('.support-popup-wrapper')) {
//                 setShowSupportPopup(false);
//             }
//         };
//         document.addEventListener('click', handleClickOutside);
//         return () => document.removeEventListener('click', handleClickOutside);
//     }, [showSupportPopup]);

//     const handleWhatsAppClick = (e) => {
//         e.preventDefault();
//         e.stopPropagation();
//         const phoneNumber = "+91 84476 85933";
//         const cleanPhone = phoneNumber.replace(/[\s+()-]/g, '');
//         const whatsappUrl = `https://wa.me/${cleanPhone}`;
//         window.open(whatsappUrl, '_blank');
//         setShowSupportPopup(false);
//     };

//     // ============================================
//     // PROFILE MENU ITEMS
//     // ============================================
//     const profileMenuItems = [
//         { label: "My Profile", icon: <FaUser/>, href: "/profile" },
//         { label: "Change Password", icon: <FaSquareCaretUp/>, href: "/change-password" },
//         { label: "Billing & Payments", icon: <FaMoneyBill/>, href: "/billing" },
//         { label: "My Orders", icon: <FaBucket/>, href: "/orders" },
//         { label: "Support Tickets", icon: <FaTicket/>, href: "/tickets" },
//         { label: "Logout", icon: <FaDoorOpen/>, href: "#", action: handleLogout },
//     ];

//     return (
//         <nav className="navbar navbar-expand-lg custom-navbar" ref={navbarRef}>
//             <div className="container">

//                 {/* Logo */}
//                 <Link 
//                     href="/" 
//                     className="navbar-brand" 
//                     onClick={closeAllDropdowns}
//                 >
//                     <Image
//                         src="/Images/logo.png"
//                         alt="Logo"
//                         width={170}
//                         height={55}
//                         className="logo"
//                     />
//                 </Link>

//                 {/* Mobile Button */}
//                 <button
//                     className="navbar-toggler"
//                     type="button"
//                     data-bs-toggle="collapse"
//                     data-bs-target="#mainNavbar"
//                     aria-controls="mainNavbar"
//                     aria-expanded={isOpen}
//                     aria-label="Toggle navigation"
//                     onClick={() => {
//                         setIsOpen(!isOpen);
//                         if (isOpen) {
//                             closeAllDropdowns();
//                         }
//                     }}
//                 >
//                     <span className="navbar-toggler-icon"></span>
//                 </button>

//                 {/* Menu */}
//                 <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="mainNavbar">
//                     <ul className="navbar-nav mx-auto">

//                         <li className="nav-item">
//                             <Link href="/" className="nav-link" onClick={closeAllDropdowns}>
//                                 Home
//                             </Link>
//                         </li>

//                         {/* Hosting */}
//                         <li className="nav-item dropdown position-static hosting-dropdown">
//                             <a
//                                 className="nav-link dropdown-toggle"
//                                 href="#"
//                                 data-bs-toggle="dropdown"
//                                 onClick={(e) => toggleDropdown('hosting', e)}
//                             >
//                                 Hosting
//                             </a>
//                             <div className="dropdown-menu mega-menu">
//                                 <div className="container">
//                                     <div className="row">
//                                         <div className="col-lg-3">
//                                             <Link
//                                                 href="/web-hosting"
//                                                 className="hosting-card text-decoration-none"
//                                                 onClick={closeAllDropdowns}
//                                             >
//                                                 <img
//                                                     src="/Images/1.png"
//                                                     className="hosting-img"
//                                                     alt="web Hosting"
//                                                 />
//                                                 <h5>Web Hosting</h5>
//                                                 <p>Perfect hosting for personal and business websites.</p>
//                                                 <span>Learn More →</span>
//                                             </Link>
//                                         </div>
//                                         <div className="col-lg-3">
//                                             <Link
//                                                 href="/vps-hosting"
//                                                 className="hosting-card text-decoration-none"
//                                                 onClick={closeAllDropdowns}
//                                             >
//                                                 <img
//                                                     src="/Images/12.png"
//                                                     className="hosting-img"
//                                                     alt="VPS Hosting"
//                                                 />
//                                                 <h5>VPS Hosting</h5>
//                                                 <p>Dedicated resources with complete server control.</p>
//                                                 <span>Learn More →</span>
//                                             </Link>
//                                         </div>
//                                         <div className="col-lg-3">
//                                             <Link
//                                                 href="/dedicated-server"
//                                                 className="hosting-card text-decoration-none"
//                                                 onClick={closeAllDropdowns}
//                                             >
//                                                 <img
//                                                     src="/Images/13.png"
//                                                     className="hosting-img"
//                                                     alt="Dedicated Server"
//                                                 />
//                                                 <h5>Dedicated Server</h5>
//                                                 <p>Enterprise grade dedicated hosting solution.</p>
//                                                 <span>Learn More →</span>
//                                             </Link>
//                                         </div>
//                                         <div className="col-lg-3">
//                                             <Link
//                                                 href="/gpu"
//                                                 className="hosting-card text-decoration-none"
//                                                 onClick={closeAllDropdowns}
//                                             >
//                                                 <img
//                                                     src="/Images/14.png"
//                                                     className="hosting-img"
//                                                     alt="Cloud Hosting"
//                                                 />
//                                                 <h5>Gpu Server</h5>
//                                                 <p>High performance & infrastructure.</p>
//                                                 <span>Learn More →</span>
//                                             </Link>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </li>

//                         {/* Solutions */}
//                         <li className="nav-item dropdown solutions-dropdown">
//                             <a
//                                 className="nav-link dropdown-toggle"
//                                 href="#"
//                                 data-bs-toggle="dropdown"
//                                 onClick={(e) => toggleDropdown('solutions', e)}
//                             >
//                                 Solutions
//                             </a>
//                             <div className="dropdown-menu solutions-menu">
//                                 <div className="solutions-wrapper">
//                                     <div className="solutions-categories">
//                                         {loading ? (
//                                             <div className="solution-category" style={{ justifyContent: 'center' }}>
//                                                 Loading...
//                                             </div>
//                                         ) : solutionsData.length === 0 ? (
//                                             <div className="solution-category" style={{ justifyContent: 'center' }}>
//                                                 No solutions available
//                                             </div>
//                                         ) : (
//                                             solutionsData.map((item) => (
//                                                 <div
//                                                     key={item.id}
//                                                     className={`solution-category ${activeCategory === item.id ? 'active' : ''}`}
//                                                     onMouseEnter={() => {
//                                                         if (window.innerWidth > 991) {
//                                                             setActiveCategory(item.id);
//                                                         }
//                                                     }}
//                                                     onClick={() => {
//                                                         if (window.innerWidth <= 991) {
//                                                             setActiveCategory(activeCategory === item.id ? null : item.id);
//                                                         }
//                                                     }}
//                                                 >
//                                                     <span 
//                                                         className="category-name"
//                                                         onClick={(e) => handleCategoryClick(e, item.slug)}
//                                                     >
//                                                         {item.category}
//                                                     </span>
//                                                     <span className="arrow">→</span>
//                                                 </div>
//                                             ))
//                                         )}
//                                     </div>

//                                     <div className="solutions-subcategories">
//                                         {loading ? (
//                                             <div className="subcategory-placeholder">
//                                                 <p>Loading solutions...</p>
//                                             </div>
//                                         ) : solutionsData.length === 0 ? (
//                                             <div className="subcategory-placeholder">
//                                                 <p>No solutions available</p>
//                                             </div>
//                                         ) : activeCategory ? (
//                                             <div className="subcategory-list">
//                                                 <h6 className="subcategory-heading">
//                                                     {solutionsData.find(item => item.id === activeCategory)?.category}
//                                                 </h6>
//                                                 {solutionsData.find(item => item.id === activeCategory)?.subcategories.map((sub, index) => (
//                                                     <Link 
//                                                         key={index} 
//                                                         href={sub.link} 
//                                                         className="subcategory-link"
//                                                         onClick={closeAllDropdowns}
//                                                     >
//                                                         {sub.name}
//                                                     </Link>
//                                                 ))}
//                                             </div>
//                                         ) : (
//                                             <div className="subcategory-placeholder">
//                                                 <p>Hover or tap a category</p>
//                                             </div>
//                                         )}
//                                     </div>
//                                 </div>
//                             </div>
//                         </li>

//                         {/* Blog */}
//                         <li className="nav-item">
//                             <Link href="/blog" className="nav-link" onClick={closeAllDropdowns}>
//                                 Blog
//                             </Link>
//                         </li>

//                         {/* Support */}
//                         <li 
//                             className="nav-item support-popup-wrapper"
//                             onMouseEnter={handleSupportHover}
//                             onMouseLeave={handleSupportLeave}
//                         >
//                             <a 
//                                 href="#" 
//                                 className="nav-link support-link"
//                                 onClick={handleSupportClick}
//                             >
//                                 Support
//                             </a>
                            
//                             {showSupportPopup && (
//                                 <div className="support-popup">
//                                     <h2 className="support-title">Get In Touch</h2>
//                                     <p className="support-desc">
//                                         Discover unique domains, secure hosting services all in one place.
//                                     </p>
//                                     <h5 className="support-heading">Have any questions?</h5>
//                                     <div className="support-contact-box">
//                                         <a href={`tel:${contactData.phoneNumbers[0]}`} className="support-phone" onClick={closeAllDropdowns}>
//                                             {contactData.phoneNumbers[0]}
//                                         </a>
//                                         <a href={`mailto:${contactData.emails[0]}`} className="support-email" onClick={closeAllDropdowns}>
//                                             {contactData.emails[0]}
//                                         </a>
//                                     </div>
//                                     <button className="support-live-btn" onClick={handleWhatsAppClick}>
//                                         <i className="bi bi-chat-dots"></i>
//                                         Live Chat
//                                     </button>
//                                     <div className="support-contact-footer">
//                                         <h5>Feel free to contact with us</h5>
//                                         <Link href="/contact" className="support-contact-page" onClick={closeAllDropdowns}>
//                                             Contact us
//                                             <i className="bi bi-arrow-up-right"></i>
//                                         </Link>
//                                     </div>
//                                     <div className="support-social">
//                                         <span>Get Connected</span>
//                                         <div className="support-icons">
//                                             <a href="#" onClick={closeAllDropdowns}><i className="bi bi-facebook"></i></a>
//                                             <a href="#" onClick={closeAllDropdowns}><i className="bi bi-pinterest"></i></a>
//                                             <a href="#" onClick={closeAllDropdowns}><i className="bi bi-github"></i></a>
//                                             <a href="#" onClick={closeAllDropdowns}><i className="bi bi-youtube"></i></a>
//                                         </div>
//                                     </div>
//                                 </div>
//                             )}
//                         </li>

//                         {/* Contact */}
//                         <li className="nav-item">
//                             <Link href="/contact" className="nav-link" onClick={closeAllDropdowns}>
//                                 Contact
//                             </Link>
//                         </li>

//                     </ul>

//                     {/* Right Side - Cart + User Profile */}
//                     <div className="navbar-right">
//                         {/* Cart Icon with Count */}
//                         <Link href="/cart" className="cart-icon" onClick={closeAllDropdowns}>
//                             <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                                 <circle cx="9" cy="21" r="1"></circle>
//                                 <circle cx="20" cy="21" r="1"></circle>
//                                 <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
//                             </svg>
//                             {cartCount > 0 && (
//                                 <span className="cart-badge">{cartCount}</span>
//                             )}
//                         </Link>

//                         {/* User Profile / Login */}
//                         {user ? (
//                             <div className="user-profile-wrapper" ref={dropdownRef}>
//                                 <button 
//                                     className="user-profile-btn"
//                                     onClick={handleUserIconClick}
//                                 >
//                                     <div className="user-avatar">
//                                         {user.firstname?.[0]}{user.lastname?.[0]}
//                                     </div>
//                                     <span className="user-name">{user.firstname} {user.lastname}</span>
//                                     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                                         <polyline points="6 9 12 15 18 9"></polyline>
//                                     </svg>
//                                 </button>

//                                 {showUserDropdown && (
//                                     <div className="user-dropdown">
//                                         <div className="user-dropdown-header">
//                                             <div className="user-dropdown-avatar">
//                                                 {user.firstname?.[0]}{user.lastname?.[0]}
//                                             </div>
//                                             <div className="user-dropdown-info">
//                                                 <div className="user-dropdown-name">{user.firstname} {user.lastname}</div>
//                                                 <div className="user-dropdown-email">{user.email}</div>
//                                             </div>
//                                         </div>
//                                         <div className="user-dropdown-divider"></div>
//                                         {profileMenuItems.map((item, index) => (
//                                             <div key={index}>
//                                                 {item.action ? (
//                                                     <button 
//                                                         className="user-dropdown-item"
//                                                         onClick={item.action}
//                                                     >
//                                                         <span className="user-dropdown-icon">{item.icon}</span>
//                                                         {item.label}
//                                                     </button>
//                                                 ) : (
//                                                     <Link 
//                                                         href={item.href} 
//                                                         className="user-dropdown-item"
//                                                         onClick={closeAllDropdowns}
//                                                     >
//                                                         <span className="user-dropdown-icon">{item.icon}</span>
//                                                         {item.label}
//                                                     </Link>
//                                                 )}
//                                             </div>
//                                         ))}
//                                     </div>
//                                 )}
//                             </div>
//                         ) : (
//                             <button className="client-btn" onClick={handleLogin}>
//                                 Login
//                             </button>
//                         )}
//                     </div>
//                 </div>

//             </div>
//         </nav>
//     );
// }






"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import Cookies from "js-cookie";
import "./Navbar.css";
import { FaDoorOpen, FaMoneyBill, FaUser } from "react-icons/fa";
import { FaBucket, FaDroplet, FaSquareCaretUp, FaTicket } from "react-icons/fa6";
import ChangePasswordModal from "./ChangePasswordModal";

export default function Navbar() {
    const [activeCategory, setActiveCategory] = useState(1);
    const [isOpen, setIsOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);
    const [showSupportPopup, setShowSupportPopup] = useState(false);
    const [solutionsData, setSolutionsData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);
    const [showUserDropdown, setShowUserDropdown] = useState(false);
    const [cartCount, setCartCount] = useState(0);
    const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
    const dropdownRef = useRef(null);
    const navbarRef = useRef(null);
    const pathname = usePathname();
    const router = useRouter();

    // Static contact data
    const contactData = {
        phoneNumbers: ["+91 84476 85933"],
        emails: ["support@hyperscales.in"],
        socialLinks: ["#", "#", "#", "#"]
    };

    // ============================================
    // UPDATE CART COUNT
    // ============================================
  const updateCartCount = () => {
  const cart = JSON.parse(localStorage.getItem('cartItem') || 'null');

  setCartCount(cart ? 1 : 0);
};
    // ============================================
    // DECODE JWT TOKEN
    // ============================================
    const decodeToken = (token) => {
        try {
            const base64Url = token.split('.')[1];
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            const jsonPayload = decodeURIComponent(
                atob(base64)
                    .split('')
                    .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                    .join('')
            );
            return JSON.parse(jsonPayload);
        } catch (error) {
            console.error("Error decoding token:", error);
            return null;
        }
    };

    // ============================================
    // GET USER FROM COOKIE
    // ============================================
    const getUserFromCookie = () => {
        const token = Cookies.get("token");
        if (!token) return null;
        
        const decoded = decodeToken(token);
        if (!decoded) return null;
        
        const exp = decoded.exp;
        if (exp && Date.now() >= exp * 1000) {
            Cookies.remove("token");
            Cookies.remove("user");
            return null;
        }
        
        return decoded;
    };

    // ============================================
    // CHECK LOGIN STATUS
    // ============================================
    const isLoggedIn = () => {
        return getUserFromCookie() !== null;
    };

    // ============================================
    // LOGOUT
    // ============================================
    const handleLogout = () => {
        Cookies.remove("token");
        Cookies.remove("user");
        setUser(null);
        setShowUserDropdown(false);
        router.push("/auth");
    };

    // ============================================
    // OPEN CHANGE PASSWORD MODAL
    // ============================================
    const handleChangePassword = () => {
        setShowUserDropdown(false);
        setShowChangePasswordModal(true);
    };

    // ============================================
    // LOAD USER ON MOUNT AND ON ROUTE CHANGE
    // ============================================
    useEffect(() => {
        const userData = getUserFromCookie();
        setUser(userData);
        updateCartCount();
    }, []);

    useEffect(() => {
        const userData = getUserFromCookie();
        setUser(userData);
    }, [pathname]);

    // ============================================
    // CART COUNT LISTENERS
    // ============================================
    useEffect(() => {
        // Update cart count on mount
        updateCartCount();

        // Listen for storage changes (other tabs)x
        const handleStorageChange = (e) => {
            if (e.key === 'cartItem') {
                updateCartCount();
            }
        };
        window.addEventListener('storage', handleStorageChange);

        // Listen for custom cart updated event
        const handleCartUpdated = () => {
            updateCartCount();
        };
        window.addEventListener('cartUpdated', handleCartUpdated);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
            window.removeEventListener('cartUpdated', handleCartUpdated);
        };
    }, []);

    // ============================================
    // CLOSE USER DROPDOWN ON CLICK OUTSIDE
    // ============================================
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setShowUserDropdown(false);
            }
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    // ============================================
    // FETCH SOLUTIONS DATA
    // ============================================
    useEffect(() => {
        const fetchSolutions = async () => {
            try {
                const cachedData = sessionStorage.getItem('solutionsData');
                if (cachedData) {
                    const parsedData = JSON.parse(cachedData);
                    setSolutionsData(parsedData);
                    setLoading(false);
                    if (parsedData.length > 0) {
                        setActiveCategory(parsedData[0].id);
                    }
                    return;
                }

                const response = await fetch('https://prodapi.hyperscales.in/apis/categories/active');
                const data = await response.json();
                
                if (data.success) {
                    const formattedData = data.data.map(category => ({
                        id: category.id,
                        category: category.name,
                        slug: category.slug,
                        subcategories: category.subcategories.map(sub => ({
                            name: sub.name,
                            slug: sub.slug,
                            link: `/solution/${sub.slug}`
                        }))
                    }));
                    
                    sessionStorage.setItem('solutionsData', JSON.stringify(formattedData));
                    setSolutionsData(formattedData);
                    setLoading(false);
                    
                    if (formattedData.length > 0) {
                        setActiveCategory(formattedData[0].id);
                    }
                }
            } catch (err) {
                console.error('Error fetching solutions:', err);
                setLoading(false);
            }
        };

        fetchSolutions();
    }, []);

    // ============================================
    // SET ACTIVE CATEGORY
    // ============================================
    useEffect(() => {
        if (solutionsData.length > 0 && pathname) {
            const solutionMatch = pathname.match(/^\/solution\/(.+)/);
            
            if (solutionMatch) {
                const slug = solutionMatch[1];
                for (const category of solutionsData) {
                    const foundSub = category.subcategories.find(sub => sub.slug === slug);
                    if (foundSub) {
                        setActiveCategory(category.id);
                        return;
                    }
                }
                const foundCategory = solutionsData.find(cat => cat.slug === slug);
                if (foundCategory) {
                    setActiveCategory(foundCategory.id);
                    return;
                }
            }
            
            if (pathname === '/') {
                setActiveCategory(solutionsData[0]?.id || 1);
            }
        }
    }, [pathname, solutionsData]);

    // ============================================
    // TOGGLE FUNCTIONS
    // ============================================
    const toggleDropdown = (dropdownName, e) => {
        if (window.innerWidth <= 991) {
            e.preventDefault();
            e.stopPropagation();
            setShowSupportPopup(false);
            if (openDropdown === dropdownName) {
                setOpenDropdown(null);
                document.querySelectorAll('.dropdown.show').forEach(el => {
                    el.classList.remove('show');
                });
                document.querySelectorAll('.dropdown-menu.show').forEach(el => {
                    el.classList.remove('show');
                });
            } else {
                document.querySelectorAll('.dropdown.show').forEach(el => {
                    el.classList.remove('show');
                });
                document.querySelectorAll('.dropdown-menu.show').forEach(el => {
                    el.classList.remove('show');
                });
                setOpenDropdown(dropdownName);
                const parent = e.currentTarget.closest('.dropdown');
                if (parent) {
                    parent.classList.add('show');
                    const menu = parent.querySelector('.dropdown-menu');
                    if (menu) {
                        menu.classList.add('show');
                    }
                }
            }
        }
    };

    const closeAllDropdowns = () => {
        setShowSupportPopup(false);
        setShowUserDropdown(false);
        if (window.innerWidth <= 991) {
            setIsOpen(false);
            setOpenDropdown(null);
            document.querySelectorAll('.dropdown.show').forEach(el => {
                el.classList.remove('show');
            });
            document.querySelectorAll('.dropdown-menu.show').forEach(el => {
                el.classList.remove('show');
            });
            const collapseElement = document.getElementById('mainNavbar');
            if (collapseElement) {
                collapseElement.classList.remove('show');
            }
        }
    };

    const handleNavigation = (e, href) => {
        e.preventDefault();
        closeAllDropdowns();
        window.location.href = href;
    };

    const handleCategoryClick = (e, slug) => {
        e.preventDefault();
        e.stopPropagation();
        closeAllDropdowns();
        window.location.href = `/solution/category/${slug}`;
    };

    const handleLogin = () => {
        closeAllDropdowns();
        router.push("/auth");
    };

    const handleUserIconClick = () => {
        setShowUserDropdown(!showUserDropdown);
    };

    // ============================================
    // SUPPORT FUNCTIONS
    // ============================================
    const handleSupportClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (window.innerWidth <= 991) {
            setOpenDropdown(null);
            document.querySelectorAll('.dropdown.show').forEach(el => {
                el.classList.remove('show');
            });
        }
        setShowSupportPopup(!showSupportPopup);
    };

    const handleSupportHover = () => {
        if (window.innerWidth > 991) {
            setOpenDropdown(null);
            setShowSupportPopup(true);
        }
    };

    const handleSupportLeave = () => {
        if (window.innerWidth > 991) {
            setShowSupportPopup(false);
        }
    };

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (showSupportPopup && !e.target.closest('.support-popup-wrapper')) {
                setShowSupportPopup(false);
            }
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, [showSupportPopup]);

    const handleWhatsAppClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const phoneNumber = "+91 84476 85933";
        const cleanPhone = phoneNumber.replace(/[\s+()-]/g, '');
        const whatsappUrl = `https://wa.me/${cleanPhone}`;
        window.open(whatsappUrl, '_blank');
        setShowSupportPopup(false);
    };

    // ============================================
    // PROFILE MENU ITEMS
    // ============================================
    const profileMenuItems = [
        { label: "My Profile", icon: <FaUser/>, href: "/profile" },
        { label: "Change Password", icon: <FaSquareCaretUp/>, href: "#", action: handleChangePassword },
        // { label: "Billing & Payments", icon: <FaMoneyBill/>, href: "/billing" },
        { label: "My Orders", icon: <FaBucket/>, href: "/orders" },
        // { label: "Support Tickets", icon: <FaTicket/>, href: "/tickets" },
        { label: "Logout", icon: <FaDoorOpen/>, href: "#", action: handleLogout },
    ];

    return (
        <>
        <nav className="navbar navbar-expand-lg custom-navbar" ref={navbarRef}>
            <div className="container">

                {/* Logo */}
                <Link 
                    href="/" 
                    className="navbar-brand" 
                    onClick={closeAllDropdowns}
                >
                    <Image
                        src="/Images/logo.png"
                        alt="Logo"
                        width={170}
                        height={55}
                        className="logo"
                    />
                </Link>

                {/* Mobile Button */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mainNavbar"
                    aria-controls="mainNavbar"
                    aria-expanded={isOpen}
                    aria-label="Toggle navigation"
                    onClick={() => {
                        setIsOpen(!isOpen);
                        if (isOpen) {
                            closeAllDropdowns();
                        }
                    }}
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Menu */}
                <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="mainNavbar">
                    <ul className="navbar-nav mx-auto">

                        <li className="nav-item">
                            <Link href="/" className="nav-link" onClick={closeAllDropdowns}>
                                Home
                            </Link>
                        </li>

                        {/* Hosting */}
                        <li className="nav-item dropdown position-static hosting-dropdown">
                            <a
                                className="nav-link dropdown-toggle"
                                href="#"
                                data-bs-toggle="dropdown"
                                onClick={(e) => toggleDropdown('hosting', e)}
                            >
                                Hosting
                            </a>
                            <div className="dropdown-menu mega-menu">
                                <div className="container">
                                    <div className="row">
                                        <div className="col-lg-3">
                                            <Link
                                                href="/web-hosting"
                                                className="hosting-card text-decoration-none"
                                                onClick={closeAllDropdowns}
                                            >
                                                <img
                                                    src="/Images/1.png"
                                                    className="hosting-img"
                                                    alt="web Hosting"
                                                />
                                                <h5>Web Hosting</h5>
                                                <p>Perfect hosting for personal and business websites.</p>
                                                <span>Learn More →</span>
                                            </Link>
                                        </div>
                                        <div className="col-lg-3">
                                            <Link
                                                href="/vps-hosting"
                                                className="hosting-card text-decoration-none"
                                                onClick={closeAllDropdowns}
                                            >
                                                <img
                                                    src="/Images/12.png"
                                                    className="hosting-img"
                                                    alt="VPS Hosting"
                                                />
                                                <h5>VPS Hosting</h5>
                                                <p>Dedicated resources with complete server control.</p>
                                                <span>Learn More →</span>
                                            </Link>
                                        </div>
                                        <div className="col-lg-3">
                                            <Link
                                                href="/dedicated-server"
                                                className="hosting-card text-decoration-none"
                                                onClick={closeAllDropdowns}
                                            >
                                                <img
                                                    src="/Images/13.png"
                                                    className="hosting-img"
                                                    alt="Dedicated Server"
                                                />
                                                <h5>Dedicated Server</h5>
                                                <p>Enterprise grade dedicated hosting solution.</p>
                                                <span>Learn More →</span>
                                            </Link>
                                        </div>
                                        <div className="col-lg-3">
                                            <Link
                                                href="/gpu"
                                                className="hosting-card text-decoration-none"
                                                onClick={closeAllDropdowns}
                                            >
                                                <img
                                                    src="/Images/14.png"
                                                    className="hosting-img"
                                                    alt="Cloud Hosting"
                                                />
                                                <h5>Gpu Server</h5>
                                                <p>High performance & infrastructure.</p>
                                                <span>Learn More →</span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </li>

                        {/* Solutions */}
                        <li className="nav-item dropdown solutions-dropdown">
                            <a
                                className="nav-link dropdown-toggle"
                                href="#"
                                data-bs-toggle="dropdown"
                                onClick={(e) => toggleDropdown('solutions', e)}
                            >
                                Solutions
                            </a>
                            <div className="dropdown-menu solutions-menu">
                                <div className="solutions-wrapper">
                                    <div className="solutions-categories">
                                        {loading ? (
                                            <div className="solution-category" style={{ justifyContent: 'center' }}>
                                                Loading...
                                            </div>
                                        ) : solutionsData.length === 0 ? (
                                            <div className="solution-category" style={{ justifyContent: 'center' }}>
                                                No solutions available
                                            </div>
                                        ) : (
                                            solutionsData.map((item) => (
                                                <div
                                                    key={item.id}
                                                    className={`solution-category ${activeCategory === item.id ? 'active' : ''}`}
                                                    onMouseEnter={() => {
                                                        if (window.innerWidth > 991) {
                                                            setActiveCategory(item.id);
                                                        }
                                                    }}
                                                    onClick={() => {
                                                        if (window.innerWidth <= 991) {
                                                            setActiveCategory(activeCategory === item.id ? null : item.id);
                                                        }
                                                    }}
                                                >
                                                    <span 
                                                        className="category-name"
                                                        onClick={(e) => handleCategoryClick(e, item.slug)}
                                                    >
                                                        {item.category}
                                                    </span>
                                                    <span className="arrow">→</span>
                                                </div>
                                            ))
                                        )}
                                    </div>

                                    <div className="solutions-subcategories">
                                        {loading ? (
                                            <div className="subcategory-placeholder">
                                                <p>Loading solutions...</p>
                                            </div>
                                        ) : solutionsData.length === 0 ? (
                                            <div className="subcategory-placeholder">
                                                <p>No solutions available</p>
                                            </div>
                                        ) : activeCategory ? (
                                            <div className="subcategory-list">
                                                <h6 className="subcategory-heading">
                                                    {solutionsData.find(item => item.id === activeCategory)?.category}
                                                </h6>
                                                {solutionsData.find(item => item.id === activeCategory)?.subcategories.map((sub, index) => (
                                                    <Link 
                                                        key={index} 
                                                        href={sub.link} 
                                                        className="subcategory-link"
                                                        onClick={closeAllDropdowns}
                                                    >
                                                        {sub.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="subcategory-placeholder">
                                                <p>Hover or tap a category</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </li>

                        {/* Blog */}
                        <li className="nav-item">
                            <Link href="/blog" className="nav-link" onClick={closeAllDropdowns}>
                                Blog
                            </Link>
                        </li>

                        {/* Support */}
                        <li 
                            className="nav-item support-popup-wrapper"
                            onMouseEnter={handleSupportHover}
                            onMouseLeave={handleSupportLeave}
                        >
                            <a 
                                href="#" 
                                className="nav-link support-link"
                                onClick={handleSupportClick}
                            >
                                Support
                            </a>
                            
                            {showSupportPopup && (
                                <div className="support-popup">
                                    <h2 className="support-title">Get In Touch</h2>
                                    <p className="support-desc">
                                        Discover unique domains, secure hosting services all in one place.
                                    </p>
                                    <h5 className="support-heading">Have any questions?</h5>
                                    <div className="support-contact-box">
                                        <a href={`tel:${contactData.phoneNumbers[0]}`} className="support-phone" onClick={closeAllDropdowns}>
                                            {contactData.phoneNumbers[0]}
                                        </a>
                                        <a href={`mailto:${contactData.emails[0]}`} className="support-email" onClick={closeAllDropdowns}>
                                            {contactData.emails[0]}
                                        </a>
                                    </div>
                                    <button className="support-live-btn" onClick={handleWhatsAppClick}>
                                        <i className="bi bi-chat-dots"></i>
                                        Live Chat
                                    </button>
                                    <div className="support-contact-footer">
                                        <h5>Feel free to contact with us</h5>
                                        <Link href="/contact" className="support-contact-page" onClick={closeAllDropdowns}>
                                            Contact us
                                            <i className="bi bi-arrow-up-right"></i>
                                        </Link>
                                    </div>
                                    <div className="support-social">
                                        <span>Get Connected</span>
                                        <div className="support-icons">
                                            <a href="#" onClick={closeAllDropdowns}><i className="bi bi-facebook"></i></a>
                                            <a href="#" onClick={closeAllDropdowns}><i className="bi bi-pinterest"></i></a>
                                            <a href="#" onClick={closeAllDropdowns}><i className="bi bi-github"></i></a>
                                            <a href="#" onClick={closeAllDropdowns}><i className="bi bi-youtube"></i></a>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </li>

                        {/* Contact */}
                        <li className="nav-item">
                            <Link href="/contact" className="nav-link" onClick={closeAllDropdowns}>
                                Contact
                            </Link>
                        </li>

                    </ul>

                    {/* Right Side - Cart + User Profile */}
                    <div className="navbar-right">
                        {/* Cart Icon with Count */}
                        <Link href="/cart" className="cart-icon" onClick={closeAllDropdowns}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="9" cy="21" r="1"></circle>
                                <circle cx="20" cy="21" r="1"></circle>
                                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                            </svg>
                            {cartCount > 0 && (
                                <span className="cart-badge">{cartCount}</span>
                            )}
                        </Link>

                        {/* User Profile / Login */}
                        {user ? (
                            <div className="user-profile-wrapper" ref={dropdownRef}>
                                <button 
                                    className="user-profile-btn"
                                    onClick={handleUserIconClick}
                                >
                                    <div className="user-avatar">
                                        {user.firstname?.[0]}{user.lastname?.[0]}
                                    </div>
                                    <span className="user-name">{user.firstname} {user.lastname}</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="6 9 12 15 18 9"></polyline>
                                    </svg>
                                </button>

                                {showUserDropdown && (
                                    <div className="user-dropdown">
                                        <div className="user-dropdown-header">
                                            <div className="user-dropdown-avatar">
                                                {user.firstname?.[0]}{user.lastname?.[0]}
                                            </div>
                                            <div className="user-dropdown-info">
                                                <div className="user-dropdown-name">{user.firstname} {user.lastname}</div>
                                                <div className="user-dropdown-email">{user.email}</div>
                                            </div>
                                        </div>
                                        <div className="user-dropdown-divider"></div>
                                        {profileMenuItems.map((item, index) => (
                                            <div key={index}>
                                                {item.action ? (
                                                    <button 
                                                        className="user-dropdown-item"
                                                        onClick={() => {
                                                            item.action();
                                                            closeAllDropdowns();
                                                        }}
                                                    >
                                                        <span className="user-dropdown-icon">{item.icon}</span>
                                                        {item.label}
                                                    </button>
                                                ) : (
                                                    <Link 
                                                        href={item.href} 
                                                        className="user-dropdown-item"
                                                        onClick={closeAllDropdowns}
                                                    >
                                                        <span className="user-dropdown-icon">{item.icon}</span>
                                                        {item.label}
                                                    </Link>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <button className="client-btn" onClick={handleLogin}>
                                Login
                            </button>
                        )}
                    </div>
                </div>

            </div>
        </nav>

        {/* Change Password Modal */}
        <ChangePasswordModal 
            isOpen={showChangePasswordModal} 
            onClose={() => setShowChangePasswordModal(false)} 
        />
        </>
    );
}