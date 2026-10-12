// "use client";

// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import { FaCalendarAlt, FaUser } from "react-icons/fa";
// import "./LeatestNews.css";

// const LeatestNews = () => {
//   const [blogs, setBlogs] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const API_URL = "https://prodapi.hyperscales.in/api/blogs";
//   const CATEGORY_API_URL = "https://prodapi.hyperscales.in/api/blogs/categories";

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [blogRes, categoryRes] = await Promise.all([
//           fetch(`${API_URL}/published`),
//           fetch(CATEGORY_API_URL),
//         ]);

//         const blogData = await blogRes.json();
//         const categoryData = await categoryRes.json();

//         if (blogData.success) setBlogs(blogData.data);
//         if (categoryData.success) setCategories(categoryData.data);
//       } catch (err) {
//         console.log(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   const getCategoryName = (id) => {
//     const cat = categories.find((item) => item.id === id);
//     return cat ? cat.name : "Hosting";
//   };

//   const formatDate = (date) => {
//     return new Date(date).toLocaleDateString("en-US", {
//       month: "long",
//       day: "numeric",
//       year: "numeric",
//     });
//   };

//   const latestBlogs = blogs.slice(0, 4);

//   if (loading) {
//     return (
//       <div className="text-center py-5">
//         Loading...
//       </div>
//     );
//   }

//   return (
//     <section className="latest-news-section">
//       <div className="container">

//         {/* Heading */}

//         <div className="section-heading">
//           <span>Blog & News</span>
//           <h2>Latest Articles</h2>
//         </div>

//         <div className="news-layout">

//           {/* LEFT */}

//           <div className="left-news">

//             {latestBlogs.slice(0, 2).map((blog) => (

//               <Link
//                 href={`/blog/${blog.slug}`}
//                 key={blog.id}
//                 className="news-card large-card"
//               >

//                 <div className="news-image">

//                   <img
//                     src={blog.image}
//                     alt={blog.title}
//                   />

//                 </div>

//                 <div className="news-content">

//                   <span className="category">

//                     • {getCategoryName(blog.categoryId)}

//                   </span>
// <h3 className="blog-title">{blog.title}</h3>

//                   <div className="meta">

//                     <span>
//                       <FaUser />
//                       {blog.author || "Admin"}
//                     </span>

//                     <span>
//                       <FaCalendarAlt />
//                       {formatDate(blog.createdAt)}
//                     </span>

//                   </div>

//                 </div>

//               </Link>

//             ))}

//           </div>

//           {/* RIGHT */}

//           <div className="right-news">

//             {latestBlogs.slice(2, 4).map((blog) => (

//               <Link
//                 href={`/blog/${blog.slug}`}
//                 key={blog.id}
//                 className="side-card"
//               >

//                 <div className="side-content">

//                   <span className="category">

//                     • {getCategoryName(blog.categoryId)}

//                   </span>

//                   <h4>{blog.title}</h4>

//                   <div className="meta">

//                     <span>
//                       <FaUser />
//                       {blog.author || "Admin"}
//                     </span>

//                     <span>
//                       <FaCalendarAlt />
//                       {formatDate(blog.createdAt)}
//                     </span>

//                   </div>

//                 </div>

//               </Link>

//             ))}

//           </div>

//         </div>

//       </div>
//     </section>
//   );
// };

// export default LeatestNews;




"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FaCalendarAlt, FaUser, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./LeatestNews.css";

const LeatestNews = () => {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  const API_URL = "https://prodapi.hyperscales.in/api/blogs";
  const CATEGORY_API_URL = "https://prodapi.hyperscales.in/api/blogs/categories";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [blogRes, categoryRes] = await Promise.all([
          fetch(`${API_URL}/published`),
          fetch(CATEGORY_API_URL),
        ]);

        const blogData = await blogRes.json();
        const categoryData = await categoryRes.json();

        if (blogData.success) setBlogs(blogData.data);
        if (categoryData.success) setCategories(categoryData.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getCategoryName = (id) => {
    const cat = categories.find((item) => item.id === id);
    return cat ? cat.name : "Hosting";
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const latestBlogs = blogs.slice(0, 4);
  const totalSlides = latestBlogs.length;

  // Auto-slide on mobile
  useEffect(() => {
    const isMobile = window.innerWidth <= 768;
    if (!isMobile || totalSlides === 0) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 4000);

    return () => clearInterval(timer);
  }, [totalSlides]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  // Get current slide blogs (for desktop: show all, for mobile: show 1)
  const getVisibleBlogs = () => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
    if (!isMobile) return latestBlogs;
    
    // Show only current slide on mobile
    return [latestBlogs[currentSlide]] || [];
  };

  const visibleBlogs = getVisibleBlogs();

  if (loading) {
    return (
      <div className="latest-news-wrapper">
        <div className="text-center py-5">Loading...</div>
      </div>
    );
  }

  return (
    <div className="latest-news-wrapper">
      <section className="latest-news-section">
        <div className="container">
          {/* Heading */}
          <div className="section-heading">
            <span>Blog & News</span>
            <h2>Latest Articles</h2>
          </div>

          {/* Desktop Layout */}
          <div className="news-layout desktop-layout">
            {/* LEFT - Image on LEFT side */}
            <div className="left-news">
              {latestBlogs.slice(0, 2).map((blog) => (
                <Link
                  href={`/blog/${blog.slug}`}
                  key={blog.id}
                  className="news-card large-card image-left"
                >
                  <div className="news-image">
                    <img src={blog.image} alt={blog.title} />
                  </div>
                  <div className="news-content">
                    <span className="category">
                      • {getCategoryName(blog.categoryId)}
                    </span>
                    <h3 className="blog-title">{blog.title}</h3>
                    <div className="meta">
                      <span>
                        <FaUser />
                        {blog.author || "Admin"}
                      </span>
                      <span>
                        <FaCalendarAlt />
                        {formatDate(blog.createdAt)}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* RIGHT - Image on RIGHT side */}
            <div className="right-news">
              {latestBlogs.slice(2, 4).map((blog) => (
                <Link
                  href={`/blog/${blog.slug}`}
                  key={blog.id}
                  className="news-card large-card image-right"
                >
                  <div className="news-content">
                    <span className="category">
                      • {getCategoryName(blog.categoryId)}
                    </span>
                    <h3 className="blog-title">{blog.title}</h3>
                    <div className="meta">
                      <span>
                        <FaUser />
                        {blog.author || "Admin"}
                      </span>
                      <span>
                        <FaCalendarAlt />
                        {formatDate(blog.createdAt)}
                      </span>
                    </div>
                  </div>
                  <div className="news-image">
                    <img src={blog.image} alt={blog.title} />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile Carousel Layout */}
          <div className="mobile-carousel">
            <div className="carousel-container">
              {visibleBlogs.map((blog) => (
                <Link
                  href={`/blog/${blog.slug}`}
                  key={blog.id}
                  className="news-card large-card image-left mobile-card"
                >
                  <div className="news-image">
                    <img src={blog.image} alt={blog.title} />
                  </div>
                  <div className="news-content">
                    <span className="category">
                      • {getCategoryName(blog.categoryId)}
                    </span>
                    <h3 className="blog-title">{blog.title}</h3>
                    <div className="meta">
                      <span>
                        <FaUser />
                        {blog.author || "Admin"}
                      </span>
                      <span>
                        <FaCalendarAlt />
                        {formatDate(blog.createdAt)}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Carousel Controls */}
            {totalSlides > 1 && (
              <>
                <button className="carousel-btn prev-btn" onClick={prevSlide}>
                  <FaChevronLeft />
                </button>
                <button className="carousel-btn next-btn" onClick={nextSlide}>
                  <FaChevronRight />
                </button>

                <div className="carousel-dots">
                  {Array.from({ length: totalSlides }, (_, i) => (
                    <button
                      key={i}
                      className={`dot ${currentSlide === i ? 'active' : ''}`}
                      onClick={() => goToSlide(i)}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LeatestNews;