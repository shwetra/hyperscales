"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function ServiceBanner() {
  const pathname = usePathname();

  const [video, setVideo] = useState("");
  const [loading, setLoading] = useState(true);

  const routeMap = {
    "/web-hosting": "Web Hosting",
    "/vps-hosting": "vps",
    "/dedicated-server": "dedicated",
    "/gpu": "gpu",
  };

  useEffect(() => {
    const getBanner = async () => {
      try {
        const apiName = routeMap[pathname];

        if (!apiName) {
          setLoading(false);
          return;
        }

        const res = await fetch(
          `https://prodapi.hyperscales.in/api/video/name/${encodeURIComponent(apiName)}`
        );

        const data = await res.json();

        if (data.success) {
          setVideo(data.data.video);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    getBanner();
  }, [pathname]);

  const styles = {
    banner: {
      width: "100%",
    //   height: "550px",
      overflow: "hidden",
      position: "relative",
      background: "#000",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },

    video: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },

    loading: {
      width: "100%",
    //   height: "550px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontSize: "20px",
      fontWeight: "600",
      color: "#555",
    },

    noVideo: {
      width: "100%",
    //   height: "550px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#f5f5f5",
      color: "#888",
      fontSize: "18px",
    },
  };

  if (loading) {
    return <div style={styles.loading}>Loading...</div>;
  }

  return (
    <section style={styles.banner}>
      {video ? (
        // <video
        //   src={video}
        //   autoPlay
        //   muted
        // //   loop
        //   playsInline
        //   style={styles.video}
        // />


       
<video
  key={video}
  src={video}
  autoPlay
  muted={pathname !== "/gpu"}
  loop={pathname === "/gpu"}
  playsInline
  preload="auto"
  style={styles.video}
/>
      ) : (
        <div style={styles.noVideo}>No Banner Available</div>
      )}
    </section>
  );
}