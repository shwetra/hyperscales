// // // app/solution/category/[slug]/page.jsx
// // 'use client';

// // import { notFound } from 'next/navigation';
// // import Link from 'next/link';

// // async function getCategoryData(slug) {
// //   try {
// //     console.log('🔍 Fetching category with slug:', slug);
    
// //     const response = await fetch(`https://prodapi.hyperscales.in/apis/categories/slug/${slug}`, {
// //       cache: 'no-store',
// //       headers: {
// //         'Content-Type': 'application/json',
// //       },
// //     });
    
// //     console.log('📡 Response status:', response.status);
    
// //     if (!response.ok) {
// //       console.log('❌ Category not found:', response.status);
// //       return null;
// //     }
    
// //     const data = await response.json();
// //     console.log('✅ Category data received:', data.success ? 'Success' : 'Failed');
    
// //     return data.success ? data.data : null;
// //   } catch (error) {
// //     console.error('❌ Error fetching category:', error);
// //     return null;
// //   }
// // }

// // // ✅ Helper function to safely parse features
// // const parseFeatures = (features) => {
// //   if (!features) return [];
  
// //   // If it's already an array, return it
// //   if (Array.isArray(features)) return features;
  
// //   // If it's a string, try to parse it
// //   if (typeof features === 'string') {
// //     try {
// //       // Clean up the string - remove extra quotes
// //       let cleaned = features;
      
// //       // Handle cases like "[\"\\\"[]\\\"\"]" 
// //       // This happens when features is double-stringified
// //       if (cleaned.includes('"[\\"') || cleaned.includes('"[\\"')) {
// //         // Try to parse twice
// //         try {
// //           const firstParse = JSON.parse(cleaned);
// //           if (Array.isArray(firstParse)) return firstParse;
// //           if (typeof firstParse === 'string') {
// //             const secondParse = JSON.parse(firstParse);
// //             return Array.isArray(secondParse) ? secondParse : [];
// //           }
// //         } catch (e) {
// //           // If double parse fails, continue with single parse
// //         }
// //       }
      
// //       // Try single parse
// //       const parsed = JSON.parse(cleaned);
// //       return Array.isArray(parsed) ? parsed : [];
// //     } catch (e) {
// //       console.warn('Failed to parse features:', features, e);
// //       return [];
// //     }
// //   }
  
// //   return [];
// // };

// // // ✅ Helper function to safely parse pricing
// // const parsePricing = (pricing) => {
// //   if (!pricing) return null;
  
// //   // If it's already an object, return it
// //   if (typeof pricing === 'object' && !Array.isArray(pricing)) return pricing;
  
// //   // If it's a string, try to parse it
// //   if (typeof pricing === 'string') {
// //     try {
// //       // Handle double stringification
// //       let cleaned = pricing;
      
// //       // Check if it's double stringified
// //       if (cleaned.startsWith('"') && cleaned.endsWith('"')) {
// //         try {
// //           const firstParse = JSON.parse(cleaned);
// //           if (typeof firstParse === 'object') return firstParse;
// //           if (typeof firstParse === 'string') {
// //             const secondParse = JSON.parse(firstParse);
// //             return typeof secondParse === 'object' ? secondParse : null;
// //           }
// //         } catch (e) {
// //           // Continue with single parse
// //         }
// //       }
      
// //       // Try single parse
// //       const parsed = JSON.parse(cleaned);
// //       return typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
// //     } catch (e) {
// //       console.warn('Failed to parse pricing:', pricing, e);
// //       return null;
// //     }
// //   }
  
// //   return null;
// // };

// // // ✅ FIX: Await params before accessing
// // export default async function CategoryPage({ params }) {
// //   // ✅ IMPORTANT: Await the params Promise
// //   const { slug } = await params;
  
// //   console.log('📄 CategoryPage rendering for slug:', slug);
  
// //   const category = await getCategoryData(slug);
  
// //   if (!category) {
// //     console.log('❌ Category not found, showing 404');
// //     notFound();
// //   }
  
// //   console.log('✅ Category found:', category.name);
// //   console.log('📊 Subcategories:', category.subcategories?.length || 0);
  
// //   return (
// //     <div className="category-page">
// //       <div className="container">
// //         {/* Hero Section */}
// //         <div className="category-hero">
// //           <h1>{category.name}</h1>
// //           {category.image && (
// //             <img 
// //               src={category.image} 
// //               alt={category.name} 
// //               className="category-hero-image" 
// //             />
// //           )}
// //           <p>{category.description}</p>
// //         </div>

