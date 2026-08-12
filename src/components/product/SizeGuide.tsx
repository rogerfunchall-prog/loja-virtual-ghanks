/**
 * Guia de tamanhos. Medidas em centímetros da peça acabada — confirme com a
 * tabela real da produção antes de publicar em produção.
 */
const rows = [
  { size: "P", bust: "82 – 86", waist: "62 – 66", hip: "88 – 92" },
  { size: "M", bust: "87 – 91", waist: "67 – 71", hip: "93 – 97" },
  { size: "G", bust: "92 – 97", waist: "72 – 77", hip: "98 – 103" },
  { size: "GG", bust: "98 – 104", waist: "78 – 84", hip: "104 – 110" },
];

export function SizeGuide() {
  return (
    <details className="group border border-line bg-white">
      <summary className="cursor-pointer list-none px-5 py-4 font-display text-[12px] uppercase tracking-[0.16em] text-ink-900">
        Guia de tamanhos
        <span className="float-right text-ink-300 group-open:hidden" aria-hidden="true">
          +
        </span>
        <span
          className="float-right hidden text-ink-300 group-open:inline"
          aria-hidden="true"
        >
          −
        </span>
      </summary>
      <div className="border-t border-line px-5 py-5">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">
            Medidas em centímetros por tamanho
          </caption>
          <thead>
            <tr className="text-[11px] uppercase tracking-[0.14em] text-ink-300">
              <th scope="col" className="pb-3 font-normal">
                Tam.
              </th>
              <th scope="col" className="pb-3 font-normal">
                Busto
              </th>
              <th scope="col" className="pb-3 font-normal">
                Cintura
              </th>
              <th scope="col" className="pb-3 font-normal">
                Quadril
              </th>
            </tr>
          </thead>
          <tbody className="text-ink-700">
            {rows.map((row) => (
              <tr key={row.size} className="border-t border-line">
                <th scope="row" className="py-2.5 font-medium text-ink-900">
                  {row.size}
                </th>
                <td className="py-2.5">{row.bust}</td>
                <td className="py-2.5">{row.waist}</td>
                <td className="py-2.5">{row.hip}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-xs leading-relaxed text-ink-500">
          Ficou entre dois tamanhos? Em peças de suplex e poliamida indicamos o
          menor; em alfaiataria e jeans, o maior. Na dúvida, fale com a gente no
          WhatsApp antes de comprar.
        </p>
      </div>
    </details>
  );
}
