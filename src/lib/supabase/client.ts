import { createBrowserClient } from "@supabase/ssr";

/**
 * Cliente Supabase para o browser (Client Components).
 * Usa apenas a ANON KEY — nunca exponha a service role no bundle do cliente.
 * Retorna null quando o projeto ainda não foi conectado, para que a UI possa
 * degradar de forma graciosa em vez de quebrar.
 */
export function createSupabaseBrowserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createBrowserClient(url, key);
}
