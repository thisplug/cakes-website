import AnimatedContent from '@/components/effects/AnimatedContent/AnimatedContent'
import Aurora from '@/components/effects/Aurora/Aurora'
import { gallery, site } from '@/data/site'
import { SECTION_PAD } from '@/styles/constants'

export default function OrderSection() {
  return (
    <section id="order" className={`scroll-mt-header ${SECTION_PAD}`}>
      <AnimatedContent distance={60} className="site-container">
        <div className="relative w-full overflow-hidden rounded-2xl border border-purple/25 sm:rounded-3xl">
          <img
            src={gallery[4].image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-25"
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-0 opacity-40">
            <Aurora colorStops={['#4c1d95', '#f97316', '#120f18']} amplitude={0.6} blend={0.7} />
          </div>
          <div className="relative bg-ink-card/90 px-5 py-10 text-center backdrop-blur-sm sm:px-10 sm:py-14 md:px-16 md:py-20">
            <p className="font-mono text-xs tracking-widest text-purple">Связаться</p>
            <h2 className="mt-3 font-display text-3xl sm:mt-4 sm:text-4xl md:text-5xl">
              Закажите продукцию
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-cream-muted sm:mt-4 sm:text-base">
              Напишите дату, повод и вкус — подберём оформление и подтвердим заказ в течение часа.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
              <a
                href={site.telegram}
                target="_blank"
                rel="noreferrer"
                className="w-full rounded-lg border border-white/20 px-8 py-3.5 text-sm font-medium text-cream transition hover:border-purple/50 sm:w-auto"
              >
                {site.telegramHandle}
              </a>
              <a
                href={site.telegram}
                target="_blank"
                rel="noreferrer"
                className="w-full rounded-lg border border-white/20 px-8 py-3.5 text-sm font-medium text-cream transition hover:border-purple/50 sm:w-auto"
              >
                {site.telegramChannelLabel}
              </a>
            </div>
          </div>
        </div>
      </AnimatedContent>
    </section>
  )
}
