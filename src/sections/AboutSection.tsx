import AnimatedContent from '@/components/effects/AnimatedContent/AnimatedContent'
import ScrollReveal from '@/components/effects/ScrollReveal/ScrollReveal'
import CakeImage from '@/components/catalog/CakeImage/CakeImage'
import SectionLabel from '@/components/common/SectionLabel'
import { features } from '@/data/site'
import { SECTION_PAD } from '@/styles/constants'

export default function AboutSection() {
  return (
    <section id="about" className={`scroll-mt-header border-t border-white/5 ${SECTION_PAD}`}>
      <div className="site-container">
        <AnimatedContent>
          <SectionLabel n="01" text="О нас" />
        </AnimatedContent>

        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-[1fr_1.2fr] lg:items-end lg:gap-12">
          <ScrollReveal
            enableBlur
            baseOpacity={0.2}
            blurStrength={5}
            textClassName="font-display text-[clamp(1.5rem,5vw,2.75rem)] leading-snug text-cream"
          >
            Кондитерская продукция — компактно, красиво, по-настоящему вкусно
          </ScrollReveal>
          <p className="text-base leading-relaxed text-cream-muted sm:text-lg lg:pb-2">
            Мы не делаем огромные торты на сотню гостей. Наша специализация — персональный
            продукция: один торт, один повод, максимум эмоций.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:mt-16 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((item, i) => (
            <AnimatedContent key={item.title} distance={40} delay={i * 0.1}>
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-card">
                <CakeImage
                  src={item.image}
                  alt={item.title}
                  className="aspect-[5/3] w-full object-cover"
                />
                <div className="p-4 sm:p-6">
                  <span className="font-mono text-purple/60">0{i + 1}</span>
                  <h3 className="mt-2 font-display text-lg text-cream sm:text-xl">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream-muted">{item.text}</p>
                </div>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  )
}
