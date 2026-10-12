// import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap-icons/font/bootstrap-icons.css";

// import Navbar from "../Components/Navbar";
// import Footer from "../Components/Footer";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata = {
//   metadataBase: new URL("https://www.hyperscales.in"),

//   title: {
//     default: "Hyper Scales | VPS, Web Hosting & Cloud Hosting in India",
//     template: "%s | Hyper Scales",
//   },

//   description:
//     "Hyper Scales provides high-performance VPS, web hosting, cloud hosting, dedicated servers, GPU cloud, CDN and managed server solutions in India with reliable infrastructure and 24/7 support.",

//   keywords: [
//     "Hyper Scales",
//     "Hyper Scales Hosting",
//     "web hosting India",
//     "VPS hosting India",
//     "VPS server India",
//     "cloud hosting India",
//     "cloud server India",
//     "dedicated server India",
//     "GPU cloud India",
//     "GPU server India",
//     "managed VPS",
//     "managed server",
//     "Linux VPS",
//     "Windows VPS",
//     "NVMe VPS",
//     "high performance VPS",
//     "business web hosting",
//     "enterprise hosting",
//     "CDN India",
//     "server hosting India",
//     "virtual private server",
//     "cloud infrastructure",
//     "data center India",
//   ],

//   authors: [
//     {
//       name: "Hyper Scales",
//       url: "https://www.hyperscales.in",
//     },
//   ],

//   creator: "Hyper Scales",
//   publisher: "Hyper Scales",

//   alternates: {
//     canonical: "https://www.hyperscales.in/",
//   },

//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       "max-image-preview": "large",
//       "max-snippet": -1,
//       "max-video-preview": -1,
//     },
//   },

//   openGraph: {
//     type: "website",
//     locale: "en_IN",
//     url: "https://www.hyperscales.in/",
//     siteName: "Hyper Scales",
//     title: "Hyper Scales | VPS, Web Hosting & Cloud Hosting in India",
//     description:
//       "High-performance VPS, web hosting, cloud hosting, dedicated servers, GPU cloud and managed infrastructure solutions in India.",
//     images: [
//       {
//         url: "/vercel.svg",
//         width: 1200,
//         height: 630,
//         alt: "Hyper Scales - VPS, Web Hosting and Cloud Hosting",
//       },
//     ],
//   },

//   twitter: {
//     card: "summary_large_image",
//     title: "Hyper Scales | VPS, Web Hosting & Cloud Hosting",
//     description:
//       "High-performance VPS, web hosting, cloud hosting, dedicated servers and GPU cloud solutions in India.",
//     images: ["/vercel.svg"],
//   },

//   icons: {
//     icon: "/vercel.svg",
//     shortcut: "/vercel.svg",
//     apple: "/apple-touch-icon.png",
//   },

//   category: "technology",
// };

// export default function RootLayout({ children }) {
//   return (
//     <html
//       lang="en"
//       className={`${geistSans.variable} ${geistMono.variable}`}
//     >
//       <body>
//         <Navbar />

//         {children}

//         <Footer />
//       </body>
//     </html>
//   );
// }






import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";                    // 👈 ADDED
import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://www.hyperscales.in"),

  title: {
    default: "Hyper Scales | VPS, Web Hosting & Cloud Hosting in India",
    template: "%s | Hyper Scales",
  },

  description:
    "Hyper Scales provides high-performance VPS, web hosting, cloud hosting, dedicated servers, GPU cloud, CDN and managed server solutions in India with reliable infrastructure and 24/7 support.",

  keywords: [
    "Hyper Scales",
    "Hyper Scales Hosting",
    "web hosting India",
    "VPS hosting India",
    "VPS server India",
    "cloud hosting India",
    "cloud server India",
    "dedicated server India",
    "GPU cloud India",
    "GPU server India",
    "managed VPS",
    "managed server",
    "Linux VPS",
    "Windows VPS",
    "NVMe VPS",
    "high performance VPS",
    "business web hosting",
    "enterprise hosting",
    "CDN India",
    "server hosting India",
    "virtual private server",
    "cloud infrastructure",
    "data center India",
  ],

  authors: [
    {
      name: "Hyper Scales",
      url: "https://www.hyperscales.in",
    },
  ],

  creator: "Hyper Scales",
  publisher: "Hyper Scales",

  alternates: {
    canonical: "https://www.hyperscales.in/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.hyperscales.in/",
    siteName: "Hyper Scales",
    title: "Hyper Scales | VPS, Web Hosting & Cloud Hosting in India",
    description:
      "High-performance VPS, web hosting, cloud hosting, dedicated servers, GPU cloud and managed infrastructure solutions in India.",
    images: [
      {
        url: "/vercel.svg",
        width: 1200,
        height: 630,
        alt: "Hyper Scales - VPS, Web Hosting and Cloud Hosting",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Hyper Scales | VPS, Web Hosting & Cloud Hosting",
    description:
      "High-performance VPS, web hosting, cloud hosting, dedicated servers and GPU cloud solutions in India.",
    images: ["/vercel.svg"],
  },

  icons: {
    icon: "/vercel.svg",
    shortcut: "/vercel.svg",
    apple: "/apple-touch-icon.png",
  },

  category: "technology",

  // 👇 ADDED — Google Site Verification
  verification: {
    google: "H55Ozmihf_ra0DvOh1lH-81eyNPhs0om0kvfceU22wY",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        {/* Optional: speeds up gtag.js load */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
      </head>
      <body>
        <Navbar />

        {children}

        <Footer />

        {/* 👇 ADDED — Google Ads gtag.js (external script) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17024484134"
          strategy="afterInteractive"
        />

        {/* 👇 ADDED — Google Ads config (inline script) */}
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17024484134');
          `}
        </Script>
      </body>
    </html>
  );
}