export function SpaceBg() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
        background:
          "linear-gradient(160deg, #070A12 0%, #0B1630 50%, #070A12 100%)",
      }}
    >
      {/* Nebula blobs */}
      <div
        style={{
          position: "absolute",
          top: "-10%",
          left: "-15%",
          width: "60%",
          height: "55%",
          background:
            "radial-gradient(ellipse, rgba(25,230,255,0.07) 0%, transparent 65%)",
          filter: "blur(60px)",
          animation: "floatBlob 12s ease-in-out infinite",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "-10%",
          width: "55%",
          height: "50%",
          background:
            "radial-gradient(ellipse, rgba(178,76,255,0.08) 0%, transparent 65%)",
          filter: "blur(60px)",
          animation: "floatBlobSlow 15s ease-in-out infinite reverse",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "40%",
          width: "40%",
          height: "40%",
          background:
            "radial-gradient(ellipse, rgba(255,79,216,0.04) 0%, transparent 65%)",
          filter: "blur(40px)",
          animation: "floatBlob 18s ease-in-out infinite 5s",
        }}
      />

      {/* Particle dots */}
      <svg
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: 0.4,
        }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="dots"
            x="0"
            y="0"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="40" cy="40" r="0.8" fill="#A6B0C3" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
      </svg>

      {/* Grid lines */}
      <svg
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: 0.04,
        }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="grid"
            x="0"
            y="0"
            width="100"
            height="100"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 100 0 L 0 0 0 100"
              fill="none"
              stroke="#19E6FF"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
}
