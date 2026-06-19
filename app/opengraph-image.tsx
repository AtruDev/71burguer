import { ImageResponse } from "next/og";

// Gera dinamicamente a og:image (1200x630) com a identidade do 71Burguer.
// Substituir por uma foto real do burguer quando o cliente enviar.
export const runtime = "edge";
export const alt = "71Burguer — Hambúrguer Artesanal em Pituba, Salvador";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#1A1A1A",
          backgroundImage:
            "radial-gradient(circle at 50% 0%, #2a2a2a 0%, #1A1A1A 60%)",
          fontFamily: "sans-serif",
          padding: "64px",
        }}
      >
        <div
          style={{
            fontSize: 40,
            fontWeight: 900,
            color: "#F5A623",
            letterSpacing: 4,
            marginBottom: 8,
          }}
        >
          71BURGUER
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 88,
            fontWeight: 900,
            color: "#F7F4EF",
            textAlign: "center",
            lineHeight: 1.05,
            textTransform: "uppercase",
          }}
        >
          Três Carnes. Muito Cheddar.
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 30,
            color: "#F7F4EF",
            opacity: 0.85,
          }}
        >
          O burguer mais farto de Pituba, Salvador — BA
        </div>
        <div
          style={{
            marginTop: 40,
            display: "flex",
            alignItems: "center",
            backgroundColor: "#25D366",
            color: "#0b3d20",
            fontSize: 28,
            fontWeight: 800,
            padding: "16px 40px",
            borderRadius: 999,
          }}
        >
          Peça agora pelo WhatsApp
        </div>
      </div>
    ),
    { ...size },
  );
}
