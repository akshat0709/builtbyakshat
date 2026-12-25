import { profile } from "@/data/profile";
import { SITE_URL } from "@/lib/site";

export function GET() {
  const card = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${profile.name}`,
    "N:Gupta;Akshat;;;",
    `EMAIL;TYPE=INTERNET,HOME:${profile.email}`,
    `URL;TYPE=WORK:${SITE_URL}`,
    `X-SOCIALPROFILE;TYPE=github:${profile.github}`,
    `X-SOCIALPROFILE;TYPE=linkedin:${profile.linkedin}`,
    "TITLE:Full-Stack Engineer",
    "END:VCARD",
  ].join("\r\n");
  return new Response(card, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="Akshat_Gupta.vcf"',
      "Cache-Control": "public, max-age=86400",
    },
  });
}
