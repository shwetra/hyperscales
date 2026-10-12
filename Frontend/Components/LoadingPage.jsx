"use client";

import React from "react";
import "./Loading.css";

export default function LoadingPage() {
  return (
    <div className="loading-container">
      <video
        className="loading-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/Images/loding1.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}