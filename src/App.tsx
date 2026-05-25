import { useEffect, useState } from 'react'
import Aurora from '@/components/Aurora/Aurora'
import AnimatedContent from '@/components/AnimatedContent/AnimatedContent'
import BlurText from '@/components/BlurText/BlurText'
import CakeCard from '@/components/CakeCard/CakeCard'
import CakeImage from '@/components/CakeImage/CakeImage'
import ClickSpark from '@/components/ClickSpark/ClickSpark'
import GradientText from '@/components/GradientText/GradientText'
import Header from '@/components/Header/Header'
import OrderModal from '@/components/OrderModal/OrderModal'
import ScrollReveal from '@/components/ScrollReveal/ScrollReveal'
import ShinyText from '@/components/ShinyText/ShinyText'
import { cakes, features, gallery, prices, site, type Cake } from '@/data/site'
import { scrollToSection } from '@/utils/scrollToSection'

function preloadImages(urls: string[]) {
  urls.forEach((src) => {
    const img = new Image()
    img.src = src
  })
}

function SectionLabel({ n, text }: { n: string; text: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3 sm:gap-4">
      <span className="font-mono text-xs tracking-widest text-purple/80">{n}</span>
      <span className="h-px w-12 flex-1 max-w-[80px] bg-purple/30 sm:w-auto" />
      <span className="text-xs font-medium uppercase tracking-[0.2em] text-cream-muted sm:tracking-[0.3em]">
        {text}
      </span>
    </div>
  )
}

const sectionPad = 'site-container py-16 sm:py-20 lg:py-28'

export default function App() {
  const [orderCake, setOrderCake] = useState<Cake | null>(null)

  useEffect(() => {
    const urls = [
      ...cakes.map((c) => c.image),
      ...gallery.map((g) => g.image),
      ...features.map((f) => f.image),
    ]
    preloadImages(urls)
  }, [])

  const openOrder = (cake: Cake) => setOrderCake(cake)
  const closeOrder = () => setOrderCake(null)

  return (
    <ClickSpark sparkColor="#f97316" sparkCount={12} sparkRadius={22}>
      <OrderModal cake={orderCake} open={orderCake !== null} onClose={closeOrder} />

      <div className="relative min-h-svh w-full bg-ink text-cream">
        <div className="full-bleed pointer-events-none absolute inset-0 bg-grid" aria-hidden />
        <Header onNav={scrollToSection} />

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
                  onClick={() => openOrder(cakes[0])}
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

        <section id="about" className={`scroll-mt-header border-t border-white/5 ${sectionPad}`}>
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

        <section id="gallery" className={`scroll-mt-header border-t border-white/5 ${sectionPad}`}>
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

        <section id="catalog" className={`scroll-mt-header ${sectionPad}`}>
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
                  <CakeCard cake={cake} index={i} featured={i === 0} onOrder={openOrder} />
                </AnimatedContent>
              ))}
            </div>
          </div>
        </section>

        <section
          id="prices"
          className={`scroll-mt-header border-t border-white/5 bg-ink-elevated ${sectionPad}`}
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

        <section id="order" className={`scroll-mt-header ${sectionPad}`}>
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

        <footer className="site-container border-t border-white/5 py-8 pb-[calc(2rem+env(safe-area-inset-bottom))] text-center text-sm text-cream-muted sm:py-10">
          <p>© Все права защищены</p>
        </footer>
      </div>
    </ClickSpark>
  )
}
