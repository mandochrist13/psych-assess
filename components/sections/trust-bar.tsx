import { site } from '@/content/site'

export function TrustBar() {
  return (
    <section aria-label="Reconnaissances et références" className="border-y border-line bg-shell">
      <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-x-8 gap-y-4 px-5 py-8 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-muted-foreground sm:grid-cols-2 md:px-8 lg:grid-cols-4">
        {site.trust.map((item) => (
          <li key={item} className="text-pretty">
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}
