import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lab",
  description: "A sticker pile, a honking taxi and other small toys by Akshat Gupta.",
  alternates: { canonical: "/lab" },
};

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return children;
}
