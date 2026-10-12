// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import {
//   FaQuoteLeft,
//   FaTimes,
//   FaPaperPlane,
// } from "react-icons/fa";
// import "./Testimonials.css";

// export default function Testimonials() {
//   const [open, setOpen] = useState(false);
//   const [currentIndex, setCurrentIndex] = useState(0);
  
//   // Form state
//   const [formData, setFormData] = useState({
//     fullName: "",
//     companyName: "",
//     email: "",
//     rating: "★★★★★ Excellent",
//     feedback: ""
//   });

//   const getInitials = (name) => {
//     return name
//       ?.split(" ")
//       .map((word) => word[0])
//       .join("")
//       .substring(0, 2)
//       .toUpperCase();
//   };

//   const testimonials = [
//     {
//       id: 1,
//       name: "Fatima Khoury",
//       username: "@dilatory_curtains_98",
//       review:
//         "The progress tracker is fantastic. It's motivating to see how much I've improved over time. The app has a great mix of common and challenging words.",
//     },
//     {
//       id: 2,
//       name: "Hassan Ali",
//       username: "@turbulent_unicorn_29",
//       review:
//         "The progress tracker is fantastic. It's motivating to see how much I've improved over time. The app has a great mix of common and challenging words.",
//     },
//     {
//       id: 3,
//       name: "Jorge Martínez",
//       username: "@nefarious_jellybeans_91",
//       review:
//         "The progress tracker is fantastic. It's motivating to see how much I've improved over time. The app has a great mix of common and challenging words.",
//     },
//     {
//       id: 4,
//       name: "Nicolás Sánchez",
//       username: "@pervasive_inker_83",
//       image: "/Images/users/user4.jpg",
//       review:
//         "The progress tracker is fantastic. It's motivating to see how much I've improved over time. The app has a great mix of common and challenging words.",
//     },
//     {
//       id: 5,
//       name: "Noel Jensen",
//       username: "@nefarious_shop_47",
//       image: "/Images/users/user5.jpg",
//       review:
//         "The progress tracker is fantastic. It's motivating to see how much I've improved over time. The app has a great mix of common and challenging words.",
//     },
//     {
//       id: 6,
//       name: "Ahmad Khan",
//       username: "@antic_circus_76",
//       image: "/Images/users/user6.jpg",
//       review:
//         "The progress tracker is fantastic. It's motivating to see how much I've improved over time. The app has a great mix of common and challenging words.",
//     },
//   ];

//   // For slider: show 4 cards on desktop, 1 on mobile
//   const visibleCards = 4;
//   const maxIndex = Math.max(0, testimonials.length - visibleCards);

//   const nextSlide = () => {
//     setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
//   };

//   const prevSlide = () => {
//     setCurrentIndex((prev) => Math.max(prev - 1, 0));
//   };

//   // Handle form input changes
//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   // Handle form submission
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Feedback Form Data:", formData);
//     // Close modal after submission
//     setOpen(false);
//     // Reset form
//     setFormData({
//       fullName: "",
//       companyName: "",
//       email: "",
//       rating: "★★★★★ Excellent",
//       feedback: ""
//     });
//   };

//   return (
//     <>
//       <section className="testimonial-section">
//         <div className="testimonial-heading">
//           <span className="section-badge">TESTIMONIALS</span>
//           <h2>Our trusted clients</h2>
//         </div>

//         {/* Slider Container */}
//         <div className="slider-container">
//           <div
//             className="testimonial-slider"
//             style={{
//               transform: `translateX(-${currentIndex * (100 / visibleCards)}%)`,
//             }}
//           >
//             {testimonials.map((item) => (
//               <div className="testimonial-card" key={item.id}>
//                 <div className="quote-icon">
//                   <FaQuoteLeft />
//                 </div>
//                 <p className="review">{item.review}</p>
//                 <div className="testimonial-user">
//                   {item.image ? (
//                     <Image
//                       src={item.image}
//                       alt={item.name}
//                       width={60}
//                       height={60}
//                     />
//                   ) : (
//                     <span className="alfaname">{getInitials(item.name)}</span>
//                   )}
//                   <div>
//                     <h4>{item.name}</h4>
//                     <span>{item.username}</span>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Navigation Buttons - Bottom Center */}
//         <div className="slider-navigation">
//           <button
//             className="nav-btn"
//             onClick={prevSlide}
//             disabled={currentIndex === 0}
//           >
//             ‹
//           </button>
//           <button
//             className="nav-btn"
//             onClick={nextSlide}
//             disabled={currentIndex === maxIndex}
//           >
//             ›
//           </button>
//         </div>
//       </section>

