import AnimatedContent from '@/components/effects/AnimatedContent/AnimatedContent'
import CakeCard from '@/components/catalog/CakeCard/CakeCard'
import SectionLabel from '@/components/common/SectionLabel'
import { cakes, type Cake } from '@/data/site'
import { SECTION_PAD } from '@/styles/constants'

type CatalogSectionProps = {
  onOrder: (cake: Cake) => void
}

export default function CatalogSection({ onOrder }: CatalogSectionProps) {
  return (
    <section id="catalog" className={`scroll-mt-header ${SECTION_PAD}`}>
      <div className="site-container">
        <AnimatedContent>
          <SectionLabel n="03" text="Каталог" />
          <h2 className="mt-4 font-display text-3xl sm:mt-6 sm:text-4xl md:text-5xl">Выберите вкус</h2>
        </AnimatedContent>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5">
          {cakes.map((cake, i) => (
            <AnimatedContent
              key={cake.id}
              distance={50}
              delay={i * 0.07}
              className={i === 0 ? 'sm:col-span-2' : ''}
            >
              <CakeCard cake={cake} index={i} featured={i === 0} onOrder={onOrder} />
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  )
}
