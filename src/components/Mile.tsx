/**
 * The road carries on between sections: a narrow strip of asphalt with lit
 * shoulders and a dashed centre line, so the page itself is the highway.
 */
export default function Mile({ height = 120 }: { height?: number }) {
  return (
    <div className="flex justify-center py-3" aria-hidden="true">
      <div className="relative w-14" style={{ height }}>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0e1c34] to-transparent" />
        <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-[var(--flame-bright)] to-transparent opacity-70" />
        <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-[var(--flame-bright)] to-transparent opacity-70" />
        <div className="roadline absolute inset-y-0 left-1/2 -translate-x-1/2" />
      </div>
    </div>
  );
}
