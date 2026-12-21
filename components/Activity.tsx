import { profile } from "@/lib/data";

const shades = [
  "light-dark(#202933, var(--card))",
  "light-dark(#07472e, var(--muted))",
  "light-dark(#087844, color-mix(in srgb, var(--muted), var(--primary)))",
  "light-dark(#20ac59, var(--primary))",
  "light-dark(#64df83, var(--secondary))",
];
const refresh = { revalidate: 21600 };

async function calendar() {
  const response = await fetch("https://github.com/users/CraxCurl/contributions", {
    next: refresh, signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) return null;
  const html = await response.text();
  const days = Array.from(html.matchAll(/data-date="([0-9-]+)"[^>]*data-level="([0-4])"/g),
    ([, date, level]) => ({ date, level: Number(level) }))
    .sort((a, b) => a.date.localeCompare(b.date));
  const total = html.match(/([0-9,]+)\s+contributions?\s+in the last year/i)?.[1];
  if (days.length < 365) return null;
  return { days, total, offset: new Date(days[0].date).getUTCDay() };
}

async function problems() {
  const response = await fetch("https://leetcode.com/graphql/", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: '{ matchedUser(username: "Vinayak_tripathi") { submitStatsGlobal { acSubmissionNum { difficulty count } } } }',
    }),
    next: refresh, signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) return null;
  const result = await response.json();
  const rows: { difficulty: string; count: number }[] =
    result.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum;
  return Array.isArray(rows) && rows.length === 4 ? rows : null;
}

export default async function Activity() {
  const [graph, solved] = await Promise.all([
    calendar().catch(() => null), problems().catch(() => null),
  ]);
  return (
    <section aria-label="Coding activity" className="bg-[#0d1117] dark:bg-background dark:text-foreground py-10 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div className="min-w-0">
          <a href={profile.links.github} className="retro text-xs text-[#64df83] dark:text-primary hover:underline">GitHub / CraxCurl ↗</a>
          {graph ? <>
            <p className="my-3 text-sm">{graph.total ? `${graph.total} contributions` : "Contribution activity"} in the last year</p>
            <div className="overflow-x-auto" dir="rtl" tabIndex={0} aria-label="Scroll to see earlier months">
              <div dir="ltr" className="grid min-w-[630px] auto-cols-fr grid-flow-col grid-rows-[20px_repeat(7,1fr)] gap-[3px]">
                {graph.days.map(({ date, level }, index) => {
                  const day = new Date(date);
                  const row = day.getUTCDay() + 2;
                  const column = Math.floor((index + graph.offset) / 7) + 1;
                  return <div key={date} title={`${date} · Activity level ${level}/4`}
                    className="relative aspect-square rounded-[2px]"
                    style={{ gridColumn: column, gridRow: row, background: shades[level] }}>
                    {row === 2 && day.getUTCDate() <= 7 && column <= Math.ceil((graph.offset + graph.days.length) / 7) - 2 &&
                      <span className="absolute bottom-full pb-0.5 text-[10px] text-slate-300 dark:text-muted-foreground">
                        {day.toLocaleString("en", { month: "short", timeZone: "UTC" })}
                      </span>}
                  </div>;
                })}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-end gap-1 text-xs text-slate-300 dark:text-muted-foreground">
              Less {shades.map(color => <span key={color} className="size-3 rounded-[2px]" style={{ background: color }} />)} More
            </div>
          </> : <p className="mt-4 text-sm">View the contribution calendar on GitHub.</p>}
        </div>
        <div className="border-t border-slate-700 dark:border-border pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          <a href={profile.links.leetcode} className="retro text-xs text-amber-300 dark:text-secondary hover:underline">LeetCode ↗</a>
          <p className="my-3 text-sm">Vinayak_tripathi</p>
          {!solved && <p className="text-sm">Open LeetCode to see current problem totals.</p>}
          {solved?.map(({difficulty, count}) => (
            <div className="flex justify-between py-1 text-sm" key={difficulty}>
              <span>{difficulty === "All" ? "Problems solved" : difficulty}</span><strong>{count}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
