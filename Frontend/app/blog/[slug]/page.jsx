"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { 
  FaCalendarAlt, 
  FaUser, 
  FaTag, 
  FaArrowLeft, 
  FaShare, 
  FaEye,
  FaWhatsapp,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaLink,
  FaCopy
} from 'react-icons/fa';
import '../Bloges.css';

const BlogDetail = () => {
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [views, setViews] = useState(0);
  const [showSharePopup, setShowSharePopup] = useState(false);
  const params = useParams();
  const slug = params.slug;

  const API_URL = `https://prodapi.hyperscales.in/api/blogs/slug/${slug}`;

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        const response = await fetch(API_URL);
        const data = await response.json();
        if (data.success) {
          setBlog(data.data);
          setViews(data.data.views || 0);
        } else {
          setError('Blog not found');
        }
      } catch (err) {
        setError('Error loading blog');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchBlog();
    }
  }, [slug]);

  // Format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Share functions
  const shareOnWhatsApp = () => {
    const url = window.location.href;
    const text = `Check out this article: ${blog?.title}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
  };

  const shareOnFacebook = () => {
    const url = window.location.href;
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
  };

  const shareOnTwitter = () => {
    const url = window.location.href;
    const text = blog?.title;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
  };

  const shareOnLinkedIn = () => {
    const url = window.location.href;
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    //   alert('Link copied to clipboard!');
    handleShare()
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleShare = () => {
    setShowSharePopup(!showSharePopup);
  };


  const cleanQuillContent = (html = '') => {
  return html
    .replace(/&nbsp;/gi, ' ')
    .replace(/\u00A0/g, ' ');
};

  if (loading) {
    return (
      <div className="blog-detail-loading">
        <div className="spinner"></div>
        <p>Loading article...</p>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="blog-detail-error">
        <p>{error || 'Blog not found'}</p>
        <Link href="/blog" className="back-link">← Back to Blog</Link>
      </div>
    );
  }

  return (
    <div className="blog-detail-page">
      <div className="container">
        {/* Back Button */}
        <Link href="/blog" className="back-link">
          <FaArrowLeft /> Back to Blog
        </Link>

        {/* Hero Image */}
        {blog.image && (
          <div className="blog-detail-hero-image">
            <img src={blog.image} alt={blog.title} />
          </div>
        )}

        {/* Blog Content */}
        <div className="blog-detail-content-wrapper">
          {/* Title */}
          <h1 className="blog-detail-title">{blog.title}</h1>

          {/* Meta Information */}
          <div className="blog-detail-meta">
            <div className="meta-left">
              <span className="meta-item">
                <FaCalendarAlt />
                {formatDate(blog.createdAt)}
              </span>
              <span className="meta-item">
                <FaUser />
                Admin
              </span>
              {blog.tags && Array.isArray(blog.tags) && blog.tags.length > 0 && (
                <span className="meta-item">
                  <FaTag />
                  {blog.tags.join(', ')}
                </span>
              )}
            </div>
            <div className="meta-right">
              <span className="meta-item views">
                <FaEye />
                {views} views
              </span>
              <button className="meta-btn share-btn-main" onClick={handleShare}>
                <FaShare /> Share
              </button>
            </div>
          </div>

          {/* Description */}
          {blog.description && (
            <div className="blog-detail-description">
              <p>{blog.description}</p>
            </div>
          )}

          {/* Content - Quill editor content */}
          <div
  className="blog-detail-content ql-editor"
  dangerouslySetInnerHTML={{
    __html: cleanQuillContent(blog.content)
  }}
/>

          {/* Share Popup */}
          {showSharePopup && (
            <div className="share-popup-overlay" onClick={handleShare}>
              <div className="share-popup" onClick={(e) => e.stopPropagation()}>
                <h3>Share this article</h3>
                <p>Share with your friends and colleagues</p>
                <div className="share-popup-icons">
                  <button className="share-popup-btn whatsapp" onClick={shareOnWhatsApp}>
                    <FaWhatsapp /> WhatsApp
                  </button>
                  <button className="share-popup-btn facebook" onClick={shareOnFacebook}>
                    <FaFacebook /> Facebook
                  </button>
                  <button className="share-popup-btn twitter" onClick={shareOnTwitter}>
                    <FaTwitter /> Twitter
                  </button>
                  <button className="share-popup-btn linkedin" onClick={shareOnLinkedIn}>
                    <FaLinkedin /> LinkedIn
                  </button>
                  <button className="share-popup-btn copy" onClick={copyToClipboard}>
                    <FaCopy /> Copy Link
                  </button>
                </div>
                <button className="share-popup-close" onClick={handleShare}>
                  Close
                </button>
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="blog-detail-footer">
            <div className="footer-tags">
              {blog.tags && Array.isArray(blog.tags) && blog.tags.map((tag, index) => (
                <span key={index} className="footer-tag">
                  #{tag}
                </span>
              ))}
            </div>
            <div className="footer-share">
              <span>Share this article:</span>
              <div className="share-icons">
                <button className="share-btn whatsapp" onClick={shareOnWhatsApp} title="Share on WhatsApp">
                  <FaWhatsapp />
                </button>
                <button className="share-btn facebook" onClick={shareOnFacebook} title="Share on Facebook">
                  <FaFacebook />
                </button>
                <button className="share-btn twitter" onClick={shareOnTwitter} title="Share on Twitter">
                  <FaTwitter />
                </button>
                <button className="share-btn linkedin" onClick={shareOnLinkedIn} title="Share on LinkedIn">
                  <FaLinkedin />
                </button>
                <button className="share-btn copy" onClick={copyToClipboard} title="Copy Link">
                  <FaLink />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;







