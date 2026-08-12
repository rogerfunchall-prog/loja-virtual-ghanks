import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

export const isSupabaseConfigured = () =>
  Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );

/**
 * Cliente Supabase para Server Components / Route Handlers.
 *
 * A sessão do cliente (login da área "Minha conta") é lida e escrita via
 * cookies. Em Server Components a escrita é ignorada — só Route Handlers e
 * Server Actions podem renovar cookies de sessão.
 */
export async function createSupabaseServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;

  const cookieStore = await cookies();

  return createServerClient(url, key, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (cookiesToSet) => {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Chamado de um Server Component: seguro ignorar.
        }
      },
    },
  });
}
