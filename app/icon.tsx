import { ImageResponse } from "next/og";

export const size = {
  width: 192,
  height: 192,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#304a3c",
          color: "#f7f6f0",
          fontSize: 58,
          fontWeight: 600,
          letterSpacing: "-3px",
        }}
      >
        HDS
      </div>
    ),
    size
  );
}