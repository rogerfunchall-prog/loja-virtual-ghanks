"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

/**
 * Login por link mágico (Supabase Auth) — sem senha para gerenciar.
 * Ative o provider "Email" no painel do Supabase e cadastre a URL de redirect
 * do site em Authentication → URL Configuration.
 */
export function LoginForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError(
        "Login indisponível: configure as variáveis do Supabase no ambiente.",
      );
      return;
    }

    setStatus("loading");
    const { error: authError } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/conta` },
    });

    if (authError) {
      setStatus("idle");
      setError("Não conseguimos enviar o link. Confira o e-mail e tente novamente.");
      return;
    }

    setStatus("sent");
  };

  if (status === "sent") {
    return (
      <div className="border border-line bg-white p-6" role="status">
        <h2 className="text-xl">Link enviado</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-500">
          Enviamos um link de acesso para <strong>{email}</strong>. Abra o e-mail
          no mesmo dispositivo para entrar automaticamente.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-line bg-white p-6">
      <h2 className="text-xl">Entrar na minha conta</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-500">
        Informe seu e-mail e enviaremos um link de acesso. Sem senha para
        decorar.
      </p>

      <label htmlFor="login-email" className="eyebrow mt-6 mb-2 block text-ink-300">
        E-mail
      </label>
      <input
        id="login-email"
        type="email"
        required
        autoComplete="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "login-erro" : undefined}
        placeholder="seu@email.com"
        className="h-11 w-full border border-line bg-white px-4 text-sm text-ink-900 placeholder:text-ink-300 focus:border-rose-500 focus:outline-none"
      />

      {error ? (
        <p id="login-erro" className="mt-3 text-xs text-rose-700">
          {error}
        </p>
      ) : null}

      <Button type="submit" className="mt-5 w-full" disabled={status === "loading"}>
        {status === "loading" ? "Enviando…" : "Receber link de acesso"}
      </Button>
    </form>
  );
}