//       <div className="testimonial-heading">
//         <button
//           className="feedback-btn"
//           onClick={() => setOpen(true)}
//         >
//           Send Feedback
//         </button>
//       </div>

//       {/* Modal */}
//       {open && (
//         <div
//           className="feedback-modal"
//           onClick={() => setOpen(false)}
//         >
//           <div
//             className="feedback-box"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <button
//               className="close-btn"
//               onClick={() => setOpen(false)}
//             >
//               <FaTimes />
//             </button>
//             <h2>Send Feedback</h2>
//             <form onSubmit={handleSubmit}>
//               <input
//                 type="text"
//                 name="fullName"
//                 placeholder="Full Name *"
//                 value={formData.fullName}
//                 onChange={handleInputChange}
//                 required
//               />
//               <input
//                 type="text"
//                 name="companyName"
//                 placeholder="Company/Organization Name *"
//                 value={formData.companyName}
//                 onChange={handleInputChange}
//                 required
//               />
//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Email Address *"
//                 value={formData.email}
//                 onChange={handleInputChange}
//                 required
//               />
//               <select
//                 name="rating"
//                 value={formData.rating}
//                 onChange={handleInputChange}
//               >
//                 <option>★★★★★ Excellent</option>
//                 <option>★★★★☆ Good</option>
//                 <option>★★★☆☆ Average</option>
//                 <option>★★☆☆☆ Poor</option>
//                 <option>★☆☆☆☆ Bad</option>
//               </select>
//               <textarea
//                 name="feedback"
//                 rows="5"
//                 placeholder="Write your feedback... *"
//                 value={formData.feedback}
//                 onChange={handleInputChange}
//                 required
//               />
//               <button
//                 type="submit"
//                 className="submit-btn"
//               >
//                 <FaPaperPlane />
//                 Submit Feedback
//               </button>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }




"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  FaQuoteLeft,
  FaTimes,
  FaPaperPlane,
} from "react-icons/fa";
import toast, { Toaster } from 'react-hot-toast';
import "./Testimonials.css";

