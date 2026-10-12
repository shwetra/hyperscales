import Image from "next/image";
import styles from "./page.module.css";

import HomeBanner from "../Components/HomeBanner";
import FAQPage from "../Components/Faqs";
import PartnerSection from "../Components/PartnerHome";
import Footer from "../Components/Footer";
import LeatestNews from "../Components/Leteast";  
import ProductsPage from "../Components/Check";
import HostingSection from "../Components/Cards";
import Testimonial from "../Components/Testimonial";
import Map from "../Components/Map"
import Client from "../Components/Client";

export default function Home() {
  return (
    <div className={styles.page}>
      <HomeBanner/>
      <HostingSection/>
      <Map/>
     
     <Testimonial/>
      <LeatestNews/>
      <PartnerSection/>
    <Client/>
      {/* <ProductsPage/> */}
     
       <FAQPage/>
    </div>
  );
}
