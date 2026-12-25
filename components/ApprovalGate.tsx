"use client";

import { useEffect, useState } from "react";

const RECIPIENT = "accounts@tenant.example";
const PLACEHOLDER = "0".repeat(64);

async function hash(amount: string) {
  const bytes = new TextEncoder().encode(JSON.stringify({ to: RECIPIENT, subject: "Rent invoice, December", amount }));
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

type Result = { ok: boolean; text: string };

/** The rule from OPSLY's claim_email_for_send(), reduced to one field and run in the visitor's browser. */
export function ApprovalGate() {
  const [amount, setAmount] = useState("42000");
  const [current, setCurrent] = useState(PLACEHOLDER);
  const [approved, setApproved] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [result, setResult] = useState<Result>({ ok: false, text: "This email is a draft. Try to send it." });

  useEffect(() => {
    let live = true;
    hash(amount).then((h) => live && setCurrent(h));
    return () => {
      live = false;
    };
  }, [amount]);

  function edit(value: string) {
    setAmount(value.replace(/\D/g, "").slice(0, 7));
    if (approved) {
      setApproved(null);
      setResult({ ok: false, text: "The content changed, so the approval was voided." });
    }
  }

  function approve() {
    setApproved(current);
    setResult({ ok: true, text: "Approved. Now change the amount, or send it." });
  }

  function send() {
    if (!approved || approved !== current) {
      setResult({ ok: false, text: "Refused. No approval, no email." });
      return;
    }
    setSent(true);
    setResult({ ok: true, text: "Sent once. The email is now frozen." });
  }

  function reset() {
    setAmount("42000");
    setApproved(null);
    setSent(false);
    setResult({ ok: false, text: "This email is a draft. Try to send it." });
  }

  return (
    <section aria-labelledby="gate-title" className="rounded-xl border border-line bg-raised">
      <div className="border-b border-line px-5 py-4 sm:px-6">
        <h2 id="gate-title" className="text-2xl">Try to send this invoice</h2>
        <p className="mt-1 text-base text-muted">A small model of the approval rule in OPSLY, running in your browser.</p>
      </div>

      <div className="space-y-4 px-5 py-5 sm:px-6">
        <dl className="grid grid-cols-[5.5rem_1fr] items-center gap-y-3 text-base">
          <dt className="text-muted">To</dt>
          <dd className="break-all">{RECIPIENT}</dd>
          <dt className="text-muted">Subject</dt>
          <dd>Rent invoice, December</dd>
          <dt className="text-muted">
            <label htmlFor="gate-amount">Amount</label>
          </dt>
          <dd className="flex items-center gap-2">
            <span aria-hidden="true">₹</span>
            <input
              id="gate-amount"
              inputMode="numeric"
              value={amount}
              disabled={sent}
              onChange={(e) => edit(e.target.value)}
              className="w-36 rounded-md border border-muted bg-ground px-3 py-2 text-lg font-semibold tabular-nums disabled:opacity-60"
            />
          </dd>
        </dl>

        <dl className="grid grid-cols-[5.5rem_1fr] gap-y-1 border-t border-line pt-4 text-sm">
          <dt className="text-muted">Content</dt>
          <dd className="truncate font-mono" title={current}>{current.slice(0, 24)}</dd>
          <dt className="text-muted">Approved</dt>
          <dd className="truncate font-mono" title={approved ?? undefined}>{approved ? approved.slice(0, 24) : "nothing yet"}</dd>
        </dl>

        <p role="status" className={`border-l-4 pl-3 font-semibold ${result.ok ? "border-cream" : "border-accent"}`}>
          {result.text}
        </p>

        <div className="flex flex-wrap gap-3">
          {sent ? (
            <button type="button" className="btn-quiet" onClick={reset}>Start again</button>
          ) : (
            <>
              <button type="button" className="btn-primary" onClick={send}>Send</button>
              <button type="button" className="btn-quiet" onClick={approve} disabled={!amount}>Approve this content</button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
