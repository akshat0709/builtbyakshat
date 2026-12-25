import type { CaseStudy } from "./types";

export const opsly: CaseStudy = {
  overview: {
    intro: [
      "OPSLY runs a property company from one place. It holds properties, leases and tenants, drafts the GST invoice for each lease every month, tracks payments and TDS, stores documents, handles maintenance requests, and runs attendance, leave and payroll for staff.",
      "One rule shapes the whole product: no approval means no email. Every message to someone outside the company waits for an authorised owner, signed in with an authenticator app, to approve the exact content that will be sent.",
    ],
    why: "Software that sends invoices by itself is convenient until it sends a wrong one. OPSLY automates the drafting and leaves the sending to the owner.",
    users:
      "Owners and accountants at companies with commercial property, their employees, and tenants through a separate portal. The design target is a company with 70 properties and 500 employees.",
    approach: [
      "Rules that must never break live in PostgreSQL rather than in the screens. The browser can ask for an email to be sent, but only the database can move that email to a sendable state.",
      "Each module (billing, tenants, maintenance, payroll) shares one core: companies, roles, permissions, approvals, email and the audit log.",
    ],
    contribution: {
      summary: "I own OPSLY: the product, its rules and its direction.",
      items: [
        "Set the approval-first rule and the scope of each module",
        "Decided that access and approval rules are enforced in the database",
        "Had the codebase audited twice for security, and prioritised the fixes",
        "Run the deployment and decide what ships",
      ],
    },
  },
  stack: [
    { area: "Frontend", items: [
      { name: "React 19, TypeScript, Vite", why: "A signed-in app with no public pages to index, so a static single-page app is enough." },
      { name: "TanStack Query", why: "Caches server data, so screens do not each manage their own loading and refetching." },
    ] },
    { area: "Backend and database", items: [
      { name: "PostgreSQL (Supabase)", why: "Row-level security, constraints and functions let the rules live next to the data they protect." },
      { name: "Deno Edge Functions", why: "Small server-side steps that need secrets: sending email, rendering PDFs, invites, webhooks." },
    ] },
    { area: "Authentication", items: [
      { name: "Supabase Auth with TOTP", why: "Invite-only accounts. The session records whether a second factor was used, and the database can check it." },
    ] },
    { area: "Integrations", items: [
      { name: "Resend, with Gmail SMTP as a fallback", why: "Resend supports idempotency keys and signed delivery events. Gmail lets a company start without its own domain." },
      { name: "UPI QR codes", why: "Tenants pay from the invoice itself." },
      { name: "OpenAI", why: "Answers questions and drafts text using the caller's own permissions. It cannot approve or send." },
    ] },
    { area: "Testing", items: [
      { name: "SQL test suites on real PostgreSQL", why: "The rules live in the database, so that is where they are tested." },
      { name: "Deno tests", why: "Check the invoice and payslip PDF renderers." },
    ] },
  ],
  architecture: {
    title: "OPSLY system architecture",
    caption: "Everything inside the dashed boundary is reached with a signed-in user's token and filtered by row-level security. Only Edge Functions hold secrets.",
    width: 1000,
    height: 620,
    boundaries: [{ label: "Supabase project: every request is checked here", x: 300, y: 20, w: 420, h: 580 }],
    nodes: [
      { id: "app", label: "Company app", short: "App", sub: "Owners, staff", x: 30, y: 90, w: 190, h: 76, detail: "React app for owners, accountants and employees. It holds only the public key and the user's own token." },
      { id: "portal", label: "Tenant portal", short: "Portal", sub: "Tenants", x: 30, y: 272, w: 190, h: 76, detail: "Tenants see their invoices, upload payment proofs and raise maintenance tickets. They are not company members and read only their own records, through dedicated functions." },
      { id: "console", label: "Platform console", short: "Console", sub: "OPSLY staff", x: 30, y: 454, w: 190, h: 76, detail: "Creates customer companies and manages plans. Seeing a customer's business data needs a time-limited grant from that customer's owner." },
      { id: "auth", label: "Auth", sub: "Invite only, TOTP", x: 410, y: 62, w: 200, h: 70, detail: "Signs users in and marks the session aal1 (password) or aal2 (password plus authenticator code)." },
      { id: "db", label: "PostgreSQL", short: "Database", sub: "RLS, rules, approvals, audit", key: true, x: 380, y: 240, w: 260, h: 140, detail: "59 public tables, all with row-level security. Status, approval and money columns change only through functions that check role, permission, second factor and content hash." },
      { id: "files", label: "Private storage", short: "Files", sub: "Invoices, documents", x: 350, y: 484, w: 150, h: 80, detail: "One private bucket. Read rules follow the area a file belongs to, and downloads use short-lived signed links." },
      { id: "fn", label: "Edge Functions", short: "Functions", sub: "Email, PDFs, invites", x: 550, y: 484, w: 150, h: 80, detail: "Check the caller first, then use the service key for one narrow step, such as claiming an approved email." },
      { id: "mail", label: "Email provider", short: "Email", sub: "Resend or Gmail", x: 790, y: 400, w: 180, h: 76, detail: "Delivers the approved snapshot. Resend reports delivery through a signed webhook, and repeats are ignored." },
      { id: "ai", label: "OpenAI", sub: "Drafts only", x: 790, y: 520, w: 180, h: 70, detail: "Receives results of queries run as the user. It has no tool that can approve or send." },
    ],
    edges: [
      { from: "app", to: "db", out: "r", in: "l-30", label: "User token" },
      { from: "portal", to: "db", out: "r", in: "l", label: "Own data" },
      { from: "console", to: "db", out: "r", in: "l+35", label: "2FA" },
      { from: "auth", to: "db", out: "b", in: "t", label: "Session" },
      { from: "db", to: "files", out: "b-85", in: "t" },
      { from: "db", to: "fn", out: "b+115", in: "t", label: "Claim" },
      { from: "fn", to: "mail", out: "r-10", in: "l" },
      { from: "fn", to: "ai", out: "r+20", in: "l" },
    ],
  },
  workflow: {
    title: "From lease to paid invoice",
    caption: "Nothing here runs without a person. The approval step is the only way across the boundary to the tenant.",
    width: 1000,
    height: 330,
    boundaries: [{ label: "Outside the company", x: 790, y: 30, w: 190, h: 270 }],
    nodes: [
      { id: "lease", label: "Lease terms", sub: "Versioned", x: 20, y: 70, w: 150, h: 70, detail: "Rent, escalation, billing frequency and GST. Changing terms adds a version; old versions cannot be edited." },
      { id: "draft", label: "Draft invoice", sub: "Prorated by day", x: 215, y: 70, w: 160, h: 70, detail: "A monthly run computes rent day by day. A unique index allows one live invoice per lease per period, so running it twice creates nothing extra." },
      { id: "numbered", label: "Approved invoice", sub: "Numbered, frozen", x: 420, y: 70, w: 160, h: 70, detail: "Approval assigns the next number in that company's financial-year series and freezes a snapshot." },
      { id: "gate", label: "Email approval", sub: "2FA + content hash", key: true, x: 420, y: 210, w: 160, h: 70, detail: "An owner reviews the exact email and PDF. Approval is stored with a SHA-256 hash of everything that will be sent." },
      { id: "send", label: "Send once", sub: "Claimed by server", x: 615, y: 210, w: 140, h: 70, detail: "The server claims the email, recomputes the hash and re-checks each attachment before sending." },
      { id: "tenant", label: "Tenant", sub: "PDF with UPI QR", x: 810, y: 210, w: 150, h: 70, detail: "Receives the invoice and pays by UPI or bank transfer." },
      { id: "pay", label: "Payment", sub: "Cash + TDS", x: 810, y: 70, w: 150, h: 70, detail: "Recorded with any TDS deducted and matched to the oldest open invoice first, or by hand." },
    ],
    edges: [
      { from: "lease", to: "draft", out: "r", in: "l" },
      { from: "draft", to: "numbered", out: "r", in: "l" },
      { from: "numbered", to: "gate", out: "b", in: "t", label: "PDF" },
      { from: "gate", to: "send", out: "r", in: "l" },
      { from: "send", to: "tenant", out: "r", in: "l" },
      { from: "tenant", to: "pay", out: "t", in: "b" },
      { from: "pay", to: "numbered", out: "l", in: "r", label: "Allocated" },
    ],
  },
  implementation: [
    {
      title: "Authentication and authorisation are separate checks",
      body: [
        "Authentication answers who is signed in and how strongly. Supabase Auth issues the session, and the token says whether a second factor was used.",
        "Authorisation answers what that person may do now. It is never read from the token. Each query looks the user up in `organization_members`, so removing someone takes effect on their next request, not when their token expires.",
      ],
      code: {
        caption: "Two of the helper functions that policies and business functions call",
        text: `create function app.is_member(p_org uuid) returns boolean ... as $$
  select exists (
    select 1 from public.organization_members m
    where m.org_id = p_org
      and m.user_id = auth.uid()
      and m.status = 'active');
$$;

create function app.is_mfa_session() returns boolean ... as $$
  select coalesce(auth.jwt() ->> 'aal', 'aal1') = 'aal2';
$$;`,
      },
    },
    {
      title: "Keeping companies apart",
      body: [
        "Every business table carries `org_id` and has row-level security, so a query cannot return another company's rows even if the app asks for them.",
        "Foreign keys include the company as well: a lease points to `(org_id, tenant_id)`, not just `tenant_id`. A bug that mixes two companies fails at the constraint instead of being stored.",
      ],
    },
    {
      title: "The approval gate",
      body: [
        "Approving an email stores a hash of its sender, recipients, subject, body and attachment checksums. The approver's screen sends back the hash it displayed, so approval applies to what was actually read.",
        "Triggers void the approval if the draft, a recipient or an attachment changes. Before sending, the server claims the email and the database recomputes the hash.",
      ],
      code: {
        caption: "From claim_email_for_send: the last check before anything leaves",
        text: `if d.status <> 'approved' then
  raise exception 'NO APPROVAL = NO EMAIL: email is %', d.status;
end if;
...
if a.approved_hash <> app.email_content_hash(d.id) then
  raise exception
    'NO APPROVAL = NO EMAIL: content differs from what was approved';
end if;

update public.email_drafts set status = 'sending' where id = d.id;`,
      },
    },
    {
      title: "Permissions",
      body: [
        "There are 31 separate permissions, such as viewing invoices, recording payments or seeing salaries. Presets for accountant, HR manager and viewer tick a sensible set that an owner can then change.",
        "HR and payroll start switched off for everyone except owners and admins. Employees can be limited to assigned properties, and they always see their own profile and payslips.",
      ],
    },
    {
      title: "Billing and money",
      body: ["Amounts are stored as `numeric(14,2)`, never floating point. Rent is computed day by day, which handles mid-month starts, rent-free periods and escalations with one rule."],
      list: [
        "GST splits into CGST and SGST, or IGST, by place of supply",
        "Invoice numbers are consecutive per company and financial year",
        "Approved invoices are corrected with credit notes or cancelled with a reason",
        "Payments are reversed, not deleted",
      ],
    },
    {
      title: "Sensitive records and files",
      body: [
        "Employee PAN, Aadhaar and bank numbers are encrypted in a table no API role can read. Showing one needs a specific permission and a second factor, and each reveal is logged without the number itself.",
        "Files sit in one private bucket. Invoice PDFs are stored with a SHA-256 checksum, which is checked again before the file is emailed.",
      ],
    },
    {
      title: "Audit trail",
      body: ["Triggers record changes to business tables with who, when, and the old and new values. Decrypted IDs and payroll amounts are left out on purpose, so the log does not become a second copy of sensitive data."],
    },
    {
      title: "When sending goes wrong",
      body: ["The outcome of a send has three cases, and each is handled differently."],
      table: {
        head: ["Outcome", "What happens"],
        rows: [
          ["Provider rejects the email", "Marked failed. The approval is voided and the email goes back for review."],
          ["Timeout or provider error", "Left as sending. A retry through Resend reuses the approval ID as the idempotency key, so it is not sent twice."],
          ["Gmail outcome unknown", "Not retried automatically, because Gmail has no idempotency key. The user is asked to check the Sent folder."],
        ],
      },
    },
  ],
  decisions: [
    {
      title: "Put the rules in the database",
      problem: "Checks in the frontend can be skipped by anyone who calls the API directly.",
      solution: "Status and approval columns cannot be written from the browser. They change only through database functions that check role, permission, second factor and content.",
      tradeoff: "Business logic in SQL is slower to change and needs its own test suite.",
    },
    {
      title: "Bind approval to content, not to a record",
      problem: "A simple approved flag stays true if someone edits the email afterwards.",
      solution: "Approval stores a hash of the content. The first version joined fields with a separator character, which an audit flagged as ambiguous, so it now hashes a JSON encoding.",
      tradeoff: "Fixing a typo means approving again. For outgoing invoices that is the right cost.",
    },
    {
      title: "Stop two payments over-paying one invoice",
      problem: "Two payments recorded at the same moment could each see the same open balance.",
      solution: "The audit reproduced it. A trigger now rechecks the invoice balance after allocation and refuses the excess.",
      tradeoff: "One of the two users sees an error and has to retry.",
    },
    {
      title: "Permission checks that ran once per row",
      problem: "A policy that calls a permission function for each row gets slow on large tables.",
      solution: "An audit measured one query at 927 ms, and 6 ms when the check ran once per query instead. Screen totals are also computed in the database now, not summed in the browser.",
      tradeoff: "Policies are written in a less obvious style and need a comment to explain why.",
    },
  ],
  shots: [
    { src: "/projects/opsly-landing.webp", width: 1374, height: 868, alt: "OPSLY public page showing a sample GST rent invoice waiting for approval, with an Approve and send button that needs an authenticator code", caption: "The public page. The invoice, company and tenant are invented examples." },
  ],
  shipped: [
    "Company workspaces, roles and 31 permissions",
    "Properties, units, tenants, versioned leases, renewals and move-out settlement",
    "Monthly GST billing, credit notes, payments with TDS, UPI QR on invoices",
    "Email approval, sending, delivery tracking and reminders",
    "Private documents, tenant portal and maintenance tickets",
    "Employees, attendance, leave and payroll with payslips",
    "Audit log, reports, CSV export and a drafting assistant",
  ],
  planned: [
    "Background jobs, so approved emails send without a browser tab open",
    "One approval workflow shared by all modules, with amount limits and two-person rules",
    "Vendors, expenses and property-level profit and loss",
    "Payment gateway links with automatic reconciliation",
    "Server-side search and stored notifications",
  ],
  limitations: [
    "Not production-ready. My own review lists automated backups with a tested restore, a staging environment, CI and monitoring as requirements before the first paying customer.",
    "No compliance claim. GST formats, payroll rules and data-protection obligations still need review by a chartered accountant and a lawyer.",
    "The security audits were code reviews. An independent penetration test has not been done.",
    "The tests run against a stand-in for Supabase's auth and storage schemas, not a full hosted project.",
  ],
};
