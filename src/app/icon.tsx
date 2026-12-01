import { ImageResponse } from "next/og";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";
export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        borderRadius: 20,
        background: "#3559e0",
        color: "white",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 50,
        fontWeight: 800,
        paddingBottom: 8,
      }}
    >
      y.
    </div>,
    size,
  );
}
