import { ImageResponse } from "next/og";
export const alt = "Yasser Etebbai — IA, Data & Développement web";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#f5f6fa",
        padding: "70px 80px",
        flexDirection: "column",
        fontFamily: "sans-serif",
        color: "#1b2540",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 22, fontSize: 24 }}
      >
        <span
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#3559e0",
            borderRadius: 20,
            width: 65,
            height: 65,
            color: "white",
            fontWeight: 800,
            fontSize: 45,
          }}
        >
          y.
        </span>
        Yasser Etebbai
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 85,
          fontWeight: 800,
          lineHeight: 1.07,
          letterSpacing: -4,
          marginTop: 45,
        }}
      >
        <span>Des idées. Du code.</span>
        <span style={{ color: "#3559e0" }}>De l’impact.</span>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 23,
          marginTop: 37,
          color: "#647089",
        }}
      >
        Intelligence artificielle · Data Science · Produits web
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 19,
          marginTop: 36,
          color: "#647089",
        }}
      >
        Rabat, Maroc · github.com/yasukeo
      </div>
    </div>,
    size,
  );
}
