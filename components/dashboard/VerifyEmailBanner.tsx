"use client";

// Bandeau du tableau de bord tant que l'adresse email n'est pas vérifiée (le compte reste utilisable)
import { useState, useTransition } from "react";

import { resendVerificationEmailAction } from "@/actions/auth";

export default function VerifyEmailBanner({ email }: { email: string }) {
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);

  return (
    <div role="status" className="rounded-[4px] border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
      <p>
        Please confirm your email address <strong>{email}</strong> using the link we sent you.
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={pending}
          onClick={() => startTransition(async () => setResult(await resendVerificationEmailAction()))}
          className="rounded-[4px] border border-amber-300 bg-white px-3 py-1.5 font-semibold hover:bg-amber-100 disabled:opacity-60"
        >
          {pending ? "Sending…" : "Resend email"}
        </button>
        {result && <span className={result.ok ? "text-emerald-700" : "text-red-700"}>{result.message}</span>}
      </div>
    </div>
  );
}
