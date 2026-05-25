import AnimatedContent from '@/components/effects/AnimatedContent/AnimatedContent'
import CakeImage from '@/components/catalog/CakeImage/CakeImage'
import SectionLabel from '@/components/common/SectionLabel'
import { gallery } from '@/data/site'
import { SECTION_PAD } from '@/styles/constants'

export default function GallerySection() {
  return (
    <section id="gallery" className={`scroll-mt-header border-t border-white/5 ${SECTION_PAD}`}>
      <div className="site-container">
        <AnimatedContent>
          <SectionLabel n="02" text="Галерея" />
          <h2 className="mt-4 font-display text-3xl sm:mt-6 sm:text-4xl md:text-5xl">Наши работы</h2>
          <p className="mt-2 max-w-lg text-sm text-cream-muted sm:mt-3 sm:text-base">
            Примеры оформления — каждый заказ уникален
          </p>
        </AnimatedContent>

        <div className="mt-8 columns-1 gap-4 min-[480px]:columns-2 md:mt-12 lg:columns-3 lg:gap-5 2xl:columns-4">
          {gallery.map((photo, i) => (
            <AnimatedContent
              key={photo.id}
              distance={35}
              delay={i * 0.05}
              className="mb-4 break-inside-avoid"
            >
              <figure className="group overflow-hidden rounded-xl border border-white/10">
                <CakeImage
                  src={photo.image}
                  alt={photo.alt}
                  className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </figure>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  )
}
