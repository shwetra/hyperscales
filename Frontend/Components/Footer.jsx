"use client";

import Link from "next/link";
import Image from "next/image";
import "./Footer.css";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const services = [
        { name: "Web Hosting", link: "/web-hosting" },
        { name: "Dedicated Server", link: "/dedicated-server" },
        { name: "VPS", link: "/vps" },
        // { name: "Cloud", link: "/cloud" },
        { name: "Blog", link: "/blog" },
        // { name: "CDN", link: "/cdn" },
        // { name: "Colocation", link: "/colocation" },
        { name: "GPU Cloud", link: "/gpu" }
    ];

    const company = [
        { name: "Privacy Policy", link: "/privacy-policy" },
        { name: "Terms and Conditions", link: "/terms-and-conditions" },
        // { name: "Sitemap", link: "/sitemap" },
        // { name: "About Us", link: "/about-us" },
        { name: "Abuse Handling", link: "/abuse-handling" },
        // { name: "Multi-CDN", link: "/multi-cdn" },
        { name: "Cancellation Refund Policy", link: "/terms-and-conditions" },
        { name: "Register", link: "/auth" }
    ];

    const socialLinks = [
        { name: "LinkedIn", icon: "bi bi-linkedin", link: "https://www.linkedin.com/company/hyperscale-relabel-hosting" },
        { name: "Facebook", icon: "bi bi-facebook", link: "https://www.facebook.com/hyperscalerelabelhosting/" },
        { name: "Instagram", icon: "bi bi-instagram", link: "https://www.instagram.com/hyperscale_relabel_hosting/" }
    ];

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Logo and Description Column */}
                    <div className="footer-col footer-brand-col">
                        <div className="footer-logo">
                            <Image
                                src="/Images/logo.png"
                                alt="HYPERSCALE RELABEL HOSTING"
                                width={160}
                                height={50}
                                className="footer-logo-img"
                            />
                        </div>
                        <p className="footer-description">
Hyperscale is a web hosting management. It provides an all-in-one solution for automating various aspects of a web hosting. Overall, Hyperscale is a comprehensive solution for automating and streamlining the operations of a web hosting.                        </p>
                        <div className="footer-social">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.link}
                                    className="footer-social-link"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.name}
                                >
                                    <i className={social.icon}></i>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Services Column */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Services</h4>
                        <ul className="footer-links">
                            {services.map((service, index) => (
                                <li key={index}>
                                    <Link href={service.link} className="footer-link">
                                        {service.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Company</h4>
                        <ul className="footer-links">
                            {company.map((item, index) => (
                                <li key={index}>
                                    <Link href={item.link} className="footer-link">
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Address Column */}
                    <div className="footer-col footer-address-col">
                        <h4 className="footer-heading">Address</h4>
                        <div className="address-wrapper">
                            <div className="address-item">
                                <i className="bi bi-geo-alt"></i>
                                <div>
                                    <strong>Noida Office:</strong>
                                    <p>A100, A Block, Sector 58, Noida, Uttar Pradesh 201309</p>
                                </div>
                            </div>
                            <div className="address-item">
                                <i className="bi bi-geo-alt"></i>
                                <div>
                                    <strong>Delhi Office:</strong>
                                    <p>30/475-476 F/F, TRILOK PURI, PATPARGANJ VILLAGE, NEW DELHI-110091, INDIA</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="footer-bottom">
                    <div className="footer-divider"></div>
                    <div className="footer-bottom-content">
                        <span className="footer-company-name">HYPERSCALE RELABEL HOSTING PVT LTD</span>
                        <span className="footer-copyright">© {currentYear}. All Rights Reserved</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}