import type { LabProject, ResultStatus } from "@/lib/lab";

const STATUS: Record<ResultStatus, { label: string; className: string }> = {
  pass: { label: "Pass", className: "bg-v3-violet text-white" },
  better: { label: "Better", className: "bg-v3-violet text-white" },
  below: { label: "Below target", className: "border border-v3-red text-v3-red" },
  worse: { label: "Worse", className: "border border-v3-red text-v3-red" },
  measured: { label: "Held", className: "border border-v3-hairline text-v3-label" },
};

/** Results on a lab page (light "evidence" sheet, after Evenkeel's ledgers). Misses stay in. */
const ResultsLedger = ({ results }: { results: LabProject["results"] }) => {
  const hasTargets = results.rows.some((r) => r.target);
  return (
    <section className="bg-v3-paper px-[var(--v3-gutter)] py-[clamp(72px,12vh,140px)] font-grotesk text-v3-ink">
      <div className="grid items-end gap-6 border-t border-v3-ink pt-6 md:grid-cols-2 md:gap-0">
        <h2 className="text-[clamp(32px,3.8vw,60px)] font-normal leading-[1] tracking-[-0.04em] md:pr-[var(--v3-gutter)]">
          {results.title}
        </h2>
        <p className="max-w-[44ch] text-[15px] leading-relaxed text-v3-label md:pl-[var(--v3-gutter)]">
          {results.intro}
        </p>
      </div>

      <table className="mt-12 w-full border-collapse text-left">
        <thead className="hidden text-xs uppercase tracking-[0.08em] text-v3-label md:table-header-group">
          <tr>
            <th scope="col" className="pb-3 font-normal">Measure</th>
            <th scope="col" className="pb-3 font-normal">Result</th>
            {hasTargets && <th scope="col" className="pb-3 font-normal">Target</th>}
            <th scope="col" className="pb-3 text-right font-normal">Status</th>
          </tr>
        </thead>
        <tbody>
          {results.rows.map((row) => {
            const status = STATUS[row.status];
            return (
              <tr
                key={row.measure}
                className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-t border-v3-hairline py-4 md:table-row md:py-0"
              >
                <th
                  scope="row"
                  className="col-span-2 font-normal md:w-[42%] md:py-5 md:pr-6 md:text-[17px]"
                >
                  {row.measure}
                </th>
                <td className="text-[clamp(20px,1.9vw,28px)] tabular-nums tracking-[-0.02em] md:py-5 md:pr-6">
                  {row.before && (
                    <>
                      <span className="relative mr-3 text-[0.7em] text-v3-label">
                        {row.before}
                        <span
                          aria-hidden
                          className="absolute inset-x-[-0.1em] top-[55%] h-[0.08em] -translate-y-1/2 bg-v3-red"
                        />
                      </span>
                      <span className="sr-only"> to </span>
                    </>
                  )}
                  <span className={row.status === "below" || row.status === "worse" ? "" : "text-v3-violet"}>
                    {row.result}
                  </span>
                </td>
                {hasTargets && (
                  <td className="text-[14px] text-v3-label md:py-5 md:pr-6 md:text-[15px]">
                    {row.target && <span className="md:hidden">Target </span>}
                    {row.target}
                  </td>
                )}
                <td className="col-span-2 md:py-5 md:text-right">
                  <span
                    className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-[12px] ${status.className}`}
                  >
                    {status.label}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {results.footnote && <p className="mt-6 text-[13px] text-v3-label">{results.footnote}</p>}
    </section>
  );
};

export default ResultsLedger;
