"use client";

import { ArrowRight } from "lucide-react";
import createGlobe, { COBEOptions } from "cobe"
import { useCallback, useEffect, useRef, useState } from "react"

export default function Featured_05() {
  return (
    <section style={{
      position: "relative",
      width: "100%",
      margin: "0 auto",
      overflow: "hidden",
      borderRadius: "1.5rem",
      background: "#f5f5f5",
      border: "1px solid #e5e5e5",
      boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
      padding: "4rem",
      paddingLeft: "2.5rem",
      paddingRight: "2.5rem",
    }}>
      <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "2.5rem",
      }}>
        {/* Text on the left - exactly like the original */}
        <div style={{ zIndex: 10, maxWidth: "36rem", textAlign: "left" }}>
          <h1 style={{ fontSize: "1.875rem", fontWeight: 400, color: "#111827" }}>
            Powering the future with <span style={{ color: "#6366f1" }}>Space Clarke</span>{" "}
            <span style={{ color: "#6b7280" }}>Advancing LEO satellite communications, AI-driven aviation systems, and next-generation space infrastructure across South Asia and beyond.</span>
          </h1>
          <button style={{
            marginTop: "1.5rem",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            borderRadius: "9999px",
            background: "#131313",
            color: "#fff",
            padding: "0.5rem 1.25rem",
            fontSize: "0.875rem",
            fontWeight: 600,
            border: "none",
            cursor: "pointer",
          }}
          onClick={() => {
            const el = document.getElementById("features");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}>
            Explore Our Work <ArrowRight style={{ width: 16, height: 16 }} />
          </button>
        </div>
        {/* Globe on the right - exactly like the original: -bottom-20 -right-40 scale-150 */}
        <div style={{ position: "relative", height: "180px", width: "100%", maxWidth: "36rem" }}>
          <Globe style={{
            position: "absolute",
            bottom: "-5rem",
            right: "-10rem",
            transform: "scale(1.5)",
          }} />
        </div>
      </div>
    </section>
  );
}

const GLOBE_CONFIG: COBEOptions = {
  width: 800,
  height: 800,
  onRender: () => {},
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.3,
  dark: 0,
  diffuse: 0.4,
  mapSamples: 16000,
  mapBrightness: 1.2,
  baseColor: [1, 1, 1],
  markerColor: [251 / 255, 100 / 255, 21 / 255],
  glowColor: [1, 1, 1],
  markers: [
    { location: [14.5995, 120.9842], size: 0.03 },
    { location: [19.076, 72.8777], size: 0.1 },
    { location: [23.8103, 90.4125], size: 0.05 },
    { location: [30.0444, 31.2357], size: 0.07 },
    { location: [39.9042, 116.4074], size: 0.08 },
    { location: [-23.5505, -46.6333], size: 0.1 },
    { location: [19.4326, -99.1332], size: 0.1 },
    { location: [40.7128, -74.006], size: 0.1 },
    { location: [34.6937, 135.5022], size: 0.05 },
    { location: [41.0082, 28.9784], size: 0.06 },
  ],
}

export function Globe({
  style,
  config = GLOBE_CONFIG,
}: {
  style?: React.CSSProperties
  config?: COBEOptions
}) {
  let phi = 0
  let width = 0
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerInteracting = useRef(null)
  const pointerInteractionMovement = useRef(0)
  const [r, setR] = useState(0)

  const updatePointerInteraction = (value: any) => {
    pointerInteracting.current = value
    if (canvasRef.current) {
      canvasRef.current.style.cursor = value ? "grabbing" : "grab"
    }
  }

  const updateMovement = (clientX: any) => {
    if (pointerInteracting.current !== null) {
      const delta = clientX - pointerInteracting.current
      pointerInteractionMovement.current = delta
      setR(delta / 200)
    }
  }

  const onRender = useCallback(
    (state: Record<string, any>) => {
      if (!pointerInteracting.current) phi += 0.005
      state.phi = phi + r
      state.width = width * 2
      state.height = width * 2
    },
    [r],
  )

  const onResize = () => {
    if (canvasRef.current) {
      width = canvasRef.current.offsetWidth
    }
  }

  useEffect(() => {
    window.addEventListener("resize", onResize)
    onResize()

    const globe = createGlobe(canvasRef.current!, {
      ...config,
      width: width * 2,
      height: width * 2,
      onRender,
    })

    setTimeout(() => (canvasRef.current!.style.opacity = "1"))
    return () => globe.destroy()
  }, [])

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        margin: "0 auto",
        aspectRatio: "1/1",
        width: "100%",
        maxWidth: "600px",
        ...style,
      }}
    >
      <canvas
        style={{
          width: "100%",
          height: "100%",
          opacity: 0,
          transition: "opacity 0.5s",
          contain: "layout paint size",
        }}
        ref={canvasRef}
        onPointerDown={(e) =>
          updatePointerInteraction(
            e.clientX - pointerInteractionMovement.current,
          )
        }
        onPointerUp={() => updatePointerInteraction(null)}
        onPointerOut={() => updatePointerInteraction(null)}
        onMouseMove={(e) => updateMovement(e.clientX)}
        onTouchMove={(e) =>
          e.touches[0] && updateMovement(e.touches[0].clientX)
        }
      />
    </div>
  )
}
