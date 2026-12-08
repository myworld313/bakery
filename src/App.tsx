const STYLES = [
  { name: 'display',    spec: 'EB Garamond ExtraBold · 64/69.76 · -2.5%', cls: 'font-serif font-extrabold text-display' },
  { name: 'heading',    spec: 'EB Garamond ExtraBold · 40/46 · -1%', cls: 'font-serif font-extrabold text-heading' },
  { name: 'subheading', spec: 'EB Garamond ExtraBold · 28/36 · -1%', cls: 'font-serif font-extrabold text-subheading' },
  { name: 'title',      spec: 'EB Garamond ExtraBold · 24/32 · +3% · caps', cls: 'font-serif font-extrabold uppercase text-title' },
  { name: 'body',       spec: 'Karla Regular · 20/30',              cls: 'text-body' },
  { name: 'body-sm',    spec: 'Karla Regular · 18/28',              cls: 'text-body-sm' },
  { name: 'meta',       spec: 'Karla SemiBold · 18/28',             cls: 'font-semibold text-meta' },
  { name: 'unit',       spec: 'Karla Regular · 16/24',              cls: 'text-unit' },
  { name: 'price',      spec: 'Karla Bold · 20/28 · -1%',           cls: 'font-bold text-price' },
  { name: 'button',     spec: 'Karla Bold · 20/28',                 cls: 'font-bold text-button' },
  { name: 'label',      spec: 'Karla Bold · 14/20 · +8% · caps',    cls: 'font-bold uppercase text-label' },
]

const SAMPLE = 'Handgloves & 38'

function App() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <header className="border-b-2 border-border-strong pb-6">
        <p className="font-bold uppercase text-label text-text-muted">Sunday Loaf</p>
        <h1 className="mt-3 font-serif font-extrabold text-display">Typography</h1>
        <p className="mt-4 text-body-sm text-text-muted">
          EB Garamond for display through title, Karla for body and interface. Every size,
          line height and tracking below comes from the tokens in index.css, which mirror the
          text styles in the Figma file.
        </p>
      </header>

      <div className="mt-12 flex flex-col gap-card-group">
        {STYLES.map((s) => (
          <section key={s.name} className="border-b border-border pb-6">
            <div className="flex flex-wrap items-baseline gap-card-pair">
              <span className="font-bold uppercase text-label">{s.name}</span>
              <span className="text-unit text-text-muted">{s.spec}</span>
            </div>
            <p className={`mt-3 ${s.cls}`}>{SAMPLE}</p>
          </section>
        ))}
      </div>

      <section className="mt-12">
        <p className="font-bold uppercase text-label text-text-muted">Character set</p>
        <p className="mt-3 font-serif font-extrabold text-subheading">
          ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789
        </p>
        <p className="mt-2 text-body-sm">
          ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789
        </p>
      </section>
    </main>
  )
}

export default App