// //         {/* Content */}
// //         {category.content && (
// //           <div className="category-content" dangerouslySetInnerHTML={{ __html: category.content }} />
// //         )}

// //         {/* Subcategories Grid */}
// //         {category.subcategories && category.subcategories.length > 0 ? (
// //           <div className="subcategories-grid">
// //             <h2>Our Services</h2>
// //             <div className="subcategories-container">
// //               {category.subcategories.map((sub) => {
// //                 // ✅ Parse features safely
// //                 const features = parseFeatures(sub.features);
// //                 const pricing = parsePricing(sub.pricing);
                
// //                 return (
// //                   <Link 
// //                     key={sub.id} 
// //                     href={`/solution/${sub.slug}`}
// //                     className="subcategory-card"
// //                     onClick={() => {
// //                       // Close any open menus
// //                       document.querySelectorAll('.dropdown.show').forEach(el => {
// //                         el.classList.remove('show');
// //                       });
// //                     }}
// //                   >
// //                     {sub.image && (
// //                       <img 
// //                         src={sub.image} 
// //                         alt={sub.name} 
// //                         className="subcategory-card-image" 
// //                       />
// //                     )}
// //                     <h3>{sub.name}</h3>
// //                     <p>{sub.description || 'No description available'}</p>
                    
// //                     {/* ✅ Features - Now properly parsed */}
// //                     {features && features.length > 0 && (
// //                       <ul className="features-list">
// //                         {features.slice(0, 3).map((feature, index) => (
// //                           <li key={index}>{feature}</li>
// //                         ))}
// //                       </ul>
// //                     )}
                    
// //                     {/* ✅ Pricing - Now properly parsed */}
// //                     {pricing && (
// //                       <div className="pricing-info">
// //                         {pricing.monthly && (
// //                           <span className="price-tag">From {pricing.monthly}</span>
// //                         )}
// //                       </div>
// //                     )}
                    
// //                     <span className="learn-more">Learn More →</span>
// //                   </Link>
// //                 );
// //               })}
// //             </div>
// //           </div>
// //         ) : (
// //           <div className="no-subcategories">
// //             <p>No services available in this category yet.</p>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }



// // app/solution/category/[slug]/page.jsx
// import { notFound } from 'next/navigation';
// // import "./Cate.css";



// async function getCategoryData(slug) {
//   try {
//     console.log('🔍 Fetching category with slug:', slug);
    
//     const response = await fetch(`https://prodapi.hyperscales.in/apis/categories/slug/${slug}`, {
//       cache: 'force-cache',
//       next: {
//         revalidate: 60,
//       },
//       headers: {
//         'Content-Type': 'application/json',
//       },
//     });
    
//     if (!response.ok) {
//       return null;
//     }
    
//     const data = await response.json();
//     return data.success ? data.data : null;
//   } catch (error) {
//     console.error('❌ Error fetching category:', error);
//     return null;
//   }
// }

// export default async function CategoryPage({ params }) {
//   const { slug } = await params;
  
//   const category = await getCategoryData(slug);
  
//   if (!category) {
//     notFound();
//   }
  
//   return (
//     <div className="category-page">
//       <div className="container">
//         {/* Hero Section */}
//         <div className="category-hero">
//           <h1>{category.name}</h1>
//           {category.image && (
//             <img 
//               src={category.image} 
//               alt={category.name} 
//               className="category-hero-image" 
//             />
//           )}
//           <p className="category-description">{category.description}</p>
//         </div>

//         {/* ✅ Editor Content - 90% width */}
//         {category.content && (
//           <div className="category-content-wrapper">
//             <div 
//               className="category-content" 
//               dangerouslySetInnerHTML={{ __html: category.content }} 
//             />
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }






// import { notFound } from 'next/navigation';
// import "./Cate.css";

// async function getCategoryData(slug) {
//   try {
//     const timestamp = Date.now();
//     const response = await fetch(
//       `https://prodapi.hyperscales.in/apis/categories/slug/${slug}?_t=${timestamp}`,
//       {
//         cache: 'no-store',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//       }
//     );
    
//     if (!response.ok) {
//       return null;
//     }
    
