// app/email-verified/page.tsx — résultat du lien de vérification envoyé par email à l'inscription
// (l'API SSO redirige ici avec ?status=success|invalid|expired)
import SidePanel from "@/components/auth/SidePanel";

const MESSAGES: Record<string, { title: string; text: string; ok: boolean }> = {
  success: {
    title: "Email address verified",
    text: "Thank you! Your email address is confirmed. You can close this page or continue to your account.",
    ok: true,
  },
  expired: {
    title: "Link expired",
    text: "This verification link has expired. Sign in, then request a new email from your dashboard.",
    ok: false,
  },
  invalid: {
    title: "Invalid link",
    text: "This verification link is not valid (it may have been altered, or the account's email address has changed). Sign in to request a new one.",
    ok: false,
  },
};

export default async function EmailVerifiedPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const message = MESSAGES[status ?? ""] ?? MESSAGES.invalid;

  return (
    <div className="flex gap-5 w-full min-h-screen bg-slate-50">
      <SidePanel />
      <div className="flex w-full items-center justify-center p-8 lg:w-1/2 sm:p-12 lg:p-16">
        <div className="w-full max-w-md space-y-4">
          <h1 className={`text-2xl font-bold ${message.ok ? "text-emerald-700" : "text-slate-900"}`}>{message.title}</h1>
          <p className="text-slate-600">{message.text}</p>
          <a
            href="/dashboard"
            className="inline-block rounded-[4px] bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 transition"
          >
            Go to my account
          </a>
        </div>
      </div>
    </div>
  );
}
