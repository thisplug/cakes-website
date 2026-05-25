import { ScrollTrigger } from 'gsap/ScrollTrigger'

function getTargetScrollY(el: HTMLElement) {
  ScrollTrigger.refresh(true)
  const marginTop = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
  return Math.max(0, el.getBoundingClientRect().top + window.scrollY - marginTop)
}

export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return

  const scroll = (behavior: ScrollBehavior) => {
    window.scrollTo({ top: getTargetScrollY(el), behavior })
  }

  requestAnimationFrame(() => {
    requestAnimationFrame(() => scroll('smooth'))
  })

  // После подгрузки картинок высота страницы меняется — подправляем позицию
  const fix = () => {
    const target = getTargetScrollY(el)
    if (Math.abs(window.scrollY - target) > 12) {
      window.scrollTo({ top: target, behavior: 'auto' })
    }
  }

  window.setTimeout(fix, 400)
  window.setTimeout(fix, 900)
}
