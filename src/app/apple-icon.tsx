import { ImageResponse } from "next/og";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        borderRadius: 45,
        background: "#3559e0",
        color: "white",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 140,
        fontWeight: 800,
        paddingBottom: 20,
      }}
    >
      y.
    </div>,
    size,
  );
}
