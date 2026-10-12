"use client";
import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Partner.css';
import Link from 'next/link';

const PartnerSection = () => {
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 0);

  const API_URL = 'https://prodapi.hyperscales.in/api/partners';

  const getImageUrl = (url) => {
    if (!url) return '';
    return url.replace(
      'https://hyperscale.19151efede655027160dc182.r2.cloudflarestorage.com',
      'https://images.hyperscales.in'
    );
  };

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_URL}/active`);
        const data = await response.json();
        if (data.success) {
          const transformedPartners = data.data
            .map(partner => ({
              ...partner,
              image: getImageUrl(partner.image)
            }))
            .slice(0, 9); // Get first 9 partners
          setPartners(transformedPartners);
        } else {
          setError('Failed to load partners');
        }
      } catch (err) {
        setError('Error loading partners: ' + err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchPartners();
  }, []);

  // Get layout based on screen size
  const getLayout = () => {
    if (windowWidth >= 992) {
      return {
        topRow: 4,
        bottomRow: 5,
        columns: 5
      };
    } else if (windowWidth >= 576) {
      return {
        topRow: Math.ceil(partners.length / 2),
        bottomRow: Math.floor(partners.length / 2),
        columns: Math.ceil(partners.length / 2)
      };
    } else {
      return {
        topRow: Math.ceil(partners.length / 2),
        bottomRow: Math.floor(partners.length / 2),
        columns: 2
      };
    }
  };

  const layout = getLayout();
  const topPartners = partners.slice(0, layout.topRow);
  const bottomPartners = partners.slice(layout.topRow);

  // For mobile: show all partners in 2-column grid
  const isMobile = windowWidth < 576;

  if (loading) {
    return (
      <div className="partner-loading">
        <div className="spinner">
          <div className="spinner-circle"></div>
        </div>
        <p>Loading partners...</p>
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger m-3">{error}</div>;
  }

  if (partners.length === 0) {
    return <div className="alert alert-info m-3">No partners available</div>;
  }

  return (
    <section className="partner-section">
      <div className="container">
        {/* Section Header */}
        <div className="partner-header">
          <span className="partner-badge">✦ Trusted Partners</span>
          {/* <h2 className="partner-title">
            Our <span>Global</span> Network
          </h2>
          <p className="partner-subtitle">
            Partnering with industry leaders to deliver excellence
          </p> */}
        </div>

        {/* Partners Grid */}
        <div className="partner-grid-wrapper">
          {/* Desktop/Tablet Grid */}
          <div className="partner-grid-desktop">
            {/* Top Row */}
            <div className="partner-row top-row">
              {topPartners.map((partner, index) => (
                <div 
                  key={partner.id}
                  className="partner-card"
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  <div className="partner-card-inner">
                    <div className="partner-logo-container">
                      <img
                        src={partner.image}
                        alt={partner.alt || partner.name}
                        className="partner-logo"
                        loading="lazy"
                        onError={(e) => {
                          e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="120" height="80" viewBox="0 0 120 80"%3E%3Crect width="120" height="80" fill="%23f3f4f6"/%3E%3Ctext x="60" y="45" font-family="Arial" font-size="12" fill="%239ca3af" text-anchor="middle"%3ENo Logo%3C/text%3E%3C/svg%3E';
                        }}
                      />
                    </div>
                    {partner.website && (
                      <a 
                        href={partner.website} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="partner-overlay"
                        title={`Visit ${partner.name}`}
                      >
                        <span className="overlay-icon">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Row */}
            <div className="partner-row bottom-row">
              {bottomPartners.map((partner, index) => (
                <div 
                  key={partner.id}
                  className="partner-card"
                  style={{ animationDelay: `${(topPartners.length + index) * 0.08}s` }}
                >
                  <div className="partner-card-inner">
                    <div className="partner-logo-container">
                      <img
                        src={partner.image}
                        alt={partner.alt || partner.name}
                        className="partner-logo"
                        loading="lazy"
                        onError={(e) => {
                          e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="120" height="80" viewBox="0 0 120 80"%3E%3Crect width="120" height="80" fill="%23f3f4f6"/%3E%3Ctext x="60" y="45" font-family="Arial" font-size="12" fill="%239ca3af" text-anchor="middle"%3ENo Logo%3C/text%3E%3C/svg%3E';
                        }}
                      />
                    </div>
                    {partner.website && (
                      <a 
                        href={partner.website} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="partner-overlay"
                        title={`Visit ${partner.name}`}
                      >
                        <span className="overlay-icon">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Grid - Always visible on mobile */}
          <div className="partner-grid-mobile">
            {partners.slice(0, 8).map((partner, index) => (
              <div 
                key={partner.id}
                className="partner-card"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="partner-card-inner">
                  <div className="partner-logo-container">
                    <img
                      src={partner.image}
                      alt={partner.alt || partner.name}
                      className="partner-logo"
                      loading="lazy"
                      onError={(e) => {
                        e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="120" height="80" viewBox="0 0 120 80"%3E%3Crect width="120" height="80" fill="%23f3f4f6"/%3E%3Ctext x="60" y="45" font-family="Arial" font-size="12" fill="%239ca3af" text-anchor="middle"%3ENo Logo%3C/text%3E%3C/svg%3E';
                      }}
                    />
                  </div>
                  {partner.website && (
                    <a 
                      href={partner.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="partner-overlay"
                      title={`Visit ${partner.name}`}
                    >
                      <span className="overlay-icon">↗</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View All Button */}
        <div className="partner-view-all">
          <Link href="/our-partners" className="view-all-btn">
            View All Partners
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PartnerSection;