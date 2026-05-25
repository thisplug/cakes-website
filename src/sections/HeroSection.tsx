import AnimatedContent from '@/components/effects/AnimatedContent/AnimatedContent'
import Aurora from '@/components/effects/Aurora/Aurora'
import BlurText from '@/components/effects/BlurText/BlurText'
import GradientText from '@/components/effects/GradientText/GradientText'
import ShinyText from '@/components/effects/ShinyText/ShinyText'
import CakeImage from '@/components/catalog/CakeImage/CakeImage'
import { cakes, site } from '@/data/site'
import { scrollToSection } from '@/lib/scrollToSection'
import type { Cake } from '@/data/site'

type HeroSectionProps = {
  onOrder: (cake: Cake) => void
}

export default function HeroSection({ onOrder }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="hero-fit scroll-mt-header relative flex min-h-svh flex-col pt-[calc(3.75rem+env(safe-area-inset-top))] lg:pt-[calc(4.5rem+env(safe-area-inset-top))]"
    >
      <div className="full-bleed pointer-events-none absolute inset-0 opacity-60">
        <Aurora
          colorStops={['#4c1d95', '#f97316', '#1e1030']}
          amplitude={0.85}
          blend={0.65}
          speed={0.5}
        />
      </div>
      <div className="full-bleed pointer-events-none absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink" />

      <div className="site-container relative z-10 grid w-full flex-1 items-center gap-8 py-8 sm:gap-10 sm:py-10 md:gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-[clamp(2rem,4vw,5rem)] lg:py-12 2xl:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-4 font-mono text-[10px] tracking-widest text-purple sm:mb-6 sm:text-xs">
            {site.city} · продукция
          </p>

          <h1 className="font-display text-[clamp(2.25rem,6vw,5.5rem)] leading-[1.05] font-semibold">
            <GradientText
              colors={['#faf5ff', '#f97316', '#a855f7', '#faf5ff']}
              animationSpeed={7}
              className="font-display"
            >
              {site.brand}
            </GradientText>
          </h1>

          <div className="mt-2 sm:mt-3">
            <ShinyText
              text={site.tagline}
              speed={3}
              color="#b8a8c8"
              shineColor="#fdba74"
              className="font-display text-xl sm:text-2xl md:text-3xl"
            />
          </div>

          <div className="mt-6 max-w-xl text-sm leading-relaxed text-cream-muted sm:mt-8 sm:text-base xl:max-w-2xl 2xl:max-w-3xl">
            <BlurText
              text="Авторские мини-торты в подарочной коробке — для тех, кто ценит вкус, эстетику и внимание к деталям."
              delay={90}
              animateBy="words"
              direction="bottom"
              className="justify-start text-sm text-cream-muted sm:text-base"
            />
          </div>

          <div className="mt-8 flex flex-col gap-3 xs:flex-row xs:flex-wrap sm:mt-10">
            <button
              type="button"
              onClick={() => scrollToSection('catalog')}
              className="w-full rounded-lg bg-orange px-7 py-3 text-sm font-semibold text-ink transition hover:bg-orange-bright xs:w-auto"
            >
              Каталог
            </button>
            <a
              href={site.telegram}
              target="_blank"
              rel="noreferrer"
              className="w-full rounded-lg border border-white/15 px-7 py-3 text-center text-sm font-medium text-cream transition hover:border-purple/40 hover:text-purple-bright xs:w-auto"
            >
              {site.telegramHandle}
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-2 border-t border-white/10 pt-6 sm:mt-14 sm:gap-4 sm:pt-8">
            <div className="text-center sm:text-left">
              <dt className="font-display text-xl text-orange sm:text-2xl">24ч</dt>
              <dd className="mt-0.5 text-[10px] leading-tight text-cream-muted sm:mt-1 sm:text-xs">
                срочный заказ
              </dd>
            </div>
            <div className="text-center sm:text-left">
              <dt className="font-display text-xl text-orange sm:text-2xl">100%</dt>
              <dd className="mt-0.5 text-[10px] leading-tight text-cream-muted sm:mt-1 sm:text-xs">
                ручная работа
              </dd>
            </div>
            <div className="text-center sm:text-left">
              <dt className="font-display text-xl text-orange sm:text-2xl">4+</dt>
              <dd className="mt-0.5 text-[10px] leading-tight text-cream-muted sm:mt-1 sm:text-xs">
                базовых вкуса
              </dd>
            </div>
          </dl>
        </div>

        <AnimatedContent distance={80} duration={1} className="w-full">
          <div className="relative w-full lg:min-h-0 lg:flex lg:items-center lg:justify-end">
            <div className="absolute -inset-3 rounded-[1.5rem] bg-gradient-to-br from-purple/25 via-transparent to-orange/15 blur-2xl sm:-inset-4 sm:rounded-[2rem]" />
            <button
              type="button"
              onClick={() => onOrder(cakes[0])}
              className="group relative block w-full overflow-hidden rounded-2xl border border-white/10 text-left shadow-2xl shadow-black/50 transition hover:border-orange/40 sm:rounded-[2rem]"
            >
              <CakeImage
                src={cakes[0].image}
                alt={cakes[0].name}
                fallback="/images/cake-1.svg"
                className="hero-image aspect-[4/5] w-full max-h-[min(70svh,520px)] object-cover transition duration-500 group-hover:scale-[1.02] lg:max-h-[min(calc(100svh-7rem),720px)] xl:aspect-[5/6] 2xl:max-h-[calc(100svh-7rem)]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/80 to-transparent p-4 sm:p-6">
                <p className="text-[10px] uppercase tracking-widest text-purple sm:text-xs">Хит недели</p>
                <p className="font-display text-lg sm:text-xl">{cakes[0].name}</p>
                <p className="text-xs text-cream-muted sm:text-sm">{cakes[0].price}</p>
                <span className="mt-2 inline-flex items-center gap-1 rounded-lg border border-orange/40 bg-orange/10 px-3 py-1.5 text-xs font-medium text-orange-bright sm:mt-3">
                  Заказать →
                </span>
              </div>
            </button>
          </div>
        </AnimatedContent>
      </div>
    </section>
  )
}
