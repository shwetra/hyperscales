// "use client";

// import Link from "next/link";
// import { useState, useEffect } from "react";
// import "../../CSS/Contact.css";
// import toast, { Toaster } from 'react-hot-toast';
// import axios from 'axios';
// import LoadingPage from "../../Components/LoadingPage";

// export default function Contact() {
//     // State for contact page data with safe defaults
//     const [contactData, setContactData] = useState({
//         pageTitle: "Contact Us",
//         pageSubtitle: "Get In Touch",
//         pageDescription: "We provide reliable, secure, and high-performance hosting solutions tailored to your needs, ensuring fast, scalable, and hassle-free online experiences.",
//         emails: [],
//         phoneNumbers: [],
//         addresses: [],
//         socialLinks: [],
//         formTitle: "Submit Message",
//         formSubmitButtonText: "Send Message",
//         formSuccessMessage: "Thank you for your message! We'll get back to you soon."
//     });
    
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);

//     // Form state
//     const [formData, setFormData] = useState({
//         name: "",
//         email: "",
//         phone: "",
//         subject: "",
//         message: ""
//     });

//     const [isSubmitting, setIsSubmitting] = useState(false);

//     const API_URL = "https://prodapi.hyperscales.in/api/contact";

//     // Helper function to safely parse JSON strings or return array
//     const safeParseJSON = (value, fallback = []) => {
//         if (Array.isArray(value)) {
//             return value;
//         }
//         if (typeof value === 'string') {
//             try {
//                 const parsed = JSON.parse(value);
//                 return Array.isArray(parsed) ? parsed : fallback;
//             } catch (e) {
//                 // If it's a comma-separated string, split it
//                 if (value.includes(',')) {
//                     return value.split(',').map(item => item.trim());
//                 }
//                 return fallback;
//             }
//         }
//         return fallback;
//     };

//     // Fetch contact page data
//     useEffect(() => {
//         const fetchContactData = async () => {
//             try {
//                 setLoading(true);
//                 const response = await axios.get(`${API_URL}/page`);
//                 console.log("API Response:", response?.data);
                
//                 if (response?.data?.success && response?.data?.data) {
//                     const apiData = response.data.data;
//                     console.log("Raw API Data:", apiData);
                    
//                     // Parse JSON strings into arrays
//                     const data = {
//                         ...apiData,
//                         emails: safeParseJSON(apiData.emails, []),
//                         phoneNumbers: safeParseJSON(apiData.phoneNumbers, []),
//                         addresses: safeParseJSON(apiData.addresses, []),
//                         socialLinks: safeParseJSON(apiData.socialLinks, []),
//                     };
                    
//                     console.log("Parsed Data:", data);
                    
//                     setContactData(prev => ({
//                         ...prev,
//                         ...data,
//                     }));
//                 } else {
//                     setError("Failed to load contact data");
//                     toast.error("Failed to load contact data");
//                 }
//             } catch (err) {
//                 console.error("Error fetching contact data:", err);
//                 setError("Error loading contact data");
//                 toast.error("Error loading contact data");
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchContactData();
//     }, []);

//     // Handle input changes
//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData(prev => ({
//             ...prev,
//             [name]: value
//         }));
//     };

//     // Handle form submit
//     const handleSubmit = async (e) => {
//         e.preventDefault();
        
//         // Validate required fields
//         const { name, email, subject, message } = formData;
//         if (!name || !email || !subject || !message) {
//             toast.error("Please fill in all required fields");
//             return;
//         }

//         setIsSubmitting(true);

//         try {
//             const response = await axios.post(`${API_URL}/submit`, formData, {
//                 headers: {
//                     'Content-Type': 'application/json',
//                 }
//             });

//             console.log("Submit Response:", response?.data);

//             if (response?.data?.success) {
//                 toast.success(response.data.message || contactData.formSuccessMessage || "Message sent successfully!");
                
//                 // Reset form
//                 setFormData({
//                     name: "",
//                     email: "",
//                     phone: "",
//                     subject: "",
//                     message: ""
//                 });
//             } else {
//                 toast.error(response?.data?.message || "Failed to send message");
//             }
//         } catch (error) {
//             console.error("Error submitting form:", error);
//             toast.error(error?.response?.data?.message || "Failed to send message. Please try again.");
//         } finally {
//             setIsSubmitting(false);
//         }
//     };

//     if (loading) {
//         return <LoadingPage />;
//     }

//     if (error) {
//         return (
//             <div className="contact-page">
//                 <div className="contact-error">
//                     <p>{error}</p>
//                     <button onClick={() => window.location.reload()}>Retry</button>
//                 </div>
//             </div>
//         );
//     }

