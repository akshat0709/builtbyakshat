import { OG_SIZE, ogCard } from "@/lib/og";

export const runtime = "edge";
export const alt = "Akshat Gupta, full-stack engineer";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard();
}
