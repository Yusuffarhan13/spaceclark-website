"use client";

import { useEffect, useState } from "react";

interface Feature1Props {
  title: string;
  description?: string;
  imageSrc: string;
  imageAlt?: string;
}

export const Feature1 = ({
  title = "Blocks built with Shadcn & Tailwind",
  description = "Hundreds of finely crafted components built with React, Tailwind and Shadcn UI.",
  imageSrc = "https://shadcnblocks.com/images/block/placeholder-1.svg",
  imageAlt = "placeholder hero",
}: Feature1Props) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section style={{
      position: "relative",
      width: "100%",
      margin: "0 auto",
      overflow: "hidden",
      borderRadius: "1.5rem",
      background: "#f5f5f5",
      border: "1px solid #e5e5e5",
      boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)",
      backdropFilter: "blur(10px)",
      padding: isMobile ? "1.5rem" : "4rem",
    }}>
      <div style={{
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        alignItems: "flex-start",
        justifyContent: "flex-start",
        gap: isMobile ? "1.5rem" : "4rem",
      }}>
        {!isMobile && (
          <div style={{ width: "100%", maxWidth: "36rem" }}>
            <img
              src={imageSrc}
              alt={imageAlt}
              style={{ height: "32rem", width: "100%", borderRadius: "0.75rem", objectFit: "cover", aspectRatio: "3/4" }}
            />
          </div>
        )}
        <div style={{ zIndex: 10, maxWidth: isMobile ? "100%" : "36rem", textAlign: "left" }}>
          <h1 style={{ fontSize: isMobile ? "1.1rem" : "1.7rem", fontWeight: 400, color: "#111827", wordSpacing: "0.25rem", lineHeight: 1.8 }}>
            {title}{" "}
            <span style={{ color: "#6b7280" }}>{description}</span>
          </h1>
        </div>
      </div>
    </section>
  );
};
