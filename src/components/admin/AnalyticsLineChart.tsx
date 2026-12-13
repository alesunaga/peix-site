// src/components/admin/AnalyticsLineChart.tsx
//
// Gráfico de linha (SVG puro, sem dependência externa) para a série temporal
// de visitas do dashboard de analytics. O volume de um dashboard admin
// interno não justifica adicionar uma lib de gráficos ao projeto — ver
// Analytics_Proprio_Site_PEIx_v1.0, §6 (fora do escopo do MVP).
//
// v1.9 (dez/2026): eixo vertical com valores, linhas de grade, datas
// intermediárias no eixo horizontal e tooltip por dia (só CSS, sem JS no
// cliente). O SVG estica para preencher a área (preserveAspectRatio="none"),
// por isso todo texto, ponto e tooltip fica em HTML posicionado por
// porcentagem — texto dentro do SVG sairia distorcido.

type Ponto = { dia: string; total: number };

/** Escala "redonda" para o eixo Y: ~4 divisões com passos de 1, 2 ou 5 × 10^n. */
function escalaY(maximo: number) {
  const alvo = Math.max(maximo, 4) / 4;
  const magnitude = 10 ** Math.floor(Math.log10(alvo));
  const normalizado = alvo / magnitude;
  const fator = normalizado <= 1 ? 1 : normalizado <= 2 ? 2 : normalizado <= 5 ? 5 : 10;
  const passo = Math.max(1, Math.round(fator * magnitude));
  const topo = Math.max(passo, Math.ceil(maximo / passo) * passo);
  const marcas: number[] = [];
  for (let v = 0; v <= topo; v += passo) marcas.push(v);
  return { topo, marcas };
}

function dataDoDia(dia: string) {
  // Meio-dia evita qualquer virada de data por fuso ao formatar.
  return new Date(`${dia}T12:00:00`);
}

const formatoCurto = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit" });
const formatoLongo = new Intl.DateTimeFormat("pt-BR", {
  weekday: "short",
  day: "2-digit",
  month: "2-digit",
});

/** Índices dos dias que ganham rótulo no eixo X (até ~7, sempre com o primeiro e o último). */
function indicesRotuloX(n: number, maxRotulos = 7) {
  if (n <= maxRotulos) return Array.from({ length: n }, (_, i) => i);
  const passo = Math.ceil((n - 1) / (maxRotulos - 1));
  const indices: number[] = [];
  for (let i = 0; i < n - 1; i += passo) indices.push(i);
  // Evita o penúltimo rótulo colado no último.
  if (n - 1 - indices[indices.length - 1] < passo / 2) indices.pop();
  indices.push(n - 1);
  return indices;
}

export function AnalyticsLineChart({ dados }: { dados: Ponto[] }) {
  const n = dados.length;
  const maximo = Math.max(0, ...dados.map((d) => d.total));
  const { topo, marcas } = escalaY(maximo);

  const xPct = (i: number) => (n > 1 ? (i / (n - 1)) * 100 : 50);
  const yPct = (v: number) => 100 - (v / topo) * 100;

  const linha = dados.map((d, i) => `${xPct(i)},${yPct(d.total)}`).join(" ");
  const area = n > 0 ? `${xPct(0)},100 ${linha} ${xPct(n - 1)},100` : "";
  const larguraColuna = 100 / Math.max(n - 1, 1);
  const mostrarPontos = n <= 31;
  const rotulosX = indicesRotuloX(n);
  const total = dados.reduce((s, d) => s + d.total, 0);

  return (
    <div>
      <div className="flex gap-3">
        {/* Eixo Y */}
        <div className="relative h-48 w-8 shrink-0 text-right text-[11px] tabular-nums text-slate-500">
          {marcas.map((v) => (
            <span
              key={v}
              className="absolute right-0 -translate-y-1/2 leading-none"
              style={{ top: `${yPct(v)}%` }}
            >
              {v.toLocaleString("pt-BR")}
            </span>
          ))}
        </div>

        {/* Área do gráfico */}
        <div className="relative h-48 flex-1">
          {marcas.map((v) => (
            <div
              key={v}
              aria-hidden
              className={`absolute inset-x-0 border-t ${v === 0 ? "border-white/20" : "border-dashed border-white/[0.07]"}`}
              style={{ top: `${yPct(v)}%` }}
            />
          ))}

          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full overflow-visible"
            aria-hidden
          >
            <polygon points={area} fill="rgba(99, 102, 241, 0.15)" />
            <polyline
              points={linha}
              fill="none"
              stroke="rgb(129, 140, 248)"
              strokeWidth="2"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Pontos + área de hover com tooltip (um por dia) */}
          {dados.map((d, i) => (
            <div
              key={d.dia}
              className="group absolute inset-y-0"
              style={{ left: `${xPct(i) - larguraColuna / 2}%`, width: `${larguraColuna}%` }}
            >
              <div className="absolute inset-y-0 left-1/2 hidden w-px bg-white/15 group-hover:block" />
              <span
                className={`absolute left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-400 ring-2 ring-slate-900 ${
                  mostrarPontos ? "" : "hidden group-hover:block"
                } group-hover:h-2.5 group-hover:w-2.5`}
                style={{ top: `${yPct(d.total)}%` }}
              />
              <div
                className={`pointer-events-none absolute z-10 hidden whitespace-nowrap rounded-md border border-white/10 bg-slate-900 px-2.5 py-1.5 text-xs shadow-lg group-hover:block ${
                  i > n / 2 ? "right-1/2 mr-2" : "left-1/2 ml-2"
                }`}
                style={{ top: `max(0px, calc(${yPct(d.total)}% - 2.5rem))` }}
              >
                <p className="text-slate-400">{formatoLongo.format(dataDoDia(d.dia))}</p>
                <p className="font-medium text-white">
                  {d.total.toLocaleString("pt-BR")} visita{d.total === 1 ? "" : "s"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Eixo X */}
      <div className="relative ml-11 mt-2 h-4 text-[11px] text-slate-500">
        {rotulosX.map((i) => (
          <span
            key={dados[i].dia}
            className={`absolute whitespace-nowrap ${
              i === 0 ? "" : i === n - 1 ? "-translate-x-full" : "-translate-x-1/2"
            }`}
            style={{ left: `${xPct(i)}%` }}
          >
            {formatoCurto.format(dataDoDia(dados[i].dia))}
          </span>
        ))}
      </div>

      {/* Mesma informação em tabela, para leitor de tela (WCAG — RF-SITE-03) */}
      <table className="sr-only">
        <caption>Visitas por dia — total de {total} no período</caption>
        <thead>
          <tr>
            <th scope="col">Dia</th>
            <th scope="col">Visitas</th>
          </tr>
        </thead>
        <tbody>
          {dados.map((d) => (
            <tr key={d.dia}>
              <td>{formatoCurto.format(dataDoDia(d.dia))}</td>
              <td>{d.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
