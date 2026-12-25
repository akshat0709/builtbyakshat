import type { Metadata } from "next";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { HomeInteractiveView } from "@/components/ui/HomeInteractiveView";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <AnalyticsTracker refSlug="none" />
      <HomeInteractiveView />
    </>
  );
}
