import { useEffect, useState } from 'react'
import { nav, site } from '@/data/site'

type HeaderProps = {
  onNav: (id: string) => void
}

export default function Header({ onNav }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const go = (id: string) => {
    setMenuOpen(false)
    onNav(id)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)]">
      <div className="border-b border-white/5 bg-ink/80 backdrop-blur-xl">
        <div className="site-container flex items-center justify-between gap-2 py-3 sm:gap-4 sm:py-4">
        <button
          type="button"
          onClick={() => go('hero')}
          className="flex min-w-0 items-center gap-2"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-purple/30 bg-purple/10 text-sm sm:h-9 sm:w-9">
            🍰
          </span>
          <span className="line-clamp-2 max-w-[9.5rem] font-display text-xs font-semibold leading-tight tracking-tight sm:max-w-[14rem] sm:text-sm md:line-clamp-1 md:max-w-none md:truncate md:text-lg lg:text-xl">
            {site.brand}
          </span>
        </button>

        <nav className="hidden flex-1 items-center justify-center gap-6 md:flex lg:gap-10 xl:gap-14">
          {nav.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id)}
              className="text-sm text-cream-muted transition hover:text-orange"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href={site.telegram}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-lg border border-orange/50 bg-orange/10 px-4 py-2 text-sm font-medium text-orange-bright transition hover:bg-orange/20 sm:inline-block sm:px-5 sm:py-2.5"
          >
            Заказать →
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-cream transition hover:border-purple/40 md:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          >
            {menuOpen ? (
              <span className="text-xl leading-none">✕</span>
            ) : (
              <span className="flex flex-col gap-1.5" aria-hidden>
                <span className="block h-0.5 w-5 rounded bg-cream" />
                <span className="block h-0.5 w-5 rounded bg-cream" />
                <span className="block h-0.5 w-5 rounded bg-cream" />
              </span>
            )}
          </button>
        </div>
      </div>

      </div>

      {menuOpen && (
        <div className="border-b border-white/10 bg-ink/95 backdrop-blur-xl md:hidden">
          <div className="site-container py-4">
          <nav className="flex flex-col gap-1">
            {nav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className="rounded-lg px-4 py-3 text-left text-base text-cream transition hover:bg-white/5 hover:text-orange"
              >
                {item.label}
              </button>
            ))}
            <a
              href={site.telegram}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-lg bg-orange px-4 py-3 text-center text-sm font-semibold text-ink"
            >
              Заказать в Telegram
            </a>
          </nav>
          </div>
        </div>
      )}
    </header>
  )
}
