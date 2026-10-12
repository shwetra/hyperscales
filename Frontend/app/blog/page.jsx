"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaCalendarAlt, FaUser, FaTag, FaArrowRight, FaSearch } from 'react-icons/fa';
import './Blog.css';
import LoadingPage from "../../Components/LoadingPage";


const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const postsPerPage = 6;

  const API_URL = 'https://prodapi.hyperscales.in/api/blogs';
  const CATEGORY_API_URL = 'https://prodapi.hyperscales.in/api/blogs/categories';

  // Fetch published blogs and categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [blogsRes, categoriesRes] = await Promise.all([
          fetch(`${API_URL}/published`),
          fetch(CATEGORY_API_URL)
        ]);

        const blogsData = await blogsRes.json();
        const categoriesData = await categoriesRes.json();

        if (blogsData.success) {
          setBlogs(blogsData.data);
        } else {
          setError('Failed to load blogs');
        }

        if (categoriesData.success) {
          setCategories(categoriesData.data);
        }
      } catch (err) {
        setError('Error loading blogs');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter blogs based on category and search
  const filteredBlogs = blogs.filter(blog => {
    const matchesCategory = selectedCategory === 'all' || blog.categoryId === parseInt(selectedCategory);
    const matchesSearch = blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          blog.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch && blog.status === 'published';
  });

  // Pagination
  useEffect(() => {
    setTotalPages(Math.ceil(filteredBlogs.length / postsPerPage));
    setCurrentPage(1);
  }, [filteredBlogs.length]);

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentBlogs = filteredBlogs.slice(indexOfFirstPost, indexOfLastPost);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };
  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  // Format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Get category name by ID
  const getCategoryName = (categoryId) => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.name : 'Uncategorized';
  };

  // Truncate text
  const truncateText = (text, length = 120) => {
    if (text.length <= length) return text;
    return text.substring(0, length) + '...';
  };

  if (loading) {
    return <LoadingPage/>
  }

  if (error) {
    return (
      <div className="blog-error">
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Try Again</button>
      </div>
    );
  }

  return (
    <div className="blog-page">
      {/* Hero Section */}
      {/* <div className="blog-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Our Blog</h1>
            <p>Insights, stories, and updates from our team</p>
          </div>
        </div>
      </div> */}

      {/* Blog Image Banner */}
      <div className="blog-banner">
        <div className="container">
          <img
            src="/Images/blog.png"
            alt="Blog Banner"
            className="banner-image"
          />
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="blog-filters">
        <div className="container">
          <div className="filters-wrapper">
            <div className="search-box">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="category-filter">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="category-select"
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="blog-grid-section">
        <div className="container">
          {currentBlogs.length === 0 ? (
            <div className="no-blogs">
              <p>No articles found. Check back later for new content!</p>
            </div>
          ) : (
            <>
              <div className="blog-grid">
                {currentBlogs.map((blog) => (
                  <div key={blog.id} className="blog-card">
                    <Link href={`/blog/${blog.slug}`} className="blog-card-link">
                      <div className="blog-card-image">
                        {blog.image ? (
                          <img
                            src={blog.image}
                            alt={blog.title}
                            className="blog-image"
                          />
                        ) : (
                          <div className="blog-image-placeholder">
                            <span>📝</span>
                          </div>
                        )}
                        <div className="blog-category-tag">
                          {getCategoryName(blog.categoryId)}
                        </div>
                      </div>
                      <div className="blog-card-content">
                        <div className="blog-meta">
                          <span className="meta-item">
                            <FaCalendarAlt />
                            {formatDate(blog.createdAt)}
                          </span>
                          <span className="meta-item">
                            <FaUser />
                            Admin
                          </span>
                        </div>
                        <h3 className="blog-title">{blog.title}</h3>
                        <p className="blog-description">
                          {truncateText(blog.description)}
                        </p>
                        <div className="blog-footer">
                          <div className="blog-tags">
                            {blog.tags && Array.isArray(blog.tags) && blog.tags.slice(0, 3).map((tag, index) => (
                              <span key={index} className="blog-tag">
                                <FaTag />
                                {tag}
                              </span>
                            ))}
                          </div>
                          <span className="read-more">
                            Read More <FaArrowRight />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pagination">
                  <button
                    onClick={prevPage}
                    disabled={currentPage === 1}
                    className="pagination-btn"
                  >
                    Previous
                  </button>
                  <div className="pagination-numbers">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                      <button
                        key={number}
                        onClick={() => paginate(number)}
                        className={`pagination-number ${currentPage === number ? 'active' : ''}`}
                      >
                        {number}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={nextPage}
                    disabled={currentPage === totalPages}
                    className="pagination-btn"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Blog;