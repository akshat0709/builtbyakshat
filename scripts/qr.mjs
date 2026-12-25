import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import QRCode from "qrcode";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const outputDir = path.join(rootDir, "public", "qr");

// Canonical site URL
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://builtbyakshat.vercel.app";

// Slugs from the product registry
const slugs = [
  "opsly",
  "receipt-verifier",
  "orange-taxi",
  "autonomous-rescue-robot",
  "animal-detection",
  "sentinelfl",
  "foodbridge",
  "trojan-demo",
];

// Public Orange Taxi mobile store apps (scan-to-install QR codes)
const orangeTaxiApps = [
  {
    file: "orange-taxi-rider-ios.svg",
    url: "https://apps.apple.com/app/orange-taxi/id6841031813",
  },
  {
    file: "orange-taxi-rider-android.svg",
    url: "https://play.google.com/store/apps/details?id=com.orangetaxi.rider",
  },
  {
    file: "orange-taxi-driver-ios.svg",
    url: "https://apps.apple.com/app/id6841032658",
  },
  {
    file: "orange-taxi-driver-android.svg",
    url: "https://play.google.com/store/apps/details?id=com.orangetaxi.chauffeur",
  },
];

async function generateQRCodes() {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log(`Generating QR codes for site: ${siteUrl}`);

  for (const slug of slugs) {
    const targetUrl = `${siteUrl}/?ref=qr-${slug}`;
    const filePath = path.join(outputDir, `${slug}.png`);

    await QRCode.toFile(filePath, targetUrl, {
      width: 512,
      margin: 2,
      color: {
        dark: "#1A1A1A",
        light: "#FFFFFF",
      },
      errorCorrectionLevel: "M",
    });

    console.log(`✓ Generated ${slug}.png -> ${targetUrl}`);
  }

  for (const app of orangeTaxiApps) {
    const filePath = path.join(outputDir, app.file);
    const svg = await QRCode.toString(app.url, {
      type: "svg",
      margin: 1,
      color: {
        dark: "#1A1A1A",
        light: "#FFFFFF",
      },
      errorCorrectionLevel: "M",
    });
    fs.writeFileSync(filePath, svg, "utf8");
    console.log(`✓ Generated ${app.file} -> ${app.url}`);
  }

  console.log("All QR codes generated in public/qr/");
}

generateQRCodes().catch((err) => {
  console.error("Error generating QR codes:", err);
  process.exit(1);
});
