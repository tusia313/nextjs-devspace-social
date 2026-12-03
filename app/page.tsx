import Link from "next/link";

export default function HomePage() {
  return (
    <section className="mx-auto flex max-w-4xl flex-col items-center py-8 text-center">
      <h1 className="font-serif text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        DevSpace Social
      </h1>
      <p className="mt-3 max-w-xl text-base text-ink-muted">
        A cozy space for developers to share ideas, publish posts, and build
        together ☕
      </p>

      <div className="mt-10 grid w-full gap-6 sm:grid-cols-2">
        <article className="coffee-card">
          <span className="card-badge">Next.js App Router</span>
          <h2 className="mt-6 font-serif text-2xl font-bold text-ink">
            Server Components
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Fast server-rendered pages, clean routing, and static generation out
            of the box.
          </p>
          <Link
            href="/about"
            className="mt-6 inline-block rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Explore DevSpace
          </Link>
        </article>

        <article className="coffee-card">
          <span className="card-badge">API &amp; Dynamic Routes</span>
          <h2 className="mt-6 font-serif text-2xl font-bold text-ink">
            Developer Blog
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Read articles pre-rendered from our custom Next.js API route
            handlers.
          </p>
          <Link
            href="/blog/server-components-react"
            className="mt-6 inline-block rounded-full border border-ink px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
          >
            Read latest post
          </Link>
        </article>
      </div>
    </section>
  );
}