//     // Safe access with fallbacks - ensure we have arrays
//     const emails = Array.isArray(contactData?.emails) ? contactData.emails : [];
//     const phoneNumbers = Array.isArray(contactData?.phoneNumbers) ? contactData.phoneNumbers : [];
//     const addresses = Array.isArray(contactData?.addresses) ? contactData.addresses : [];
//     const socialLinks = Array.isArray(contactData?.socialLinks) ? contactData.socialLinks : [];

//     console.log("Rendering with:", { emails, phoneNumbers, addresses, socialLinks });

//     return (
//         <div className="contact-page">
//             <Toaster 
//                 position="top-right"
//                 toastOptions={{
//                     duration: 4000,
//                     style: {
//                         background: '#fff',
//                         color: '#333',
//                         boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
//                         borderRadius: '8px',
//                         padding: '16px 20px',
//                     },
//                     success: {
//                         iconTheme: {
//                             primary: '#28a745',
//                             secondary: '#fff',
//                         },
//                     },
//                     error: {
//                         iconTheme: {
//                             primary: '#dc3545',
//                             secondary: '#fff',
//                         },
//                     },
//                 }}
//             />

//             {/* Breadcrumb */}
//             <div className="contact-breadcrumb">
//                 <div className="container">
//                     <span>Home // Contact</span>
//                 </div>
//             </div>

//             {/* Main Content */}
//             <div className="contact-main">
//                 <div className="container">
//                     {/* Header */}
//                     <div className="contact-header">
//                         {/* <h1>{contactData?.pageTitle || "Contact Us"}</h1> */}
//                         <h2>{contactData?.pageSubtitle || "Get In Touch"}</h2>
//                     </div>

//                     <div className="contact-grid">
//                         {/* Left Column - Contact Info */}
//                         <div className="contact-info">
//                             <h3 className="contact-title">Contact</h3>
                            
//                             <p className="contact-description">
//                                 {contactData?.pageDescription || "We provide reliable, secure, and high-performance hosting solutions tailored to your needs, ensuring fast, scalable, and hassle-free online experiences."}
//                             </p>

//                             {/* Email Section */}
//                             {emails.length > 0 && (
//                                 <div className="contact-section">
//                                     <div className="section-header">
//                                         <i className="bi bi-envelope-fill section-icon"></i>
//                                         <h4 className="section-title">Email Us</h4>
//                                     </div>
//                                     <div className="contact-items">
//                                         {emails.map((email, index) => (
//                                             <div key={index} className="contact-item">
//                                                 <span className="contact-icon">✉</span>
//                                                 <a 
//                                                     href={`mailto:${email}`} 
//                                                     className="contact-link"
//                                                 >
//                                                     {email}
//                                                 </a>
//                                             </div>
//                                         ))}
//                                     </div>
//                                 </div>
//                             )}

//                             {/* Phone Section */}
//                             {phoneNumbers.length > 0 && (
//                                 <div className="contact-section">
//                                     <div className="section-header">
//                                         <i className="bi bi-telephone-fill section-icon"></i>
//                                         <h4 className="section-title">Call Us</h4>
//                                     </div>
//                                     <div className="contact-items">
//                                         {phoneNumbers.map((phone, index) => (
//                                             <div key={index} className="contact-item">
//                                                 <span className="contact-icon">📞</span>
//                                                 <a 
//                                                     href={`tel:${phone}`} 
//                                                     className="contact-link"
//                                                 >
//                                                     {phone}
//                                                 </a>
//                                             </div>
//                                         ))}
//                                     </div>
//                                 </div>
//                             )}

//                             {/* Address Section */}
//                             {addresses.length > 0 && (
//                                 <div className="contact-section">
//                                     <div className="section-header">
//                                         <i className="bi bi-geo-alt-fill section-icon"></i>
//                                         <h4 className="section-title">Visit Us</h4>
//                                     </div>
//                                     <div className="contact-items">
//                                         {addresses.map((address, index) => (
//                                             <div key={index} className="contact-item">
//                                                 <span className="contact-icon">📍</span>
//                                                 <span className="contact-text">{address}</span>
//                                             </div>
//                                         ))}
//                                     </div>
//                                 </div>
//                             )}

//                             {/* Social Links */}
//                             {socialLinks.length > 0 && (
//                                 <div className="contact-social">
//                                     <h4 className="social-title">Get Connected</h4>
//                                     <div className="social-icons">
//                                         {socialLinks.map((social, index) => (
//                                             <a 
//                                                 key={index}
//                                                 href={social.url}
//                                                 target="_blank"
//                                                 rel="noopener noreferrer"
//                                                 className="social-icon"
//                                                 aria-label={social.name}
//                                             >
//                                                 <i className={social.icon}></i>
//                                             </a>
//                                         ))}
//                                     </div>
//                                 </div>
//                             )}
//                         </div>

