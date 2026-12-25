import type { NextRequest } from "next/server";
import { getProduct } from "@/data/products";
import { ogCard } from "@/lib/og";

export const runtime = "edge";

export function GET(request: NextRequest) {
  return ogCard(getProduct(request.nextUrl.searchParams.get("ref") ?? ""));
}
