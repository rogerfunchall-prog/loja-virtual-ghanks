"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

/**
 * Captura de e-mail para a newsletter.
 *
 * TODO (integração): trocar o `console` por um insert em `newsletter_subscribers`
 * no Supabase (ou pela API da ferramenta de e-mail). O componente já trata os
 * estados de carregando/sucesso/erro esperados por essa chamada.
 */
export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle",
  );

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.includes("@")) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      // await supabase.from("newsletter_subscribers").insert({ email });
      await new Promise((resolve) => setTimeout(resolve, 400));
      setStatus("done");
      setEmail("");
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <p className="text-sm text-ink-700" role="status">
        Pronto! Você receberá nossas novidades e cupons em primeira mão.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={compact ? "space-y-3" : "flex flex-col gap-3 sm:flex-row"}
    >
      <div className="flex-1">
        <label htmlFor="newsletter-email" className="sr-only">
          Seu e-mail
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status === "error") setStatus("idle");
          }}
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? "newsletter-erro" : undefined}
          placeholder="seu@email.com"
          className="h-11 w-full border border-line bg-white px-4 text-sm text-ink-900 placeholder:text-ink-300 focus:border-rose-500 focus:outline-none"
        />
        {status === "error" ? (
          <p id="newsletter-erro" className="mt-2 text-xs text-rose-700">
            Confira o e-mail digitado e tente novamente.
          </p>
        ) : null}
      </div>
      <Button type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Enviando…" : "Quero receber"}
      </Button>
    </form>
  );
}
