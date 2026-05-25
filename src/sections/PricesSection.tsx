import AnimatedContent from '@/components/effects/AnimatedContent/AnimatedContent'
import SectionLabel from '@/components/common/SectionLabel'
import { prices } from '@/data/site'
import { SECTION_PAD } from '@/styles/constants'

export default function PricesSection() {
  return (
    <section
      id="prices"
      className={`scroll-mt-header border-t border-white/5 bg-ink-elevated ${SECTION_PAD}`}
    >
      <div className="site-container lg:grid lg:grid-cols-2 lg:gap-16 xl:gap-[clamp(3rem,5vw,6rem)]">
        <AnimatedContent>
          <SectionLabel n="04" text="Цены" />
          <h2 className="mt-4 font-display text-3xl sm:mt-6 sm:text-4xl md:text-5xl">Прозрачный прайс</h2>
          <p className="mt-3 max-w-sm text-sm text-cream-muted sm:mt-4 sm:text-base">
            Без скрытых доплат — итог зависит только от декора и срочности.
          </p>
        </AnimatedContent>

        <ul className="mt-8 space-y-0 sm:mt-10 lg:mt-0">
          {prices.map((row, i) => (
            <AnimatedContent key={row.product} distance={25} delay={i * 0.05}>
              <li className="flex flex-col gap-1 border-b border-white/10 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:py-5">
                <span className="flex-1 text-sm text-cream sm:text-base">{row.product}</span>
                <span className="font-display text-lg text-orange-bright sm:text-xl">{row.price}</span>
              </li>
            </AnimatedContent>
          ))}
        </ul>
      </div>
    </section>
  )
}
