"use client";

import React from "react";
import Image from "next/image";
import ServiceBanner from "../../Components/ServiceBanner";
import "./gpu.css"
import ModelViewer from "../../Components/ModelViewer";

export default function LoadingPage() {
  return (
    <div style={{ width: "100%" }}>
     <ServiceBanner/>

     {/* ⬇️⬇️⬇️ NEW GPU CLOUD MARKETING SECTION ⬇️⬇️⬇️ */}
<section className="gpu-cloud-section">
  <div className="gpu-cloud-inner">

    <h2 className="gpu-title">
      What is <span className="gpu-gradient">GPU Cloud?</span>
    </h2>

    <p className="gpu-intro">
      A GPU, short for Graphics Processing Unit, is like a super multi-tasker
      that can handle tons of jobs at the same time. CPUs, the trade-school
      stars of computers, are awesome at doing one thing after another. But GPUs
      are designed to tackle many jobs all at once, so they shine in tasks that
      call for quick, large-scale processing. Hyperscale’s GPU Cloud combines
      the powerful capability of GPUs with the stretchability of the cloud. This
      means you can tap into big-time computing that’s usually only for big
      companies, and you don’t have to buy expensive gear to do it.
    </p>

    {/* ---- Why choose ---- */}
    <h3 className="gpu-h3">Why Choose GPU Cloud Hosting?</h3>

    <div className="gpu-benefits">
      <div className="gpu-benefit-card">
        <h4>Faster Results</h4>
        <p>
          From training AI to rendering stunning graphics, GPU Cloud slices
          through processing times and helps you see results faster.
        </p>
      </div>
      <div className="gpu-benefit-card">
        <h4>Save Cash Fast</h4>
        <p>
          Buying and maintaining high-end GPUs can be expensive. With
          Hyperscale, you rent GPU servers only when needed — no huge upfront
          costs.
        </p>
      </div>
      <div className="gpu-benefit-card">
        <h4>Grow When You’re Ready</h4>
        <p>
          Start small or scale up easily. Add or remove resources as your
          project changes, with zero downtime.
        </p>
      </div>
      <div className="gpu-benefit-card">
        <h4>Works with What You Know</h4>
        <p>
          GPU servers support popular tools like TensorFlow, PyTorch, and CUDA,
          so you can start working immediately.
        </p>
      </div>
      <div className="gpu-benefit-card">
        <h4>Secure and Steady</h4>
        <p>
          Our team monitors everything 24/7, with firewalls and DDoS protection
          to keep your data safe.
        </p>
      </div>
    </div>

    {/* ---- Where to use ---- */}
    <h3 className="gpu-h3">Where You Can Use GPU Cloud</h3>

    <div className="gpu-use">
      <div className="gpu-use-card">
        <h4>AI &amp; Machine Learning</h4>
        <p>Train cutting-edge models quickly.</p>
      </div>
      <div className="gpu-use-card">
        <h4>Big Data &amp; Analytics</h4>
        <p>Process complex data efficiently.</p>
      </div>
      <div className="gpu-use-card">
        <h4>3D Rendering &amp; Gaming</h4>
        <p>Build AR/VR, animations, and games.</p>
      </div>
      <div className="gpu-use-card">
        <h4>Scientific Research</h4>
        <p>Run simulations and experiments faster.</p>
      </div>
    </div>

    {/* ---- Why Hyperscale ---- */}
    <h3 className="gpu-h3">Why Pick Hyperscale?</h3>
    <p>
      At Hyperscale, we offer more than server space — we provide smart
      solutions that grow with your business. Our GPU Cloud hosting gives
      startups, developers, and large companies the same firepower tech giants
      use, without sky-high bills.
    </p>

    {/* ---- Final thoughts ---- */}
    <h3 className="gpu-h3">Final Thoughts</h3>
    <p>
      Future computing runs on GPUs, and the cloud has never made them this
      affordable and accessible. Hyperscale GPU Cloud offers blazing speed,
      cloud flexibility, and security so your business can grow worry-free.
      Jump in and feel the power of Hyperscale GPU Cloud hosting.
    </p>

    {/* ---- FAQ ---- */}
    <h3 className="gpu-h3">FAQs</h3>

    <div className="gpu-faq">
      {[
        {
          q: "What’s the big difference between GPU Cloud and CPU Cloud?",
          a: "CPUs handle regular tasks like champs, but GPUs crush heavy, chunked tasks all at once. So, GPU Cloud is where AI, data crunching, and visual rendering live.",
        },
        {
          q: "Who’s the perfect fit for GPU Cloud hosting?",
          a: "Startups, devs, researchers, and big businesses diving into AI, 3D design, massive data, or video editing.",
        },
        {
          q: "Is GPU Cloud hosting easy on the wallet?",
          a: "Totally. Hyperscale keeps it wallet-friendly with pay-as-you-go GPU servers, so you’re charged only for what you burn.",
        },
        {
          q: "Can I scale resources up or down anytime?",
          a: "For sure. Scale anything up or down in seconds, and it’s all smooth — no downtime at all.",
        },
      ].map((item, i) => (
        <details key={i} className="gpu-faq-item">
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>

    {/* ---- CTA ---- */}
    <div className="gpu-cta">
      <h3 className="gpu-cta-title">
        Feel the Power of Hyperscale GPU Cloud
      </h3>
      <p>
        Ready to put GPU-grade compute behind your next AI, rendering, or
        analytics project? Get in touch with us today and start building on
        Hyperscale GPU Cloud.
      </p>
      <p>
        Blazing speed. Cloud flexibility. Enterprise security — all without the
        sky-high bills.
      </p>
    </div>

  </div>
</section>
{/* ⬆️⬆️⬆️ END NEW GPU CLOUD MARKETING SECTION ⬆️⬆️⬆️ */}





{/* 3D Model — auto 360° + cursor drag */}
<div style={{ marginTop: "60px" }}>
  <ModelViewer url="/glb/aa.glb" />
</div>




    </div>
  );
}