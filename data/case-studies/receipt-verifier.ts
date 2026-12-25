import type { CaseStudy } from "./types";

export const receiptVerifier: CaseStudy = {
  overview: {
    intro: [
      "Receipt Verifier (called Unforged inside the app) lets a charity issue a donation receipt with a digital signature. A verifier can then prove that the charity issued it and that nothing has changed since.",
      "It covers receipts used for tax deductions under Sections 80G and 80GGC in India. The cryptographic core is C++ with libsodium. Around it sit a FastAPI backend, a PostgreSQL or SQLite database and a React app.",
    ],
    why: "It began as a cryptography assignment for a team of four. The question was how to make a receipt that proves itself without contacting the issuer.",
    users: "Charities and political parties that issue receipts, and the people who check them, such as auditors.",
    approach: [
      "Turn the receipt into one exact sequence of bytes, sign those bytes, and check the signature later with the charity's public key. Changing any field changes the bytes, so the old signature stops matching.",
      "A signature cannot show that a receipt was already used. For that, the system keeps a record of claimed receipts and refuses a second claim.",
    ],
    contribution: {
      summary: "I built the application layer on top of the team's signing core, in one branch of 61 files.",
      items: [
        "The strict C++ decoder, QR format and command-line tool the backend calls",
        "Encrypted key storage with a passphrase",
        "The FastAPI backend: accounts, key registry, issuing, verification, claims and audit log",
        "PDF receipts with an embedded QR code",
        "The React app, including the tamper lab",
        "Docker Compose setup and API tests",
      ],
      others: "My teammates wrote the receipt encoder, the signature verification function, the first signing demo, and the threat model and report.",
    },
  },
  stack: [
    { area: "Cryptographic core", items: [
      { name: "C++17 and libsodium", why: "libsodium provides well-reviewed Ed25519, Argon2id and secret-key encryption, so none of it is hand-written." },
    ] },
    { area: "Backend", items: [
      { name: "FastAPI and Pydantic", why: "Validates every field at the edge and converts rupees to whole paise with decimals." },
      { name: "SQLAlchemy", why: "SQLite for local work and PostgreSQL in Docker, from the same models." },
      { name: "ReportLab", why: "Draws the PDF and its QR code." },
    ] },
    { area: "Frontend", items: [
      { name: "React, TypeScript, Vite, Tailwind CSS", why: "Issuing dashboard, public key registry, verifier and QR image scanning." },
    ] },
    { area: "Authentication", items: [
      { name: "JWT with PBKDF2 password hashes", why: "Two separate roles: a charity can issue and an admin can verify and claim. Neither can do the other's job." },
    ] },
    { area: "Testing and deployment", items: [
      { name: "C++ test programs and pytest", why: "35 checks on signing, verification, key storage and decoding, encoder checks, and end-to-end API tests." },
      { name: "Docker Compose", why: "Starts PostgreSQL, the API and an Nginx-served frontend together." },
    ] },
  ],
  architecture: {
    title: "Receipt Verifier architecture",
    caption: "The signing key never enters the database. The backend talks to the C++ core over standard input, so secrets do not appear in command-line arguments.",
    width: 1000,
    height: 520,
    boundaries: [{ label: "Server", x: 270, y: 20, w: 710, h: 480 }],
    nodes: [
      { id: "charity", label: "Charity dashboard", short: "Issue", sub: "Issue, manage keys", x: 20, y: 110, w: 200, h: 76, detail: "The treasurer fills in seven fields and enters the key passphrase to sign." },
      { id: "verify", label: "Verifier", short: "Verify", sub: "JSON, QR text or image", x: 20, y: 330, w: 200, h: 76, detail: "Accepts a JSON envelope, a pasted QR string or a QR image. Verification in the web app needs an admin account; the command-line tool needs only the public key." },
      { id: "api", label: "FastAPI", short: "API", sub: "Roles, rate limits, audit", x: 320, y: 205, w: 200, h: 100, detail: "Validates input, resolves the trusted key, calls the core and records the result in the audit log." },
      { id: "core", label: "C++ core", sub: "Encode, sign, decode, verify", key: true, x: 670, y: 60, w: 250, h: 100, detail: "A small program that reads JSON on standard input and writes JSON back. Commands: keygen, fingerprint, sign, decode, parse-qr, verify." },
      { id: "keys", label: "Encrypted key files", short: "Keys", sub: "Argon2id, mode 0600", x: 670, y: 215, w: 250, h: 80, detail: "Each secret key is encrypted with a key derived from the passphrase. Existing files are never overwritten." },
      { id: "db", label: "Database", sub: "Registry, claims, audit", x: 670, y: 360, w: 250, h: 90, detail: "Holds public keys and their status, issued receipts, claim fingerprints and the audit log." },
      { id: "pdf", label: "PDF and QR", short: "PDF", sub: "ReportLab", x: 340, y: 390, w: 160, h: 70, detail: "The QR code carries the entire signed receipt, about 240 to 300 characters." },
    ],
    edges: [
      { from: "charity", to: "api", out: "r", in: "l-25", label: "Issue" },
      { from: "verify", to: "api", out: "r", in: "l+25", label: "Check" },
      { from: "api", to: "core", out: "r-30", in: "l", label: "JSON over stdin" },
      { from: "core", to: "keys", out: "b", in: "t" },
      { from: "api", to: "db", out: "r+30", in: "l" },
      { from: "api", to: "pdf", out: "b", in: "t" },
    ],
  },
  workflow: {
    title: "How a receipt is verified",
    caption: "Any step can end in a refusal with a specific reason. Only the last step needs to be online.",
    width: 1000,
    height: 300,
    boundaries: [{ label: "Works offline with the public key", x: 20, y: 20, w: 750, h: 260 }],
    nodes: [
      { id: "input", label: "Read input", sub: "QR or JSON", x: 40, y: 110, w: 130, h: 76, detail: "Splits the QR text into payload, signature and key fingerprint." },
      { id: "decode", label: "Strict decode", sub: "Bounds, UTF-8", x: 215, y: 110, w: 150, h: 76, detail: "Rejects short input, extra bytes, bad UTF-8 and oversized lengths. It then re-encodes the result and requires identical bytes." },
      { id: "key", label: "Find trusted key", sub: "Registry only", x: 410, y: 110, w: 155, h: 76, detail: "Looks up the charity's key in the registry. A key supplied with the receipt is ignored, and a revoked key is refused." },
      { id: "sig", label: "Check signature", sub: "Ed25519", key: true, x: 610, y: 110, w: 145, h: 76, detail: "Confirms that this key signed exactly these bytes." },
      { id: "claim", label: "Claim once", sub: "Unique HMAC", x: 830, y: 110, w: 140, h: 76, detail: "Stores a keyed hash of charity number and receipt number. A second insert breaks the unique constraint and returns 409." },
    ],
    edges: [
      { from: "input", to: "decode", out: "r", in: "l" },
      { from: "decode", to: "key", out: "r", in: "l" },
      { from: "key", to: "sig", out: "r", in: "l" },
      { from: "sig", to: "claim", out: "r", in: "l" },
    ],
  },
  implementation: [
    {
      title: "Input and output",
      body: ["A receipt has seven fields. Issuing one produces a PDF, a JSON file and a QR code, all carrying the same signed bytes. Verifying one returns valid or invalid, the reason, the decoded fields, the charity, the key status and whether it was already claimed."],
      table: {
        head: ["Field", "Encoding"],
        rows: [
          ["Charity number, receipt number", "ASCII with a 4-byte length"],
          ["Donor name", "UTF-8 with a 4-byte length"],
          ["Amount", "Whole paise, 8-byte unsigned integer"],
          ["Donation date", "`YYYY-MM-DD`, exactly 10 bytes"],
          ["Financial year", "`2026-27`; the second year must follow the first"],
          ["Section", "`80G` or `80GGC`"],
        ],
      },
    },
    {
      title: "Why a fixed binary format",
      body: [
        "JSON can represent the same data in several ways, which makes signatures fragile. The CR-v1 format has one valid encoding for a given receipt.",
        "Length prefixes matter too. Without them, the fields AB and C would produce the same bytes as A and BC, and an attacker could move text between fields without breaking the signature.",
      ],
    },
    {
      title: "Decoding untrusted input",
      body: ["The decoder handles bytes from strangers, so it assumes they are hostile. Every read checks the remaining length first and each field is capped at 4,096 bytes."],
      list: [
        "Every truncated version of a valid receipt is rejected",
        "Extra bytes after the last field are rejected",
        "A length of `0xFFFFFFFF` fails cleanly instead of allocating memory",
        "Overlong UTF-8 and surrogate values are rejected",
        "The decoded receipt must re-encode to the same bytes",
      ],
    },
    {
      title: "Stopping a second claim",
      body: [
        "The claims table stores an HMAC-SHA256 of the charity and receipt numbers, not the numbers themselves. Receipt numbers are sequential, so a plain hash could be reversed by trying them all.",
        "Uniqueness is left to the database. Two claims arriving together both try to insert, and one of them fails.",
      ],
      code: {
        caption: "The insert is the check: there is no gap between looking and writing",
        text: `db.add(claim_row)
try:
    db.commit()
except IntegrityError:
    db.rollback()
    record_audit(db, event_type="CLAIM_DUPLICATE_REJECTED", ...)
    raise HTTPException(status_code=409, detail={"code": "ALREADY_CLAIMED", ...})`,
      },
    },
    {
      title: "Protecting the signing key",
      body: ["The secret key is encrypted on disk with a key derived from a passphrase by Argon2id. The file is readable only by its owner, existing files are never overwritten, and buffers are wiped after use with `sodium_memzero`."],
    },
    {
      title: "Error handling",
      body: ["Failures come back as reasons a person can act on: the charity is not registered, the fingerprint belongs to someone else, the key was revoked, or the signature does not match. Each attempt is written to the audit log."],
    },
  ],
  decisions: [
    {
      title: "Never trust the key that comes with the receipt",
      problem: "A forger can sign a fake receipt with their own key and attach that key.",
      solution: "The verifier reads the charity number, then uses only keys registered to that charity. The fingerprint in the receipt picks which registered key to try.",
      tradeoff: "Trust moves to the registry. Someone has to confirm that a charity is who it says it is.",
    },
    {
      title: "Call C++ as a separate process",
      problem: "The API is Python and the cryptographic code is C++.",
      solution: "The backend runs a small program and exchanges JSON over standard input and output. The same program is the offline verifier, so there is one implementation to test.",
      tradeoff: "Starting a process for each call is slower than a native binding. That is fine for checking receipts one at a time.",
    },
    {
      title: "Keep old keys valid after rotation",
      problem: "Charities change keys, but receipts already issued must still verify.",
      solution: "A key is active, rotated or revoked. Rotated keys still verify old receipts, and revoked keys never verify.",
      tradeoff: "Revoking a key also invalidates the honest receipts it signed, so it is meant for a compromised key.",
    },
  ],
  shots: [
    { src: "/projects/receipt-valid.webp", width: 1360, height: 850, alt: "Verifier showing a valid receipt for a five thousand rupee donation, with the registry key marked active", caption: "A genuine receipt. The key shown comes from the registry. All data is seeded demo data." },
    { src: "/projects/receipt-tamper.webp", width: 1360, height: 1040, alt: "Tamper lab with the amount changed from 500000 to 500001 paise and the result shown as invalid", caption: "The same receipt with one paisa added in the tamper lab. The signature no longer matches." },
    { src: "/projects/receipt-registry.webp", width: 1360, height: 850, alt: "Public key registry listing two demo organisations with active and revoked keys", caption: "The public key registry, with an active and a revoked key." },
  ],
  shipped: [
    "Signed receipts as PDF, JSON and QR code",
    "Web and command-line verification",
    "Key generation, rotation and revocation",
    "Duplicate claim prevention",
    "Tamper lab, audit log and rate limits",
  ],
  planned: [
    "Normalise accented names (Unicode NFC) inside the C++ encoder too; only the API does it today",
    "Verify a charity's identity before its key is trusted",
    "Bind claims to a specific taxpayer",
    "Keep signing keys in a hardware or cloud key store",
  ],
  limitations: [
    "Verification proves the charity signed the receipt. It does not prove that money was donated.",
    "The format accepts impossible dates such as 2026-13-45. The API has to check them.",
    "Donor details are signed but not encrypted, so anyone who scans the QR code can read them.",
    "In the demo, anyone can register as a charity or a verifier. Real use needs identity checks.",
  ],
};
