// "use client";

// import Image from "next/image";
// import { FaArrowRight } from "react-icons/fa";
// import "./HostingSection.css";
// import { useRouter } from "next/navigation";

// export default function HostingSection() {
//  const cards = [
//   {
//     title: "Web Hosting",
//     subtitle: "Best for Small Business",
//     image: "/Images/3.png",
//     badge: "Recommended",
//     badgeColor: "#42D46B",
//     link: "/web-hosting",
//   },
//   {
//     title: "Cloud Hosting",
//     subtitle: "Best for Startup",
//     image: "/Images/1.png",
//     link: "/cloud-hosting",
//   },
//   {
//     title: "Shared Hosting",
//     subtitle: "Best for Large Business",
//     image: "/Images/2.png",
//     badge: "Most Popular",
//     badgeColor: "#FFC83D",
//     link: "/shared-hosting",
//   },
//   {
//     title: "VPS Hosting",
//     subtitle: "Best for Enterprise",
//     image: "/Images/4.png",
//     link: "/vps-hosting",
//   },
// ];

//   return (
//     <section className="hosting-section">

//       {/* Top */}
//       <div className="hosting-top">

//         <div className="hosting-left">

//           <span className="tag">Affordable Hosting</span>

//           <h2>
//             Tailored hosting solutions for every business need
//           </h2>

//           <p>
//             Experience ultra-fast loading speeds globally for seamless
//             performance and reliability anywhere in the world.
//           </p>

//         </div>

//         <Card data={cards[0]} />

//       </div>

//       {/* Bottom */}

//       <div className="hosting-bottom">

//         {cards.slice(1).map((item, index) => (
//           <Card key={index} data={item} />
//         ))}

//       </div>

//     </section>
//   );
// }

// function Card({ data }) {
//   const router = useRouter();

//   return (
//     <div
//   className="hosting-card"
//   onClick={() => router.push(data.link)}
// >

//       {data.badge && (
//         <span
//           className="badge"
//           style={{ background: data.badgeColor }}
//         >
//           {data.badge}
//         </span>
//       )}

//       <div className="card-header">
//         <div className="icon">
//           <Image
//             src={data.image}
//             alt={data.title}
//             width={50}
//             height={50}
//           />
//         </div>

//         <div>
//           <h3>{data.title}</h3>
//           <span className="newspan">{data.subtitle}</span>
//         </div>
//       </div>

//       <p>
//         Web hosting providers deliver fast, secure, and reliable hosting
//         solutions for websites, email, and online businesses.
//       </p>

//       <button
//         onClick={() => router.push(data.link)}
//         className="pricing-btn"
//       >
//         <FaArrowRight />
//         See Pricing
//       </button>

//     </div>
//   );
// }



"use client";

import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";
import "./HostingSection.css";
import { useRouter } from "next/navigation";

export default function HostingSection() {
const cards = [
    {
      title: "Web Hosting",
      subtitle: "Best for Small Business",
      image: "/Images/11.png",
      
      link: "/web-hosting",
      description: "Get secure, high-speed web hosting, VPS, dedicated servers, and cloud solutions with Hyperscale Relabel Hosting. Optimized for performance, security, and scalability."
    },
    {
      title: "VPS Server",
      subtitle: "Best for Enterprise",
      badge: "Recommended",
      badgeColor: "#42D46B",
      image: "/Images/12.png",
      link: "/vps-hosting",
      description: "Get dedicated resources and full control with Hyperscale Relabel Hosting VPS hosting. Enjoy scalability, security, and lightning-fast performance."
    },
    {
      title: "Dedicated Server",
      subtitle: "Best for Large Business",
      image: "/Images/13.png",
      badge: "Most Popular",
      badgeColor: "#FFC83D",
      link: "/dedicated-server",
      description: "Get powerful dedicated servers with Hyperscale Relabel Hosting. Full control, high security, and maximum performance for your business applications."
    },
   
     {
      title: "GPU on Cloud",
      subtitle: "Best for Startup",
      image: "/Images/14.png",
      link: "/gpu",
      description: "Leverage powerful GPU cloud infrastructure for accelerated computing, deep learning, 3D rendering, and high-end performance—secure, scalable, and ready for intensive workloads."
    },
  ];

  return (
    <section className="hosting-section">

      {/* Desktop Layout */}
      <div className="hosting-desktop">
        {/* Top */}
        <div className="hosting-top">
          <div className="hosting-left">
            <span className="tag">Affordable Hosting</span>
            <h2>
              Tailored hosting solutions for every business need
            </h2>
            <p>
              Experience ultra-fast loading speeds globally for seamless
              performance and reliability anywhere in the world.
            </p>
          </div>
          <Card data={cards[0]} />
        </div>

        {/* Bottom */}
        <div className="hosting-bottom">
          {cards.slice(1).map((item, index) => (
            <Card key={index} data={item} />
          ))}
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="hosting-mobile">
        {/* Mobile Header */}
        <div className="hosting-mobile-header">
          <span className="tag">Affordable Hosting</span>
          <h2>
            Tailored hosting solutions for every business need
          </h2>
          <p>
            Experience ultra-fast loading speeds globally for seamless
            performance and reliability anywhere in the world.
          </p>
        </div>

        {/* Mobile Cards Grid - 2x2 */}
        <div className="hosting-mobile-grid">
          {cards.map((item, index) => (
            <Card key={index} data={item} />
          ))}
        </div>
      </div>

    </section>
  );
}

function Card({ data }) {
  const router = useRouter();

  return (
    <div
      className="hosting-card"
      onClick={() => router.push(data.link)}
    >
      {data.badge && (
        <span
          className="badge"
          style={{ background: data.badgeColor }}
        >
          {data.badge}
        </span>
      )}

      <div className="card-header">
        <div className="icon">
          <Image
            src={data.image}
            alt={data.title}
            width={50}
            height={50}
          />
        </div>

        <div>
          <h3>{data.title}</h3>
          <span className="subtitle-text">{data.subtitle}</span>
        </div>
      </div>

      <p>{data.description}</p>

      <button
        onClick={() => router.push(data.link)}
        className="pricing-btn"
      >
        <FaArrowRight />
        See Pricing
      </button>

    </div>
  );
}