// Small, dependency-free charts for the admin prototype.
// Colors: reference categorical slots 1–3 (validated order), sequential blue for single series.
export const SERIES = { bike: "#257de0", tw: "#f47230", car: "#00b894" } as const;

type Row = { m: string; bike: number; tw: number; car: number };

export function StackedBars({ data }: { data: Row[] }) {
  const max = Math.max(...data.map((d) => d.bike + d.tw + d.car));
  const ticks = [0, 40, 80, 120];
  const top = Math.max(max, ticks[ticks.length - 1]);
  const keys = [
    ["car", "Cars"],
    ["tw", "Three-wheelers"],
    ["bike", "Bikes"],
  ] as const;
  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-4 text-xs text-slate-600" aria-hidden>
        {[...keys].reverse().map(([k, l]) => (
          <span key={k} className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm" style={{ background: SERIES[k] }} /> {l}
          </span>
        ))}
      </div>
      <div className="relative h-56 pl-8">
        {ticks.map((t) => (
          <div key={t} className="absolute inset-x-0 left-8 border-t border-slate-100" style={{ bottom: `${(t / top) * 100}%` }}>
            <span className="absolute -left-8 -translate-y-1/2 text-[10px] text-slate-400">{t}</span>
          </div>
        ))}
        <div className="relative flex h-full items-end gap-1.5 sm:gap-2.5">
          {data.map((d) => {
            const total = d.bike + d.tw + d.car;
            return (
              <div
                key={d.m}
                tabIndex={0}
                className="group relative flex h-full flex-1 flex-col justify-end outline-none"
                aria-label={`${d.m}: ${total} units — bikes ${d.bike}, three-wheelers ${d.tw}, cars ${d.car}`}
              >
                <div className="flex flex-col-reverse gap-[2px]" style={{ height: `${(total / top) * 100}%` }}>
                  {(["bike", "tw", "car"] as const).map((k, i) => (
                    <div
                      key={k}
                      style={{ flexGrow: d[k], background: SERIES[k] }}
                      className={`min-h-[2px] transition-opacity group-hover:opacity-90 ${i === 2 ? "rounded-t-[4px]" : ""}`}
                    />
                  ))}
                </div>
                <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] text-slate-500">{d.m}</span>
                <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden w-36 -translate-x-1/2 rounded-lg bg-slate-900 p-2 text-[11px] text-white shadow-lg group-hover:block group-focus:block">
                  <p className="font-semibold">{d.m} · {total} units</p>
                  {keys.slice().reverse().map(([k, l]) => (
                    <p key={k} className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1"><span className="size-2 rounded-sm" style={{ background: SERIES[k] }} />{l}</span>
                      <span>{d[k]}</span>
                    </p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <details className="mt-8 text-xs text-slate-600">
        <summary className="cursor-pointer font-medium text-slate-500">View as table</summary>
        <table className="mt-2 w-full">
          <thead><tr className="text-left text-slate-500"><th>Month</th><th>Bikes</th><th>Three-wheelers</th><th>Cars</th><th>Total</th></tr></thead>
          <tbody>{data.map((d) => <tr key={d.m}><td>{d.m}</td><td>{d.bike}</td><td>{d.tw}</td><td>{d.car}</td><td>{d.bike + d.tw + d.car}</td></tr>)}</tbody>
        </table>
      </details>
    </div>
  );
}

export function HBars({
  data,
  format = (n) => String(n),
}: {
  data: { label: string; value: number; note?: string }[];
  format?: (n: number) => string;
}) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <ul className="space-y-3">
      {data.map((d) => (
        <li key={d.label} className="group" title={`${d.label}: ${format(d.value)}`}>
          <div className="mb-1 flex justify-between text-xs">
            <span className="text-slate-600">{d.label}</span>
            <span className="font-semibold text-slate-900">
              {format(d.value)} {d.note && <span className="font-normal text-slate-500">· {d.note}</span>}
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-100">
            <div className="h-2 rounded-r-[4px] rounded-l-full bg-[#257de0] group-hover:bg-[#1b64be]" style={{ width: `${(d.value / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
