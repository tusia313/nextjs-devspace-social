import styles from './globals.css'

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16 text-center">
      <h1 className="text-4xl font-bold">DevSpace Social</h1>
      <p className="mt-2 text-ink-muted">
        Mleczne tło, atramentowy granat i butelkowa zieleń gotowe ☕
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <article className="coffee-card">
          <span className="card-badge">Next.js 15</span>
          <h2 className="mt-4 text-xl">Server Components</h2>
          <p className="mt-2 text-sm text-ink-muted">
            Szeryfowy nagłówek Fraunces + czytelna Plus Jakarta Sans.
          </p>
          <button type="button" className="btn-primary mt-5">
            Dołącz do społeczności
          </button>
        </article>

        <article className="coffee-card">
          <span className="card-badge">Auth.js</span>
          <h2 className="mt-4 text-xl">Profile i sesje</h2>
          <p className="mt-2 text-sm text-ink-muted">
            Karta z zaokrągleniem 20px i subtelnym cieniem.
          </p>
          <button type="button" className="btn-secondary mt-5">
            Przeglądaj profile
          </button>
        </article>
      </div>
    </main>
  );
}
