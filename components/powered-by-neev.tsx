// Single brand config for the "Powered by" mark. Change here only.
export const POWERED_BY = {
  prefix: "Powered by",
  name: "NEEV",
  logoSrc: null as string | null, // no NEEV logo file yet: text wordmark
}

export function PoweredByNeev({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs whitespace-nowrap text-foreground ${className}`}
    >
      <span className="text-muted-foreground">{POWERED_BY.prefix}</span>
      {POWERED_BY.logoSrc ? null : (
        <span className="font-bold tracking-[0.2em] text-emerald-500">{POWERED_BY.name}</span>
      )}
    </span>
  )
}
