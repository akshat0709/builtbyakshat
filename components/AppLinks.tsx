import type { AppStoreLink } from "@/data/products";

export function AppLinks({ apps }: { apps: AppStoreLink[] }) {
  return (
    <ul className="mb-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
      {apps.map((app) => (
        <li key={app.url}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={app.qrImage} alt={`QR code for the ${app.audience.toLowerCase()} app on ${app.platform}`} width={120} height={120} className="mb-3 rounded bg-white p-1.5" />
          <a className="link" href={app.url} target="_blank" rel="noopener noreferrer">
            {app.audience} app, {app.platform}
          </a>
        </li>
      ))}
    </ul>
  );
}
