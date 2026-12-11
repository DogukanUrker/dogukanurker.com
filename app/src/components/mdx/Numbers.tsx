// small data blocks for articles. data comes in as plain strings, because
// mdx props are strings: items are split by ";" and fields by "|".

interface StatsProps {
  items: string; // "157 h|played;43|sessions"
}

export function Stats({ items }: StatsProps) {
  const cells = items.split(";").map((item) => item.split("|"));
  return (
    <dl className="my-8 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3">
      {cells.map(([value, label]) => (
        <div key={label} className="min-w-0">
          <dd
            className="font-serif text-3xl tracking-tight sm:text-4xl"
            style={{ color: "var(--brand-ink)" }}
          >
            {value}
          </dd>
          <dt className="mt-1 text-sm" style={{ color: "var(--brand-dim)" }}>
            {label}
          </dt>
        </div>
      ))}
    </dl>
  );
}

interface BarsProps {
  rows: string; // "label|value|max|text shown on the right"
}

export function Bars({ rows }: BarsProps) {
  const list = rows.split(";").map((row) => {
    const [label, value, max, text] = row.split("|");
    return { label, value: Number(value), max: Number(max), text };
  });
  return (
    <ul className="my-6 list-none text-sm">
      {list.map((row) => (
        <li
          key={row.label}
          className="grid grid-cols-[minmax(0,1fr)_4.5rem] items-center gap-x-4 gap-y-1 border-t py-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_6.5rem]"
          style={{ borderColor: "var(--brand-border)" }}
        >
          <span style={{ color: "var(--brand-ink)" }}>{row.label}</span>
          <span
            className="order-last col-span-2 h-1 sm:order-none sm:col-span-1"
            style={{ backgroundColor: "var(--brand-border)" }}
          >
            <span
              className="block h-full"
              style={{
                width: `${Math.min(100, (100 * row.value) / (row.max || 1))}%`,
                backgroundColor: "var(--brand-ink)",
              }}
            />
          </span>
          <span
            className="whitespace-nowrap text-right"
            style={{ color: "var(--brand-dim)" }}
          >
            {row.text}
          </span>
        </li>
      ))}
    </ul>
  );
}
