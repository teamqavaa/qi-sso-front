// app/email-verified/page.tsx — résultat du lien de vérification envoyé par email à l'inscription
// (l'API SSO redirige ici avec ?status=success|invalid|expired)
import SidePanel from "@/components/auth/SidePanel";

const MESSAGES: Record<string, { title: string; text: string; ok: boolean }> = {
  success: {
    title: "Adresse email vérifiée",
    text: "Merci ! Votre adresse email est confirmée. Vous pouvez fermer cette page ou continuer vers votre espace.",
    ok: true,
  },
  expired: {
    title: "Lien expiré",
    text: "Ce lien de vérification a expiré. Connectez-vous puis demandez un nouvel email depuis votre tableau de bord.",
    ok: false,
  },
  invalid: {
    title: "Lien invalide",
    text: "Ce lien de vérification n'est pas valide (il a pu être modifié ou l'adresse du compte a changé). Connectez-vous pour en demander un nouveau.",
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
            Aller à mon espace
          </a>
        </div>
      </div>
    </div>
  );
}
