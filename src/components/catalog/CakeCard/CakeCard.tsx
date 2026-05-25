import CakeImage from '@/components/catalog/CakeImage/CakeImage'
import GlareHover from '@/components/effects/GlareHover/GlareHover'
import type { Cake } from '@/data/site'

type CakeCardProps = {
  cake: Cake
  index: number
  featured?: boolean
  onOrder: (cake: Cake) => void
}

export default function CakeCard({ cake, index, featured, onOrder }: CakeCardProps) {
  return (
    <GlareHover
      width="100%"
      height="auto"
      background="#1e1a17"
      borderColor="rgba(168, 85, 247, 0.4)"
      borderRadius="1.25rem"
      glareColor="#fdba74"
      glareOpacity={0.25}
      className="!block !h-full !w-full !border-white/10"
    >
      <button
        type="button"
        onClick={() => onOrder(cake)}
        className={`flex w-full cursor-pointer overflow-hidden text-left transition hover:opacity-95 active:opacity-90 ${featured ? 'flex-col md:flex-row' : 'flex-col'}`}
      >
        <CakeImage
          src={cake.image}
          alt={cake.name}
          fallback={`/images/cake-${index + 1}.svg`}
          className={`object-cover ${featured ? 'aspect-[4/3] w-full md:aspect-auto md:min-h-[240px] md:w-2/5 lg:min-h-[280px] lg:w-1/2' : 'aspect-[4/3] w-full sm:aspect-[5/4]'}`}
        />
        <div className={`flex flex-col justify-center p-4 sm:p-6 ${featured ? 'md:w-3/5 md:p-8 lg:w-1/2 lg:p-10' : ''}`}>
          <span className="font-mono text-xs text-purple/70">#{String(index + 1).padStart(2, '0')}</span>
          <h3 className="mt-2 font-display text-xl text-cream sm:text-2xl">{cake.name}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-cream-muted">{cake.description}</p>
          <p className="mt-4 text-lg font-semibold text-orange-bright">{cake.price}</p>
          <span className="mt-4 inline-flex w-fit items-center gap-1 rounded-lg border border-orange/40 bg-orange/10 px-3 py-1.5 text-xs font-medium text-orange-bright">
            Заказать →
          </span>
        </div>
      </button>
    </GlareHover>
  )
}
