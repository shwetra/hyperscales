"use client"
import React, { useState, useEffect, useRef } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import LoadingPage from './LoadingPage';

const HomeBanner = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 0);

  const getImageUrl = (url) => {
    if (!url) return '';
    return url.replace(
      'https://hyperscale.19151efede655027160dc182.r2.cloudflarestorage.com',
      'https://images.hyperscales.in'
    );
  };

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Get banner height based on screen size
  const getBannerHeight = () => {
    if (windowWidth >= 1200) return '600px';  // Desktop large
    if (windowWidth >= 992) return '500px';   // Desktop
    if (windowWidth >= 768) return '400px';   // Tablet
    if (windowWidth >= 576) return '2500px';   // Mobile landscape
    return '220px';                            // Mobile portrait
  };

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const response = await fetch('https://prodapi.hyperscales.in/api/banners/active');
        const data = await response.json();
        if (data.success) {
          const transformedBanners = data.data.map(banner => ({
            ...banner,
            image: getImageUrl(banner.image)
          }));
          setBanners(transformedBanners);
        } else {
          setError('Failed to load banners');
        }
      } catch (err) {
        setError('Error loading banners: ' + err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBanners();
  }, []);

  // Auto-slide every 5 seconds
  useEffect(() => {
    if (banners.length > 0) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
      }, 5000);
    }
    return () => clearInterval(intervalRef.current);
  }, [banners.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
    }, 5000);
  };

  if (loading) {
    return (
      <LoadingPage/>
    );
  }

  if (error) {
    return <div className="alert alert-danger m-3">{error}</div>;
  }

  if (banners.length === 0) {
    return <div className="alert alert-info m-3">No banners available</div>;
  }

  const bannerHeight = getBannerHeight();

  return (
    <div className="container-fluid px-0 position-relative" style={{ maxWidth: '100%', overflow: 'hidden' }}>
      {/* Slides Container */}
      <div 
        className="position-relative" 
        style={{ 
          height: bannerHeight,
          overflow: 'hidden',
          backgroundColor: '#f8f9fa'
        }}
      >
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className="position-absolute w-100"
            style={{
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              opacity: currentIndex === index ? 1 : 0,
              transition: 'opacity 0.8s ease-in-out',
              height: '100%',
              zIndex: currentIndex === index ? 2 : 1
            }}
          >
            <img
              src={banner.image}
              alt={banner.alt || 'Banner'}
              style={{
                width: '100%',
                height: '100%',
                // objectFit: 'cover',
                display: 'block'
              }}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/1200x600?text=Image+Not+Found';
              }}
            />
            {/* Caption */}
            {/* <div
              className="position-absolute text-white text-center"
              style={{
                bottom: windowWidth >= 768 ? '40px' : '20px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'rgba(0,0,0,0.6)',
                padding: windowWidth >= 768 ? '20px 40px' : '10px 20px',
                borderRadius: '10px',
                width: windowWidth >= 768 ? '80%' : '90%',
                maxWidth: '600px',
                zIndex: 3
              }}
            >
              <h3 style={{ 
                fontSize: windowWidth >= 768 ? '1.8rem' : '1.2rem',
                marginBottom: windowWidth >= 768 ? '10px' : '5px',
                fontWeight: '600'
              }}>
                {banner.alt || 'Banner'}
              </h3>
              <p className="mb-0" style={{ 
                fontSize: windowWidth >= 768 ? '1rem' : '0.8rem',
                opacity: 0.9
              }}>
                Slide {index + 1} of {banners.length}
              </p>
            </div> */}
          </div>
        ))}
      </div>

      {/* Indicators */}
      <div 
        className="position-absolute d-flex justify-content-center gap-2" 
        style={{ 
          bottom: windowWidth >= 768 ? '20px' : '15px', 
          left: '50%', 
          transform: 'translateX(-50%)', 
          zIndex: 20,
          gap: windowWidth >= 768 ? '10px' : '6px'
        }}
      >
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className="border-0 rounded-circle"
            style={{
              width: windowWidth >= 768 ? '14px' : '10px',
              height: windowWidth >= 768 ? '14px' : '10px',
              padding: 0,
              backgroundColor: currentIndex === index ? '#ffffff' : 'rgba(255,255,255,0.5)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              border: currentIndex === index ? '2px solid rgba(0,0,0,0.3)' : 'none',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
            }}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Controls - Only show on larger screens */}
      {windowWidth >= 768 && (
        <>
          <button
            onClick={() => goToSlide((currentIndex - 1 + banners.length) % banners.length)}
            className="position-absolute border-0 rounded-circle d-flex align-items-center justify-content-center"
            style={{
              left: '20px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '50px',
              height: '50px',
              backgroundColor: 'rgba(0,0,0,0.4)',
              color: 'white',
              cursor: 'pointer',
              zIndex: 15,
              transition: 'all 0.3s ease',
              fontSize: '24px',
              border: '2px solid rgba(255,255,255,0.3)'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = 'rgba(0,0,0,0.7)';
              e.target.style.transform = 'translateY(-50%) scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'rgba(0,0,0,0.4)';
              e.target.style.transform = 'translateY(-50%) scale(1)';
            }}
          >
            ❮
          </button>
          <button
            onClick={() => goToSlide((currentIndex + 1) % banners.length)}
            className="position-absolute border-0 rounded-circle d-flex align-items-center justify-content-center"
            style={{
              right: '20px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '50px',
              height: '50px',
              backgroundColor: 'rgba(0,0,0,0.4)',
              color: 'white',
              cursor: 'pointer',
              zIndex: 15,
              transition: 'all 0.3s ease',
              fontSize: '24px',
              border: '2px solid rgba(255,255,255,0.3)'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = 'rgba(0,0,0,0.7)';
              e.target.style.transform = 'translateY(-50%) scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'rgba(0,0,0,0.4)';
              e.target.style.transform = 'translateY(-50%) scale(1)';
            }}
          >
            ❯
          </button>
        </>
      )}

      {/* Swipe indicators for mobile
      {windowWidth < 768 && (
        <div className="text-center mt-2" style={{ opacity: 0.5, fontSize: '12px' }}>
          <span>👈 Swipe to navigate 👉</span>
        </div>
      )} */}
    </div>
  );
};

export default HomeBanner;