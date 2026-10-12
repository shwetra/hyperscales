// import { notFound } from 'next/navigation';
// import "./slug.css";

// async function getSolutionData(slug) {
//   try {
//     const timestamp = Date.now();
//     const response = await fetch(
//       `https://prodapi.hyperscales.in/apis/categories/subcategories/slug/${slug}?_t=${timestamp}`,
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
//     console.error('Error fetching solution:', error);
//     return null;
//   }
// }

// const parseFeatures = (features) => {
//   if (!features) return [];
//   if (Array.isArray(features)) return features;
//   if (typeof features === 'string') {
//     try {
//       let cleaned = features;
//       if (cleaned.includes('"[\\"')) {
//         try {
//           const firstParse = JSON.parse(cleaned);
//           if (Array.isArray(firstParse)) return firstParse;
//           if (typeof firstParse === 'string') {
//             const secondParse = JSON.parse(firstParse);
//             return Array.isArray(secondParse) ? secondParse : [];
//           }
//         } catch (e) {}
//       }
//       const parsed = JSON.parse(cleaned);
//       return Array.isArray(parsed) ? parsed : [];
//     } catch (e) {
//       return [];
//     }
//   }
//   return [];
// };

// const parsePricing = (pricing) => {
//   if (!pricing) return null;
//   if (typeof pricing === 'object' && !Array.isArray(pricing) && Object.keys(pricing).length > 0) {
//     return pricing;
//   }
//   if (typeof pricing === 'string') {
//     try {
//       let cleaned = pricing;
//       if (cleaned.startsWith('"') && cleaned.endsWith('"')) {
//         try {
//           const firstParse = JSON.parse(cleaned);
//           if (typeof firstParse === 'object' && firstParse !== null && Object.keys(firstParse).length > 0) {
//             return firstParse;
//           }
//           if (typeof firstParse === 'string') {
//             const secondParse = JSON.parse(firstParse);
//             if (typeof secondParse === 'object' && secondParse !== null && Object.keys(secondParse).length > 0) {
//               return secondParse;
//             }
//           }
//         } catch (e) {}
//       }
//       const parsed = JSON.parse(cleaned);
//       if (typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed) && Object.keys(parsed).length > 0) {
//         return parsed;
//       }
//       return null;
//     } catch (e) {
//       return null;
//     }
//   }
//   return null;
// };

// const cleanQuillContent = (html = '') => {
//   return html
//     .replace(/&nbsp;/gi, ' ')
//     .replace(/\u00A0/g, ' ');
// };

// const hasValidPricing = (pricing) => {
//   if (!pricing) return false;
//   if (typeof pricing === 'object' && !Array.isArray(pricing)) {
//     return Object.keys(pricing).length > 0;
//   }
//   return false;
// };

// export default async function SolutionPage({ params }) {
//   const { slug } = await params;
//   const solution = await getSolutionData(slug);
  
//   if (!solution) {
//     notFound();
//   }
  
//   const features = parseFeatures(solution.features);
//   const pricing = parsePricing(solution.pricing);
//   const cleanContent = cleanQuillContent(solution.content || '');
//   const showPricing = hasValidPricing(pricing);
  
//   return (
//     <div className="solution-page">
//       <div className="solution-container">
//         <div className="solution-hero">
//           <h1>{solution.name}</h1>
//           {solution.image && (
//             <img src={solution.image} alt={solution.name} className="solution-hero-image" />
//           )}
//           {/* <p className="solution-description">{solution.description}</p>   */}
//         </div>
        
//         {solution.content && (
//           <div className="solution-content-wrapper">
//             <div 
//               className="solution-content" 
//               dangerouslySetInnerHTML={{ __html: cleanContent }} 
//             />
//           </div>
//         )}
        
//         {features && features.length > 0 && (
//           <div className="solution-features-wrapper">
//             <h2>Features</h2>
//             <ul className="features-grid">
//               {features.map((feature, index) => (
//                 <li key={index} className="feature-item">
//                   <span className="feature-check">✓</span>
//                   {feature}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}
        
//         {showPricing && (
//           <div className="solution-pricing-wrapper">
//             <h2>Pricing</h2>
//             <div className="pricing-grid">
//               {Object.entries(pricing).map(([key, value]) => (
//                 <div key={key} className="pricing-item">
//                   <span className="pricing-label">{key}</span>
//                   <span className="pricing-value">{value}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }









import { notFound } from "next/navigation";
import "./slug.css";

async function getSolutionData(slug) {
  try {
    const timestamp = Date.now();

    const url = `https://prodapi.hyperscales.in/apis/categories/subcategories/slug/${slug}?_t=${timestamp}`;

    console.log("========================================");
    console.log("SOLUTION API REQUEST");
    console.log("Slug:", slug);
    console.log("URL:", url);
    console.log("========================================");

    const response = await fetch(url, {
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    });

    console.log("API STATUS:", response.status);
    console.log("API STATUS TEXT:", response.statusText);

    const responseText = await response.text();

    console.log("API RESPONSE:", responseText);

    if (!response.ok) {
      console.error(
        `Solution API failed: ${response.status} ${response.statusText}`
      );

      return null;
    }

    let data;

    try {
      data = JSON.parse(responseText);
    } catch (parseError) {
      console.error("JSON PARSE ERROR:", parseError);
      return null;
    }

    console.log("API SUCCESS:", data?.success);
    console.log("API DATA:", data?.data);

    if (!data?.success) {
      console.error("API returned success=false");
      return null;
    }

    return data.data;

  } catch (error) {
    console.error("========================================");
    console.error("SOLUTION API FETCH ERROR");
    console.error("Slug:", slug);
    console.error("Error:", error);
    console.error("========================================");

    return null;
  }
}

