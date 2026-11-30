// Doc: https://docs.copilotkit.ai/deepagents/generative-ui/tool-based ("Define the props of your component as a
// Zod schema", bar-chart.tsx), verbatim; plus a minimal BarChart (ADDED below).
import { z } from "zod";

export const barChartPropsSchema = z.object({
  title: z.string().describe("Chart title"),
  description: z.string().describe("Brief description or subtitle"),
  data: z.array(
    z.object({
      label: z.string(),
      value: z.number(),
    }),
  ),
});

// ADDED: "BarChart is your own React component" - the page never shows one. A minimal stand-in that reads
// only its props (bars as plain divs).
export function BarChart({ title, description, data }: Partial<z.infer<typeof barChartPropsSchema>>) {
  const max = Math.max(1, ...(data ?? []).map((d) => d.value ?? 0));
  return (
    <div data-testid="bar-chart" className="rounded-xl border p-4 my-2">
      <h3 className="font-semibold">{title}</h3>
      {description ? <p className="text-sm opacity-70">{description}</p> : null}
      <div className="mt-3 flex flex-col gap-1">
        {(data ?? []).map((d, i) => (
          <div key={`${d?.label}-${i}`} className="flex items-center gap-2 text-sm">
            <span className="w-24 truncate">{d?.label}</span>
            <div className="h-4 rounded bg-blue-500" style={{ width: `${((d?.value ?? 0) / max) * 100}%` }} />
            <span>{d?.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
