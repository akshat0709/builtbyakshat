import React from "react";
import type { AppStoreLink } from "@/data/products";

interface ProductAppLinksProps {
  apps: AppStoreLink[];
  compact?: boolean;
}

export function ProductAppLinks({ apps, compact = false }: ProductAppLinksProps) {
  if (!apps || apps.length === 0) return null;

  const HeadingTag = compact ? "h4" : "h2";

  return (
    <div
      className={
        compact
          ? "space-y-2.5"
          : "mb-8 pt-6 border-t border-ink/15 dark:border-cream/15"
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <HeadingTag
          className={
            compact
              ? "font-mono text-xs uppercase tracking-wider font-bold text-charcoal/80 dark:text-stone-light/80"
              : "text-xs font-mono uppercase tracking-wider text-ink/80 dark:text-cream/80 font-bold"
          }
        >
          Public Mobile Apps &amp; Scan-to-Install QR
        </HeadingTag>
        <span className="px-2.5 py-0.5 rounded-full bg-forest text-white border border-ink font-mono text-[10px] font-bold">
          4 Live Apps (iOS + Android)
        </span>
      </div>

      <div
        className={
          compact
            ? "grid grid-cols-1 sm:grid-cols-2 gap-3"
            : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        }
      >
        {apps.map((app) => (
          <div
            key={app.url}
            className="flex flex-col justify-between p-3.5 rounded-xl bg-paper dark:bg-ink-deep border-2 border-ink dark:border-cream/70 shadow-hard-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className={`px-2 py-0.5 rounded-full border border-ink font-mono text-[10px] font-bold text-ink ${
                    app.audience === "Driver" ? "bg-sunny" : "bg-mint"
                  }`}
                >
                  {app.audience}
                </span>
                <span className="font-mono text-[10px] font-bold text-ink/75 dark:text-cream/75">
                  {app.platform}
                </span>
              </div>

              <p className="font-display font-black text-sm text-ink dark:text-cream leading-tight mb-3">
                {app.label}
              </p>

              {/* Scannable QR code */}
              <div className="mx-auto w-28 h-28 p-1.5 rounded-lg bg-white border-2 border-ink flex items-center justify-center mb-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={app.qrImage}
                  alt={`QR code to download ${app.label} on ${app.platform}`}
                  className="w-full h-full object-contain"
                  width={112}
                  height={112}
                />
              </div>
            </div>

            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-sunny text-ink border-2 border-ink font-mono text-[11px] font-bold hover:bg-sunny/85 shadow-hard-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <span>{app.platform}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