export default function Testimonials() {
  const [open, setOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [testimonials, setTestimonials] = useState([]);
  
  // Form state
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    rating: "★★★★★ Excellent",
    feedback: ""
  });

  const API_URL = 'https://prodapi.hyperscales.in/api/feedback';

  const getInitials = (name) => {
    return name
      ?.split(" ")
      .map((word) => word[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  };

  // Fetch active feedbacks from API
  const fetchActiveFeedbacks = async () => {
    try {
      const response = await fetch(`${API_URL}/active`);
      const data = await response.json();
      
      if (data.success) {
        setTestimonials(data.data);
      } else {
        toast.error('Failed to load testimonials');
      }
    } catch (error) {
      console.error('Error fetching feedbacks:', error);
      toast.error('Failed to load testimonials');
    }
  };

  useEffect(() => {
    fetchActiveFeedbacks();
  }, []);

  // For slider: show 4 cards on desktop, 1 on mobile
  const visibleCards = 4;
  const maxIndex = Math.max(0, testimonials.length - visibleCards);

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        // Show success toast with user's name
        toast.success(
          <div>
            <strong>Thank you, {formData.fullName}!</strong>
            <p style={{ margin: '5px 0 0 0', fontSize: '14px' }}>
              Your feedback has been submitted successfully. Our team will review it and get back to you soon!
            </p>
          </div>,
          {
            duration: 5000,
            style: {
              background: '#4CAF50',
              color: 'white',
              padding: '16px',
              borderRadius: '8px',
            },
            icon: '',
          }
        );

        // Close modal after submission
        setOpen(false);
        
        // Reset form
        setFormData({
          fullName: "",
          companyName: "",
          email: "",
          rating: "★★★★★ Excellent",
          feedback: ""
        });

        // Refresh testimonials
        await fetchActiveFeedbacks();
      } else {
        toast.error(data.message || 'Failed to submit feedback');
      }
    } catch (error) {
      console.error('Error submitting feedback:', error);
      toast.error('Failed to submit feedback. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Toast Container */}
      <Toaster 
        position="top-right"
        toastOptions={{
          success: {
            duration: 5000,
            style: {
              background: '#4CAF50',
              color: 'white',
            },
          },
          error: {
            duration: 4000,
            style: {
              background: '#f44336',
              color: 'white',
            },
          },
        }}
      />

      <section className="testimonial-section">
        <div className="testimonial-heading">
          <span className="section-badge">TESTIMONIALS</span>
          <h2>Our trusted clients</h2>
        </div>

        {/* Slider Container */}
        <div className="slider-container">
          {testimonials.length > 0 ? (
            <div
              className="testimonial-slider"
              style={{
                transform: `translateX(-${currentIndex * (100 / visibleCards)}%)`,
              }}
            >
              {testimonials.map((item) => (
                <div className="testimonial-card" key={item.id}>
                  <div className="quote-icon">
                    <FaQuoteLeft />
                  </div>
                  <p className="review">{item.feedback}</p>
                  <div className="testimonial-user">
                    <span className="alfaname">{getInitials(item.fullName)}</span>
                    <div>
                      <h4>{item.fullName}</h4>
                      <span>{item.companyName}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-testimonials">
              <p>No testimonials available yet. Be the first to share your experience!</p>
            </div>
          )}
        </div>

        {/* Navigation Buttons - Bottom Center */}
        {testimonials.length > 0 && (
          <div className="slider-navigation">
            <button
              className="nav-btn"
              onClick={prevSlide}
              disabled={currentIndex === 0}
            >
              ‹
            </button>
            <button
              className="nav-btn"
              onClick={nextSlide}
              disabled={currentIndex === maxIndex}
            >
              ›
            </button>
          </div>
        )}
      </section>

      <div className="testimonial-heading">
        <button
          className="feedback-btn"
          onClick={() => setOpen(true)}
        >
          Send Feedback
        </button>
      </div>

      {/* Modal */}
      {open && (
        <div
          className="feedback-modal"
          onClick={() => setOpen(false)}
        >
          <div
            className="feedback-box"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setOpen(false)}
            >
              <FaTimes />
            </button>
            <h2>Send Feedback</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="fullName"
                placeholder="Full Name *"
                value={formData.fullName}
                onChange={handleInputChange}
                required
                disabled={loading}
              />
              <input
                type="text"
                name="companyName"
                placeholder="Company/Organization Name *"
                value={formData.companyName}
                onChange={handleInputChange}
                required
                disabled={loading}
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address *"
                value={formData.email}
                onChange={handleInputChange}
                required
                disabled={loading}
              />
              <select
                name="rating"
                value={formData.rating}
                onChange={handleInputChange}
                disabled={loading}
              >
                <option>★★★★★ Excellent</option>
                <option>★★★★☆ Good</option>
                <option>★★★☆☆ Average</option>
                <option>★★☆☆☆ Poor</option>
                <option>★☆☆☆☆ Bad</option>
              </select>
              <textarea
                name="feedback"
                rows="5"
                placeholder="Write your feedback... *"
                value={formData.feedback}
                onChange={handleInputChange}
                required
                disabled={loading}
              />
              <button
                type="submit"
                className="submit-btn"
                disabled={loading}
              >
                <FaPaperPlane />
                {loading ? 'Submitting...' : 'Submit Feedback'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}       