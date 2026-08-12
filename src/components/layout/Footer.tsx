import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { NewsletterForm } from "@/components/home/NewsletterForm";
import {
  FacebookIcon,
  InstagramIcon,
  LockIcon,
  TiktokIcon,
  WhatsappIcon,
} from "@/components/ui/Icons";
import { siteConfig, whatsappLink } from "@/lib/site";
import type { Category } from "@/lib/types";

const policies = [
  { href: "/politica-de-trocas", label: "Trocas e devoluções" },
  { href: "/politica-de-privacidade", label: "Política de privacidade" },
  { href: "/politica-de-envio", label: "Política de envio" },
] as const;

const account = [
  { href: "/conta", label: "Minha conta" },
  { href: "/conta#pedidos", label: "Meus pedidos" },
  { href: "/carrinho", label: "Meu carrinho" },
] as const;

export function Footer({ categories }: { categories: Category[] }) {
  const year = new Date().getFullYear();
  const { address, contact, social } = siteConfig;

  return (
    <footer className="mt-20 border-t border-line bg-cream-100">
      <Container>
        <div className="grid gap-12 py-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo size="md" asLink={false} className="text-rose-600" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-500">
              {siteConfig.tagline} desde {siteConfig.foundedYear}. Moda feminina
              de {address.city}-{address.state} enviada para todo o Brasil.
            </p>

            <p className="eyebrow mt-8 mb-3 text-ink-300">Newsletter</p>
            <p className="mb-3 text-sm text-ink-500">
              Novidades e cupons exclusivos direto no seu e-mail.
            </p>
            <NewsletterForm compact />

            <div className="mt-8 flex items-center gap-3">
              <a
                href={social.instagram}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Instagram da Vittoria Vitt"
                className="border border-line p-2.5 text-ink-700 transition-colors hover:border-rose-500 hover:text-rose-700"
              >
                <InstagramIcon />
              </a>
              <a
                href={social.tiktok}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="TikTok da Vittoria Vitt"
                className="border border-line p-2.5 text-ink-700 transition-colors hover:border-rose-500 hover:text-rose-700"
              >
                <TiktokIcon />
              </a>
              <a
                href={social.facebook}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Facebook da Vittoria Vitt"
                className="border border-line p-2.5 text-ink-700 transition-colors hover:border-rose-500 hover:text-rose-700"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          <nav aria-labelledby="footer-loja">
            <h2 id="footer-loja" className="eyebrow mb-4 text-ink-900">
              Loja
            </h2>
            <ul className="space-y-2.5">
              {categories.slice(0, 7).map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/produtos?categoria=${category.slug}`}
                    className="text-sm text-ink-500 transition-colors hover:text-rose-700"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/produtos"
                  className="text-sm text-ink-500 transition-colors hover:text-rose-700"
                >
                  Ver todas as peças
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-institucional">
            <h2 id="footer-institucional" className="eyebrow mb-4 text-ink-900">
              Institucional
            </h2>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/sobre"
                  className="text-sm text-ink-500 transition-colors hover:text-rose-700"
                >
                  Sobre a marca
                </Link>
              </li>
              {policies.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-500 transition-colors hover:text-rose-700"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {account.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-500 transition-colors hover:text-rose-700"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow mb-4 text-ink-900">Atendimento</h2>
            <ul className="space-y-3 text-sm text-ink-500">
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 transition-colors hover:text-rose-700"
                >
                  <WhatsappIcon width={16} height={16} />
                  {contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="transition-colors hover:text-rose-700"
                >
                  {contact.email}
                </a>
              </li>
              <li>{contact.hours}</li>
              <li className="pt-2 leading-relaxed">
                {address.street} — {address.district}
                <br />
                {address.city}/{address.state} · CEP {address.zip}
              </li>
            </ul>

            <div className="mt-6 border border-line bg-white p-4">
              <p className="flex items-center gap-2 font-display text-[11px] uppercase tracking-[0.16em] text-ink-900">
                <LockIcon width={16} height={16} className="text-rose-600" />
                Compra segura
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ink-500">
                Pagamentos processados pela Stripe. Cartão, Pix e boleto em
                ambiente criptografado — seus dados nunca passam pelos nossos
                servidores.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-line py-6 text-xs text-ink-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName} · CNPJ {siteConfig.cnpj}
          </p>
          <p>Todos os direitos reservados.</p>
        </div>
      </Container>
    </footer>
  );
}
