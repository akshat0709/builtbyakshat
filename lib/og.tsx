import { ImageResponse } from "next/og";
import { STATUS_LABEL, type Product } from "@/data/products";
import { profile } from "@/data/profile";

export const OG_SIZE = { width: 1200, height: 630 };

/** Link preview card. Edge runtime only: fonts are fetched from the bundle. */
export async function ogCard(product?: Product) {
  const [bold, medium] = await Promise.all([
    fetch(new URL("../app/fonts/archivo-narrow-latin-700-normal.woff", import.meta.url)).then((r) => r.arrayBuffer()),
    fetch(new URL("../app/fonts/archivo-narrow-latin-500-normal.woff", import.meta.url)).then((r) => r.arrayBuffer()),
  ]);
  const title = product ? product.name : profile.name;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#12100E", color: "#F1E9DE", padding: "64px 72px", fontFamily: "Archivo", fontWeight: 500 }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: title.length > 20 ? 104 : 150, fontWeight: 700, lineHeight: 0.95 }}>{title}</div>
          <div style={{ marginTop: 32, fontSize: 38, lineHeight: 1.3, maxWidth: 1000 }}>
            {product ? product.oneLiner : "Full-stack engineer. Business software, ride dispatch, signed receipts and intrusion detection, explained in detail."}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 32, borderTop: "3px solid #FF8A3D", paddingTop: 24 }}>
          <div style={{ display: "flex" }}>{product ? `A project by ${profile.name}` : profile.location}</div>
          {product && <div style={{ display: "flex", color: "#FF8A3D" }}>{STATUS_LABEL[product.status]}</div>}
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Archivo", data: bold, weight: 700 },
        { name: "Archivo", data: medium, weight: 500 },
      ],
    }
  );
}