const parseFeatures = (features) => {
  if (!features) return [];

  if (Array.isArray(features)) {
    return features;
  }

  if (typeof features === "string") {
    try {
      let cleaned = features;

      /*
       * Handle double encoded JSON
       */
      if (cleaned.includes('"[\\"')) {
        try {
          const firstParse = JSON.parse(cleaned);

          if (Array.isArray(firstParse)) {
            return firstParse;
          }

          if (typeof firstParse === "string") {
            const secondParse = JSON.parse(firstParse);

            return Array.isArray(secondParse)
              ? secondParse
              : [];
          }
        } catch (error) {
          console.error("Features first parse error:", error);
        }
      }

      /*
       * Normal JSON
       */
      const parsed = JSON.parse(cleaned);

      return Array.isArray(parsed) ? parsed : [];

    } catch (error) {
      console.error("Features JSON parse error:", error);
      return [];
    }
  }

  return [];
};

const parsePricing = (pricing) => {
  if (!pricing) return null;

  /*
   * Already an object
   */
  if (
    typeof pricing === "object" &&
    !Array.isArray(pricing) &&
    Object.keys(pricing).length > 0
  ) {
    return pricing;
  }

  /*
   * String JSON
   */
  if (typeof pricing === "string") {
    try {
      let cleaned = pricing.trim();

      /*
       * Handle quoted/double encoded JSON
       */
      if (
        cleaned.startsWith('"') &&
        cleaned.endsWith('"')
      ) {
        try {
          const firstParse = JSON.parse(cleaned);

          /*
           * First parse gives object
           */
          if (
            typeof firstParse === "object" &&
            firstParse !== null &&
            !Array.isArray(firstParse) &&
            Object.keys(firstParse).length > 0
          ) {
            return firstParse;
          }

          /*
           * First parse gives string
           */
          if (typeof firstParse === "string") {
            const secondParse = JSON.parse(firstParse);

            if (
              typeof secondParse === "object" &&
              secondParse !== null &&
              !Array.isArray(secondParse) &&
              Object.keys(secondParse).length > 0
            ) {
              return secondParse;
            }
          }
        } catch (error) {
          console.error(
            "Pricing first parse error:",
            error
          );
        }
      }

      /*
       * Normal JSON
       */
      const parsed = JSON.parse(cleaned);

      if (
        typeof parsed === "object" &&
        parsed !== null &&
        !Array.isArray(parsed) &&
        Object.keys(parsed).length > 0
      ) {
        return parsed;
      }

      return null;

    } catch (error) {
      console.error("Pricing JSON parse error:", error);
      return null;
    }
  }

  return null;
};

const cleanQuillContent = (html = "") => {
  return html
    .replace(/&nbsp;/gi, " ")
    .replace(/\u00A0/g, " ");
};

const hasValidPricing = (pricing) => {
  if (!pricing) return false;

  if (
    typeof pricing === "object" &&
    !Array.isArray(pricing)
  ) {
    return Object.keys(pricing).length > 0;
  }

  return false;
};

export default async function SolutionPage({ params }) {
  /*
   * Next.js async params
   */
  const { slug } = await params;

  console.log("========================================");
  console.log("SOLUTION PAGE");
  console.log("Received slug:", slug);
  console.log("========================================");

  /*
   * Get solution from production API
   */
  const solution = await getSolutionData(slug);

  console.log("========================================");
  console.log("SOLUTION RESULT");
  console.log("Slug:", slug);
  console.log("Solution exists:", !!solution);
  console.log("Solution:", solution);
  console.log("========================================");

  /*
   * If API doesn't return data,
   * Next.js will show the 404 page.
   */
  if (!solution) {
    console.error(
      "No solution data found for slug:",
      slug
    );

    notFound();
  }

  /*
   * Parse features
   */
  const features = parseFeatures(solution.features);

  /*
   * Parse pricing
   */
  const pricing = parsePricing(solution.pricing);

  /*
   * Clean Quill HTML
   */
  const cleanContent = cleanQuillContent(
    solution.content || ""
  );

  /*
   * Check pricing
   */
  const showPricing = hasValidPricing(pricing);

  return (
    <div className="solution-page">

      <div className="solution-container">

        {/* =========================================
            HERO
        ========================================= */}

        <div className="solution-hero">

          <h1>{solution.name}</h1>

          {solution.image && (
            <img
              src={solution.image}
              alt={solution.name}
              className="solution-hero-image"
            />
          )}

          {/*
          <p className="solution-description">
            {solution.description}
          </p>
          */}

        </div>


        {/* =========================================
            CONTENT
        ========================================= */}

        {solution.content && (
          <div className="solution-content-wrapper">

            <div
              className="solution-content"
              dangerouslySetInnerHTML={{
                __html: cleanContent,
              }}
            />

          </div>
        )}


        {/* =========================================
            FEATURES
        ========================================= */}

        {features && features.length > 0 && (
          <div className="solution-features-wrapper">

            <h2>Features</h2>

            <ul className="features-grid">

              {features.map((feature, index) => (
                <li
                  key={index}
                  className="feature-item"
                >
                  <span className="feature-check">
                    ✓
                  </span>

                  {feature}
                </li>
              ))}

            </ul>

          </div>
        )}


        {/* =========================================
            PRICING
        ========================================= */}

        {showPricing && (
          <div className="solution-pricing-wrapper">

            <h2>Pricing</h2>

            <div className="pricing-grid">

              {Object.entries(pricing).map(
                ([key, value]) => (
                  <div
                    key={key}
                    className="pricing-item"
                  >

                    <span className="pricing-label">
                      {key}
                    </span>

                    <span className="pricing-value">
                      {value}
                    </span>

                  </div>
                )
              )}

            </div>

          </div>
        )}

      </div>

    </div>
  );
}