//     const data = await response.json();
//     return data.success ? data.data : null;
//   } catch (error) {
//     console.error('Error fetching category:', error);
//     return null;
//   }
// }

// const cleanQuillContent = (html = '') => {
//   return html
//     .replace(/&nbsp;/gi, ' ')
//     .replace(/\u00A0/g, ' ');
// };

// export default async function CategoryPage({ params }) {
//   const { slug } = await params;
//   const category = await getCategoryData(slug);
  
//   if (!category) {
//     notFound();
//   }
  
//   const cleanContent = cleanQuillContent(category.content || '');
  
//   return (
//     <div className="category-page">
//       <div className="category-container">
//         <div className="category-hero">
//           <h1>{category.name}</h1>
//           {category.image && (
//             <img 
//               src={category.image} 
//               alt={category.name} 
//               className="category-hero-image" 
//             />
//           )}
//           {/* <p className="category-description">{category.description}</p> */}
//         </div>

//         {category.content && (
//           <div className="category-content-wrapper">
//             <div 
//               className="category-content" 
//               dangerouslySetInnerHTML={{ __html: cleanContent }} 
//             />
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }









import { notFound } from "next/navigation";
import "./Cate.css";

async function getCategoryData(slug) {
  try {
    const timestamp = Date.now();

    const url = `https://prodapi.hyperscales.in/apis/categories/slug/${slug}?_t=${timestamp}`;

    console.log("========================================");
    console.log("CATEGORY API REQUEST");
    console.log("Slug:", slug);
    console.log("URL:", url);
    console.log("========================================");

    const response = await fetch(url, {
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    });

    console.log("CATEGORY API STATUS:", response.status);
    console.log(
      "CATEGORY API STATUS TEXT:",
      response.statusText
    );

    const responseText = await response.text();

    console.log(
      "CATEGORY API RESPONSE:",
      responseText
    );

    if (!response.ok) {
      console.error(
        `Category API failed: ${response.status} ${response.statusText}`
      );

      return null;
    }

    let data;

    try {
      data = JSON.parse(responseText);
    } catch (parseError) {
      console.error(
        "CATEGORY JSON PARSE ERROR:",
        parseError
      );

      return null;
    }

    console.log(
      "CATEGORY API SUCCESS:",
      data?.success
    );

    console.log(
      "CATEGORY API DATA:",
      data?.data
    );

    if (!data?.success) {
      console.error(
        "Category API returned success=false"
      );

      return null;
    }

    return data.data;

  } catch (error) {
    console.error("========================================");
    console.error("CATEGORY API FETCH ERROR");
    console.error("Slug:", slug);
    console.error("Error:", error);
    console.error("========================================");

    return null;
  }
}

const cleanQuillContent = (html = "") => {
  return html
    .replace(/&nbsp;/gi, " ")
    .replace(/\u00A0/g, " ");
};

export default async function CategoryPage({ params }) {
  /*
   * Next.js async params
   */
  const { slug } = await params;

  console.log("========================================");
  console.log("CATEGORY PAGE");
  console.log("Received slug:", slug);
  console.log("========================================");

  /*
   * Fetch category from production API
   */
  const category = await getCategoryData(slug);

  console.log("========================================");
  console.log("CATEGORY RESULT");
  console.log("Slug:", slug);
  console.log("Category exists:", !!category);
  console.log("Category:", category);
  console.log("========================================");

  /*
   * If API doesn't return category,
   * show Next.js 404.
   */
  if (!category) {
    console.error(
      "No category data found for slug:",
      slug
    );

    notFound();
  }

  /*
   * Clean Quill HTML
   */
  const cleanContent = cleanQuillContent(
    category.content || ""
  );

  return (
    <div className="category-page">

      <div className="category-container">

        {/* =========================================
            CATEGORY HERO
        ========================================= */}

        <div className="category-hero">

          <h1>{category.name}</h1>

          {category.image && (
            <img
              src={category.image}
              alt={category.name}
              className="category-hero-image"
            />
          )}

          {/*
          <p className="category-description">
            {category.description}
          </p>
          */}

        </div>


        {/* =========================================
            CATEGORY CONTENT
        ========================================= */}

        {category.content && (
          <div className="category-content-wrapper">

            <div
              className="category-content"
              dangerouslySetInnerHTML={{
                __html: cleanContent,
              }}
            />

          </div>
        )}

      </div>

    </div>
  );
}

