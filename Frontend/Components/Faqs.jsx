// "use client";

// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import {
//   FaChevronDown,
//   FaChevronUp,
//   FaArrowRight,
//   FaChevronLeft,
//   FaChevronRight,
// } from "react-icons/fa";

// import "../CSS/FAQPage.css";

// const FAQPage = () => {
//   const API_URL = "https://prodapi.hyperscales.in/api/faqs";

//   const [faqs, setFaqs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [expandedFaq, setExpandedFaq] = useState(null);

//   const [selectedCategory, setSelectedCategory] = useState("all");

//   const [currentPage, setCurrentPage] = useState(1);

//   const itemsPerPage = 5;

//   useEffect(() => {
//     fetchFaqs();
//   }, []);

//   const fetchFaqs = async () => {
//     try {
//       setLoading(true);

//       const response = await fetch(API_URL);

//       const data = await response.json();

//       if (data.success) {
//         setFaqs(data.data);
//       }
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const toggleFaq = (id) => {
//     setExpandedFaq(expandedFaq === id ? null : id);
//   };

//   /* ---------------- Categories ---------------- */

//   const categories = [
//     "all",
//     ...new Set(
//       faqs
//         .filter((faq) => faq.category)
//         .map((faq) => faq.category)
//     ),
//   ];

//   /* ---------------- Filter ---------------- */

//   const filteredFaqs = faqs.filter((faq) => {
//     if (faq.status !== "active") return false;

//     if (selectedCategory === "all") return true;

//     return faq.category === selectedCategory;
//   });

//   /* ---------------- Pagination ---------------- */

//   const totalPages = Math.ceil(
//     filteredFaqs.length / itemsPerPage
//   );

//   const indexOfLastItem =
//     currentPage * itemsPerPage;

//   const indexOfFirstItem =
//     indexOfLastItem - itemsPerPage;

//   const currentFaqs = filteredFaqs.slice(
//     indexOfFirstItem,
//     indexOfLastItem
//   );

//   const paginate = (page) => {
//     setCurrentPage(page);
//     setExpandedFaq(null);
//   };

//   const nextPage = () => {
//     if (currentPage < totalPages) {
//       setCurrentPage(currentPage + 1);
//       setExpandedFaq(null);
//     }
//   };

//   const prevPage = () => {
//     if (currentPage > 1) {
//       setCurrentPage(currentPage - 1);
//       setExpandedFaq(null);
//     }
//   };



//   const getVisiblePages = () => {
//   const pages = [];

//   if (totalPages <= 5) {
//     for (let i = 1; i <= totalPages; i++) {
//       pages.push(i);
//     }
//   } else {
//     if (currentPage <= 3) {
//       pages.push(1, 2, 3, "...", totalPages);
//     } else if (currentPage >= totalPages - 2) {
//       pages.push(
//         1,
//         "...",
//         totalPages - 2,
//         totalPages - 1,
//         totalPages
//       );
//     } else {
//       pages.push(
//         1,
//         "...",
//         currentPage,
//         "...",
//         totalPages
//       );
//     }
//   }

//   return pages;
// };

//   if (loading) {
//     return (
//       <div className="faq-loading">
//         Loading FAQs...
//       </div>
//     );
//   }

//   return (
//     <section className="faq-section">

//       <div className="container">
// <h2 className="faq-title-mobile">
//     Frequently Asked
   
//     Questions
//   </h2>

//         <div className="faq-wrapper">

//           {/* LEFT SIDE STARTS HERE */}

//           {/* LEFT SECTION */}

// <div className="faq-left">

//   <span className="faq-small-title">
//     Support Center
//   </span>

//   <h2 className="faq-title">
//     Frequently Asked
//     <br />
//     Questions
//   </h2>

//   <p className="faq-desc">
//     Find answers to the most commonly asked questions about our
//     hosting services, domains, VPS, dedicated servers and billing.
//     Browse by category or contact our support team if you need
//     additional help.
//   </p>

//   <div className="faq-image">

//     <img
//       src={"/Images/faq.png"}
//       alt="FAQ"
//     />

//   </div>

// </div>

// {/* RIGHT SECTION */}

// <div className="faq-right">

//   {/* CATEGORY */}

//   <div className="faq-category-list">

//     {categories.map((category) => (

//       <button
//         key={category}
//         className={
//           selectedCategory === category
//             ? "category active"
//             : "category"
//         }
//         onClick={() => {
//           setSelectedCategory(category);
//           setCurrentPage(1);
//           setExpandedFaq(null);
//         }}
//       >
//         {category === "all"
//           ? "All"
//           : category}
//       </button>

//     ))}

//   </div>

//   {/* FAQ LIST */}


//   <div className="faq-list">

//     {currentFaqs.length === 0 ? (

//       <div className="no-faq">

//         No FAQs Found.

//       </div>

//     ) : (

//       currentFaqs.map((faq, index) => (

//         <div
//           className="faq-card"
//           key={faq.id}
//         >

//           <div
//             className={
//               expandedFaq === faq.id
//                 ? "faq-question active"
//                 : "faq-question"
//             }
//             onClick={() => toggleFaq(faq.id)}
//           >

//             <div className="faq-question-left">

//               <span className="faq-number">

//                 {(currentPage - 1) * itemsPerPage +
//                   index +
//                   1}

//               </span>

//               <span className="faq-question-text">

//                 {faq.question}

//               </span>

//             </div>

//             <div className="faq-icon">

//               {expandedFaq === faq.id ? (
//                 <FaChevronUp />
//               ) : (
//                 <FaChevronDown />
//               )}

//             </div>

//           </div>

//           {expandedFaq === faq.id && (

//             <div className="faq-answer">

//               <p>{faq.answer}</p>

//             </div>

//           )}

//         </div>

//       ))

//     )}

//   </div>

//     {/* Pagination */}

//   {totalPages > 1 && (

//     <div className="faq-pagination">

//       <button
//         className="pagination-btn"
//         onClick={prevPage}
//         disabled={currentPage === 1}
//       >
//         <FaChevronLeft />
//       </button>
// <div className="pagination-numbers">

//   {getVisiblePages().map((page, index) =>

//     page === "..." ? (

//       <span
//         key={index}
//         className="page-dots"
//       >
//         ...
//       </span>

//     ) : (

//       <button
//         key={page}
//         className={
//           currentPage === page
//             ? "page-number active"
//             : "page-number"
//         }
//         onClick={() => paginate(page)}
//       >
//         {page}
//       </button>

//     )

//   )}

// </div>

//       <button
//         className="pagination-btn"
//         onClick={nextPage}
//         disabled={currentPage === totalPages}
//       >
//         <FaChevronRight />
//       </button>

//     </div>

//   )}

  
// </div>

// {/* RIGHT END */}

// </div>

// </div>

// </section>

// );

// };

// export default FAQPage;




"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  FaChevronDown,
  FaChevronUp,
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import "../CSS/FAQPage.css";

const FAQPage = () => {
  const API_URL = "https://prodapi.hyperscales.in/api/faqs";

  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  useEffect(() => {
    fetchFaqs();
  }, []);

  const fetchFaqs = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      const data = await response.json();
      if (data.success) {
        setFaqs(data.data);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleFaq = (id) => {
    setExpandedFaq(expandedFaq === id ? null : id);
  };

  const categories = [
    "all",
    ...new Set(
      faqs
        .filter((faq) => faq.category)
        .map((faq) => faq.category)
    ),
  ];

  const filteredFaqs = faqs.filter((faq) => {
    if (faq.status !== "active") return false;
    if (selectedCategory === "all") return true;
    return faq.category === selectedCategory;
  });

  const totalPages = Math.ceil(filteredFaqs.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentFaqs = filteredFaqs.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (page) => {
    setCurrentPage(page);
    setExpandedFaq(null);
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      setExpandedFaq(null);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      setExpandedFaq(null);
    }
  };

  const getVisiblePages = () => {
    const pages = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, "...", currentPage, "...", totalPages);
      }
    }
    return pages;
  };

  if (loading) {
    return (
      <div className="faq-loading">
        Loading FAQs...
      </div>
    );
  }

  return (
    // ✅ ADD THIS WRAPPER DIV WITH UNIQUE CLASS
    <div className="faq-page-wrapper">
      <section className="faq-section">
        <div className="container">
          <h2 className="faq-title-mobile">
            Frequently Asked Questions
          </h2>

          <div className="faq-wrapper">
            {/* LEFT SECTION */}
            <div className="faq-left">
              <span className="faq-small-title">Support Center</span>
              <h2 className="faq-title">
                Frequently Asked
                <br />
                Questions
              </h2>
              <p className="faq-desc">
                Find answers to the most commonly asked questions about our
                hosting services, domains, VPS, dedicated servers and billing.
                Browse by category or contact our support team if you need
                additional help.
              </p>
              <div className="faq-image">
                <img src={"/Images/faq.png"} alt="FAQ" />
              </div>
            </div>

            {/* RIGHT SECTION */}
            <div className="faq-right">
              {/* CATEGORY */}
              <div className="faq-category-list">
                {categories.map((category) => (
                  <button
                    key={category}
                    className={
                      selectedCategory === category
                        ? "category active"
                        : "category"
                    }
                    onClick={() => {
                      setSelectedCategory(category);
                      setCurrentPage(1);
                      setExpandedFaq(null);
                    }}
                  >
                    {category === "all" ? "All" : category}
                  </button>
                ))}
              </div>

              {/* FAQ LIST */}
              <div className="faq-list">
                {currentFaqs.length === 0 ? (
                  <div className="no-faq">No FAQs Found.</div>
                ) : (
                  currentFaqs.map((faq, index) => (
                    <div className="faq-card" key={faq.id}>
                      <div
                        className={
                          expandedFaq === faq.id
                            ? "faq-question active"
                            : "faq-question"
                        }
                        onClick={() => toggleFaq(faq.id)}
                      >
                        <div className="faq-question-left">
                          <span className="faq-number">
                            {(currentPage - 1) * itemsPerPage + index + 1}
                          </span>
                          <span className="faq-question-text">
                            {faq.question}
                          </span>
                        </div>
                        <div className="faq-icon">
                          {expandedFaq === faq.id ? (
                            <FaChevronUp />
                          ) : (
                            <FaChevronDown />
                          )}
                        </div>
                      </div>
                      {expandedFaq === faq.id && (
                        <div className="faq-answer">
                          <p>{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="faq-pagination">
                  <button
                    className="pagination-btn"
                    onClick={prevPage}
                    disabled={currentPage === 1}
                  >
                    <FaChevronLeft />
                  </button>
                  <div className="pagination-numbers">
                    {getVisiblePages().map((page, index) =>
                      page === "..." ? (
                        <span key={index} className="page-dots">...</span>
                      ) : (
                        <button
                          key={page}
                          className={
                            currentPage === page
                              ? "page-number active"
                              : "page-number"
                          }
                          onClick={() => paginate(page)}
                        >
                          {page}
                        </button>
                      )
                    )}
                  </div>
                  <button
                    className="pagination-btn"
                    onClick={nextPage}
                    disabled={currentPage === totalPages}
                  >
                    <FaChevronRight />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQPage;