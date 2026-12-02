import Link from "next/link";

export default function NavMenu() {
    return (
        <header className="sticky top-0 z-40 border-b border-border-subtle bg-surface">
            {/* Górny granatowy pasek jak na stronie Chamberlain Coffee */}
            <div className="bg-ink px-4 py-2 text-center text-xs font-medium text-white">
                Welcome to DevSpace Social — connect, share &amp; build together ☕
            </div>
            {/* Główna nawigacja */}
            <nav aria-label="Main navigation"
                className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                {/* Logo w stylu Chamberlain Coffee */}
                <Link
                    href="/"
                    className="font-serif text-2xl font-bold tracking-tight text-ink transition-opacity hover:opacity-80"
                >
                    DevSpace<span className="text-brand">.</span>
                </Link>
                {/* Linki nawigacyjne */}
        <ul className="flex items-center gap-8 font-serif text-sm font-bold text-ink">
          <li>
            <Link
              href="/about"
              className="transition-colors hover:text-brand"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/blog"
              className="transition-colors hover:text-brand"
            >
              Blog
            </Link>
          </li>
          <li>
            <Link
              href="/users"
              className="transition-colors hover:text-brand"
            >
              Users
            </Link>
          </li>
        </ul>

            </nav>
        </header>
    )
}