"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { ChevronDown, CloseIcon } from "@/components/ui/Icons";
import { formatPrice } from "@/lib/format";
import type { Category } from "@/lib/types";

type Facets = {
  sizes: string[];
  colors: string[];
  maxPrice: number;
};

const sortOptions = [
  { value: "relevancia", label: "Mais relevantes" },
  { value: "novidades", label: "Novidades" },
  { value: "menor-preco", label: "Menor preço" },
  { value: "maior-preco", label: "Maior preço" },
] as const;

/**
 * Filtros da listagem. Todo estado vive na URL (searchParams), então o
 * resultado é compartilhável, indexável e sobrevive ao botão "voltar".
 */
export function ProductFilters({
  categories,
  facets,
  total,
}: {
  categories: Category[];
  facets: Facets;
  total: number;
}) {
  const router = useRouter();
  const params = useSearchParams();
  const [open, setOpen] = useState(false);

  const current = {
    categoria: params.get("categoria") ?? "",
    tamanho: params.get("tamanho") ?? "",
    cor: params.get("cor") ?? "",
    precoMax: params.get("precoMax") ?? "",
    ordenar: params.get("ordenar") ?? "relevancia",
    q: params.get("q") ?? "",
  };

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    router.push(`/produtos${next.size ? `?${next}` : ""}`, { scroll: false });
  };

  const activeCount = ["categoria", "tamanho", "cor", "precoMax"].filter(
    (key) => params.get(key),
  ).length;

  const priceStep = 2000; // R$ 20 em centavos
  const maxRounded = Math.ceil(facets.maxPrice / priceStep) * priceStep;

  return (
    <div className="lg:sticky lg:top-28">
      <div className="flex items-center justify-between gap-3 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="painel-filtros"
          className={buttonClass("outline", "sm")}
        >
          Filtros
          {activeCount > 0 ? ` (${activeCount})` : ""}
          <ChevronDown width={16} height={16} />
        </button>
        <p className="text-xs text-ink-500">
          {total} {total === 1 ? "peça" : "peças"}
        </p>
      </div>

      <div
        id="painel-filtros"
        className={`${open ? "block" : "hidden"} mt-5 lg:mt-0 lg:block`}
      >
        <div className="hidden items-baseline justify-between lg:flex">
          <h2 className="eyebrow text-ink-900">Filtrar</h2>
          {activeCount > 0 ? (
            <button
              type="button"
              onClick={() => router.push("/produtos")}
              className="inline-flex items-center gap-1 text-xs text-rose-700 underline underline-offset-4"
            >
              <CloseIcon width={13} height={13} />
              Limpar
            </button>
          ) : null}
        </div>

        {current.q ? (
          <p className="mt-4 border border-line bg-white px-3 py-2 text-xs text-ink-500">
            Busca: <strong className="text-ink-900">{current.q}</strong>{" "}
            <button
              type="button"
              onClick={() => setParam("q", "")}
              className="ml-1 text-rose-700 underline underline-offset-2"
            >
              remover
            </button>
          </p>
        ) : null}

        <fieldset className="mt-6 border-t border-line pt-5">
          <legend className="eyebrow mb-3 text-ink-300">Categoria</legend>
          <ul className="space-y-1.5">
            <li>
              <button
                type="button"
                onClick={() => setParam("categoria", "")}
                aria-pressed={!current.categoria}
                className={`text-sm transition-colors ${
                  current.categoria
                    ? "text-ink-500 hover:text-rose-700"
                    : "text-rose-700"
                }`}
              >
                Todas as peças
              </button>
            </li>
            {categories.map((category) => {
              const active = current.categoria === category.slug;
              return (
                <li key={category.slug}>
                  <button
                    type="button"
                    onClick={() => setParam("categoria", category.slug)}
                    aria-pressed={active}
                    className={`text-sm transition-colors ${
                      active ? "text-rose-700" : "text-ink-500 hover:text-rose-700"
                    }`}
                  >
                    {category.name}
                  </button>
                </li>
              );
            })}
          </ul>
        </fieldset>

        {facets.sizes.length > 0 ? (
          <fieldset className="mt-6 border-t border-line pt-5">
            <legend className="eyebrow mb-3 text-ink-300">Tamanho</legend>
            <div className="flex flex-wrap gap-2">
              {facets.sizes.map((size) => {
                const active = current.tamanho === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setParam("tamanho", active ? "" : size)}
                    aria-pressed={active}
                    className={`min-w-11 border px-3 py-2 font-display text-[11px] uppercase tracking-[0.12em] transition-colors ${
                      active
                        ? "border-ink-900 bg-ink-900 text-white"
                        : "border-line bg-white text-ink-700 hover:border-ink-300"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ) : null}

        {facets.colors.length > 0 ? (
          <fieldset className="mt-6 border-t border-line pt-5">
            <legend className="eyebrow mb-3 text-ink-300">Cor</legend>
            <div className="flex flex-wrap gap-2">
              {facets.colors.map((color) => {
                const active = current.cor.toLowerCase() === color.toLowerCase();
                return (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setParam("cor", active ? "" : color)}
                    aria-pressed={active}
                    className={`border px-3 py-2 text-xs transition-colors ${
                      active
                        ? "border-ink-900 bg-ink-900 text-white"
                        : "border-line bg-white text-ink-700 hover:border-ink-300"
                    }`}
                  >
                    {color}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ) : null}

        <fieldset className="mt-6 border-t border-line pt-5">
          <label
            htmlFor="filtro-preco"
            className="eyebrow mb-3 block text-ink-300"
          >
            Preço até
          </label>
          <input
            id="filtro-preco"
            type="range"
            min={priceStep}
            max={maxRounded}
            step={priceStep}
            value={current.precoMax || maxRounded}
            onChange={(event) => setParam("precoMax", event.target.value)}
            className="w-full accent-rose-600"
          />
          <p className="mt-2 text-sm text-ink-700">
            {formatPrice(Number(current.precoMax || maxRounded))}
          </p>
        </fieldset>

        <div className="mt-6 border-t border-line pt-5">
          <label
            htmlFor="filtro-ordenar"
            className="eyebrow mb-3 block text-ink-300"
          >
            Ordenar por
          </label>
          <select
            id="filtro-ordenar"
            value={current.ordenar}
            onChange={(event) => setParam("ordenar", event.target.value)}
            className="h-11 w-full border border-line bg-white px-3 text-sm text-ink-900 focus:border-rose-500 focus:outline-none"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {activeCount > 0 ? (
          <button
            type="button"
            onClick={() => router.push("/produtos")}
            className={buttonClass("ghost", "sm", "mt-6 lg:hidden")}
          >
            Limpar filtros
          </button>
        ) : null}
      </div>
    </div>
  );
}
