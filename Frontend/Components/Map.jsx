"use client";
import React from "react";
import Image from "next/image";

export default function Map() {
  return (
    <div style={{ width: "100%" }}>
      <Image
        src="/Images/map1.jpeg"
        alt="Map"
        width={1920}
        height={1080}
        style={{
          width: "100%",
          height: "auto",
        }}
      />
    </div>
  );
}