//                         {/* Right Column - Contact Form */}
//                         <div className="contact-form-wrapper">
//                             <h3 className="form-title">{contactData?.formTitle || "Submit Message"}</h3>

//                             <form onSubmit={handleSubmit} className="contact-form">
//                                 <div className="form-group">
//                                     <label htmlFor="name">Your Name <span className="required">*</span></label>
//                                     <input
//                                         type="text"
//                                         id="name"
//                                         name="name"
//                                         value={formData.name}
//                                         onChange={handleChange}
//                                         required
//                                         placeholder="John Doe"
//                                         className="form-input"
//                                         disabled={isSubmitting}
//                                     />
//                                 </div>

//                                 <div className="form-group">
//                                     <label htmlFor="email">Your Email <span className="required">*</span></label>
//                                     <input
//                                         type="email"
//                                         id="email"
//                                         name="email"
//                                         value={formData.email}
//                                         onChange={handleChange}
//                                         required
//                                         placeholder="john@example.com"
//                                         className="form-input"
//                                         disabled={isSubmitting}
//                                     />
//                                 </div>

//                                 <div className="form-group">
//                                     <label htmlFor="phone">Phone Number</label>
//                                     <input
//                                         type="tel"
//                                         id="phone"
//                                         name="phone"
//                                         value={formData.phone}
//                                         onChange={handleChange}
//                                         placeholder="+1 (555) 000-0000"
//                                         className="form-input"
//                                         disabled={isSubmitting}
//                                     />
//                                 </div>

//                                 <div className="form-group">
//                                     <label htmlFor="subject">Subject <span className="required">*</span></label>
//                                     <input
//                                         type="text"
//                                         id="subject"
//                                         name="subject"
//                                         value={formData.subject}
//                                         onChange={handleChange}
//                                         required
//                                         placeholder="How can we help?"
//                                         className="form-input"
//                                         disabled={isSubmitting}
//                                     />
//                                 </div>

//                                 <div className="form-group">
//                                     <label htmlFor="message">Message <span className="required">*</span></label>
//                                     <textarea
//                                         id="message"
//                                         name="message"
//                                         value={formData.message}
//                                         onChange={handleChange}
//                                         required
//                                         rows={5}
//                                         placeholder="Write your message here..."
//                                         className="form-textarea"
//                                         disabled={isSubmitting}
//                                     />
//                                 </div>

//                                 <button 
//                                     type="submit" 
//                                     className="submit-btn"
//                                     disabled={isSubmitting}
//                                 >
//                                     {isSubmitting ? (
//                                         <>
//                                             <span className="spinner-small"></span>
//                                             Sending...
//                                         </>
//                                     ) : (
//                                         contactData?.formSubmitButtonText || "Send Message"
//                                     )}
//                                 </button>
//                             </form>
//                         </div>
//                     </div>
                    
//                 </div>

// <div className="map-container">
//   <iframe
//     src="https://www.google.com/maps?q=Hyperscale%20Relabel%20Hosting&output=embed"
//     width="100%"
//     height="450"
//     style={{ border: 0 }}
//     allowFullScreen=""
//     loading="lazy"
//     referrerPolicy="no-referrer-when-downgrade"
//     title="Hyperscale Relabel Hosting"
//   ></iframe>
// </div>   
//             </div>

    
//  </div>
//     );
// }














"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import "../../CSS/Contact.css";
import toast, { Toaster } from 'react-hot-toast';
import axios from 'axios';
import LoadingPage from "../../Components/LoadingPage";

