"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import {
  BagIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from "@/components/ui/Icons";
import { useCart } from "@/components/cart/useCart";
import type { Category } from "@/lib/types";

const institutional = [
  { href: "/produtos", label: "Todos os produtos" },
  { href: "/sobre", label: "Sobre a marca" },
  { href: "/politica-de-trocas", label: "Trocas e devoluções" },
] as const;

export function Header({ categories }: { categories: Category[] }) {
  const pathname = usePathname();
  const router = useRouter();
  const { count, ready } = useCart();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [term, setTerm] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Trava o scroll do body enquanto o menu mobile está aberto.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      setSearchOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const query = term.trim();
    if (!query) return;
    router.push(`/produtos?q=${encodeURIComponent(query)}`);
    setSearchOpen(false);
  };

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream-50/95 backdrop-blur supports-[backdrop-filter]:bg-cream-50/80">
      <Container>
        <div className="flex h-16 items-center gap-3 lg:h-20">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label="Abrir menu de navegação"
            className="-ml-2 p-2 text-ink-900 lg:hidden"
          >
            <MenuIcon width={22} height={22} />
          </button>

          <div className="flex flex-1 justify-center lg:flex-none lg:justify-start">
            <Logo size="md" />
          </div>

          <nav
            aria-label="Categorias"
            className="hidden flex-1 items-center justify-center gap-7 lg:flex"
          >
            {categories.slice(0, 6).map((category) => (
              <Link
                key={category.slug}
                href={`/produtos?categoria=${category.slug}`}
                className="font-display text-[11px] uppercase tracking-[0.18em] text-ink-700 transition-colors hover:text-rose-700"
              >
                {category.name}
              </Link>
            ))}
            <Link
              href="/produtos"
              className="font-display text-[11px] uppercase tracking-[0.18em] text-rose-700 transition-colors hover:text-rose-800"
            >
              Ver tudo
            </Link>
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((open) => !open)}
              aria-expanded={searchOpen}
              aria-controls="busca-header"
              aria-label="Buscar produtos"
              className="p-2 text-ink-900 transition-colors hover:text-rose-700"
            >
              <SearchIcon />
            </button>
            <Link
              href="/conta"
              aria-label="Minha conta"
              className="hidden p-2 text-ink-900 transition-colors hover:text-rose-700 sm:block"
              aria-current={isActive("/conta") ? "page" : undefined}
            >
              <UserIcon />
            </Link>
            <Link
              href="/carrinho"
              className="relative p-2 text-ink-900 transition-colors hover:text-rose-700"
              aria-label={
                ready && count > 0
                  ? `Carrinho com ${count} ${count === 1 ? "item" : "itens"}`
                  : "Carrinho vazio"
              }
            >
              <BagIcon />
              {ready && count > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-medium text-white">
                  {count}
                </span>
              ) : null}
            </Link>
          </div>
        </div>
      </Container>

      {/* Busca */}
      <div
        id="busca-header"
        hidden={!searchOpen}
        className="border-t border-line bg-cream-100"
      >
        <Container>
          <form onSubmit={submitSearch} className="flex items-center gap-3 py-4">
            <label htmlFor="busca-input" className="sr-only">
              O que você procura?
            </label>
            <SearchIcon className="text-ink-500" />
            <input
              id="busca-input"
              ref={searchInputRef}
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              type="search"
              placeholder="Buscar por cropped, vestido, calça…"
              className="h-10 flex-1 bg-transparent text-sm text-ink-900 placeholder:text-ink-300 focus:outline-none"
            />
            <button
              type="submit"
              className="font-display text-[11px] uppercase tracking-[0.18em] text-rose-700"
            >
              Buscar
            </button>
          </form>
        </Container>
      </div>

      {/* Menu mobile */}
      {menuOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Fechar menu"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-ink-900/40"
          />
          <div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            className="absolute inset-y-0 left-0 flex w-[84%] max-w-sm flex-col bg-cream-50 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <Logo size="sm" />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Fechar menu"
                className="p-2 text-ink-900"
              >
                <CloseIcon />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-6">
              <p className="eyebrow mb-4 text-ink-300">Categorias</p>
              <ul className="space-y-1">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={`/produtos?categoria=${category.slug}`}
                      onClick={closeMenu}
                      className="block py-2.5 font-display text-base uppercase tracking-[0.12em] text-ink-900"
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>

              <p className="eyebrow mb-4 mt-8 text-ink-300">A marca</p>
              <ul className="space-y-1">
                {institutional.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      className="block py-2 text-sm text-ink-700"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/conta"
                    onClick={closeMenu}
                    className="block py-2 text-sm text-ink-700"
                  >
                    Minha conta
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