export default function Contact() {
    // State for contact page data with safe defaults
    const [contactData, setContactData] = useState({
        pageTitle: "Contact Us",
        pageSubtitle: "Get In Touch",
        pageDescription: "We provide reliable, secure, and high-performance hosting solutions tailored to your needs, ensuring fast, scalable, and hassle-free online experiences.",
        emails: [],
        phoneNumbers: [],
        addresses: [],
        socialLinks: [],
        formTitle: "Submit Message",
        formSubmitButtonText: "Send Message",
        formSuccessMessage: "Thank you for your message! We'll get back to you soon."
    });
    
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Form state
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const API_URL = "https://prodapi.hyperscales.in/api/contact";

    // Helper function to safely parse JSON strings or return array
    const safeParseJSON = (value, fallback = []) => {
        if (Array.isArray(value)) {
            return value;
        }
        if (typeof value === 'string') {
            try {
                const parsed = JSON.parse(value);
                return Array.isArray(parsed) ? parsed : fallback;
            } catch (e) {
                // If it's a comma-separated string, split it
                if (value.includes(',')) {
                    return value.split(',').map(item => item.trim());
                }
                return fallback;
            }
        }
        return fallback;
    };

    // Fetch contact page data
    useEffect(() => {
        const fetchContactData = async () => {
            try {
                setLoading(true);
                const response = await axios.get(`${API_URL}/page`);
                console.log("API Response:", response?.data);
                
                if (response?.data?.success && response?.data?.data) {
                    const apiData = response.data.data;
                    console.log("Raw API Data:", apiData);
                    
                    // Parse JSON strings into arrays
                    const data = {
                        ...apiData,
                        emails: safeParseJSON(apiData.emails, []),
                        phoneNumbers: safeParseJSON(apiData.phoneNumbers, []),
                        addresses: safeParseJSON(apiData.addresses, []),
                        socialLinks: safeParseJSON(apiData.socialLinks, []),
                    };
                    
                    console.log("Parsed Data:", data);
                    
                    setContactData(prev => ({
                        ...prev,
                        ...data,
                    }));
                } else {
                    setError("Failed to load contact data");
                    toast.error("Failed to load contact data");
                }
            } catch (err) {
                console.error("Error fetching contact data:", err);
                setError("Error loading contact data");
                toast.error("Error loading contact data");
            } finally {
                setLoading(false);
            }
        };

        fetchContactData();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle form submit
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Validate required fields
        const { name, email, subject, message } = formData;
        if (!name || !email || !subject || !message) {
            toast.error("Please fill in all required fields");
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await axios.post(`${API_URL}/submit`, formData, {
                headers: {
                    'Content-Type': 'application/json',
                }
            });

            console.log("Submit Response:", response?.data);

            if (response?.data?.success) {
                toast.success(response.data.message || contactData.formSuccessMessage || "Message sent successfully!");
                
                // Reset form
                setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    subject: "",
                    message: ""
                });
            } else {
                toast.error(response?.data?.message || "Failed to send message");
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            toast.error(error?.response?.data?.message || "Failed to send message. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (loading) {
        return <LoadingPage />;
    }

    if (error) {
        return (
            <div className="contact-page">
                <div className="contact-error">
                    <p>{error}</p>
                    <button onClick={() => window.location.reload()}>Retry</button>
                </div>
            </div>
        );
    }

    // Safe access with fallbacks - ensure we have arrays
    const emails = Array.isArray(contactData?.emails) ? contactData.emails : [];
    const phoneNumbers = Array.isArray(contactData?.phoneNumbers) ? contactData.phoneNumbers : [];
    const addresses = Array.isArray(contactData?.addresses) ? contactData.addresses : [];
    const socialLinks = Array.isArray(contactData?.socialLinks) ? contactData.socialLinks : [];

    console.log("Rendering with:", { emails, phoneNumbers, addresses, socialLinks });

    // ✅ FIX: Map API icon names → Bootstrap Icons classes
    const getSocialIconClass = (name) => {
        if (!name) return "bi bi-link-45deg";

        // If API already returns a full Bootstrap Icons class, use it as-is
        if (typeof name === "string" && name.trim().startsWith("bi ")) {
            return name.trim();
        }

        const key = String(name).toLowerCase().trim();
        const map = {
            facebook:  "bi bi-facebook",
            instagram: "bi bi-instagram",
            linkedin:  "bi bi-linkedin",
            twitter:   "bi bi-twitter-x",
            x:         "bi bi-twitter-x",
            pinterest: "bi bi-pinterest",
            youtube:   "bi bi-youtube",
            github:    "bi bi-github",
            whatsapp:  "bi bi-whatsapp",
            telegram:  "bi bi-telegram",
            reddit:    "bi bi-reddit",
            tiktok:    "bi bi-tiktok",
            snapchat:  "bi bi-snapchat",
            discord:   "bi bi-discord",
            medium:    "bi bi-medium",
            dribbble:  "bi bi-dribbble",
            behance:   "bi bi-behance",
        };
        return map[key] || "bi bi-link-45deg";
    };

    return (
        <div className="contact-page">
            <Toaster 
                position="top-right"
                toastOptions={{
                    duration: 4000,
                    style: {
                        background: '#fff',
                        color: '#333',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        borderRadius: '8px',
                        padding: '16px 20px',
                    },
                    success: {
                        iconTheme: {
                            primary: '#28a745',
                            secondary: '#fff',
                        },
                    },
                    error: {
                        iconTheme: {
                            primary: '#dc3545',
                            secondary: '#fff',
                        },
                    },
                }}
            />

            {/* Breadcrumb */}
            <div className="contact-breadcrumb">
                <div className="container">
                    <span>Home // Contact</span>
                </div>
            </div>

            {/* Main Content */}
            <div className="contact-main">
                <div className="container">
                    {/* Header */}
                    <div className="contact-header">
                        {/* <h1>{contactData?.pageTitle || "Contact Us"}</h1> */}
                        <h2>{contactData?.pageSubtitle || "Get In Touch"}</h2>
                    </div>

                    <div className="contact-grid">
                        {/* Left Column - Contact Info */}
                        <div className="contact-info">
                            <h3 className="contact-title">Contact</h3>
                            
                            <p className="contact-description">
                                {contactData?.pageDescription || "We provide reliable, secure, and high-performance hosting solutions tailored to your needs, ensuring fast, scalable, and hassle-free online experiences."}
                            </p>

                            {/* Email Section */}
                            {emails.length > 0 && (
                                <div className="contact-section">
                                    <div className="section-header">
                                        <i className="bi bi-envelope-fill section-icon"></i>
                                        <h4 className="section-title">Email Us</h4>
                                    </div>
                                    <div className="contact-items">
                                        {emails.map((email, index) => (
                                            <div key={index} className="contact-item">
                                                <span className="contact-icon">✉</span>
                                                <a 
                                                    href={`mailto:${email}`} 
                                                    className="contact-link"
                                                >
                                                    {email}
                                                </a>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Phone Section */}
                            {phoneNumbers.length > 0 && (
                                <div className="contact-section">
                                    <div className="section-header">
                                        <i className="bi bi-telephone-fill section-icon"></i>
                                        <h4 className="section-title">Call Us</h4>
                                    </div>
                                    <div className="contact-items">
                                        {phoneNumbers.map((phone, index) => (
                                            <div key={index} className="contact-item">
                                                <span className="contact-icon">📞</span>
                                                <a 
                                                    href={`tel:${phone}`} 
                                                    className="contact-link"
                                                >
                                                    {phone}
                                                </a>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Address Section */}
                            {addresses.length > 0 && (
                                <div className="contact-section">
                                    <div className="section-header">
                                        <i className="bi bi-geo-alt-fill section-icon"></i>
                                        <h4 className="section-title">Visit Us</h4>
                                    </div>
                                    <div className="contact-items">
                                        {addresses.map((address, index) => (
                                            <div key={index} className="contact-item">
                                                <span className="contact-icon">📍</span>
                                                <span className="contact-text">{address}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Social Links */}
                            {socialLinks.length > 0 && (
                                <div className="contact-social">
                                    <h4 className="social-title">Get Connected</h4>
                                    <div className="social-icons">
                                        {socialLinks.map((social, index) => (
                                            <a 
                                                key={index}
                                                href={social.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="social-icon"
                                                aria-label={social.name}
                                            >
                                                <i className={getSocialIconClass(social.name || social.icon)}></i>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Right Column - Contact Form */}
                        <div className="contact-form-wrapper">
                            <h3 className="form-title">{contactData?.formTitle || "Submit Message"}</h3>

                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="form-group">
                                    <label htmlFor="name">Your Name <span className="required">*</span></label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="John Doe"
                                        className="form-input"
                                        disabled={isSubmitting}
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Your Email <span className="required">*</span></label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="john@example.com"
                                        className="form-input"
                                        disabled={isSubmitting}
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="phone">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+1 (555) 000-0000"
                                        className="form-input"
                                        disabled={isSubmitting}
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="subject">Subject <span className="required">*</span></label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        placeholder="How can we help?"
                                        className="form-input"
                                        disabled={isSubmitting}
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message">Message <span className="required">*</span></label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={5}
                                        placeholder="Write your message here..."
                                        className="form-textarea"
                                        disabled={isSubmitting}
                                    />
                                </div>

                                <button 
                                    type="submit" 
                                    className="submit-btn"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <span className="spinner-small"></span>
                                            Sending...
                                        </>
                                    ) : (
                                        contactData?.formSubmitButtonText || "Send Message"
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                    
                </div>

                <div className="map-container">
                    <iframe
                        src="https://www.google.com/maps?q=Hyperscale%20Relabel%20Hosting&output=embed"
                        width="100%"
                        height="450"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Hyperscale Relabel Hosting"
                    ></iframe>
                </div>   
            </div>
        </div>
    );
}