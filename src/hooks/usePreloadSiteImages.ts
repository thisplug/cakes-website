import { useEffect } from 'react'
import { cakes, features, gallery } from '@/data/site'
import { preloadImages } from '@/lib/preloadImages'

export function usePreloadSiteImages() {
  useEffect(() => {
    const urls = [
      ...cakes.map((c) => c.image),
      ...gallery.map((g) => g.image),
      ...features.map((f) => f.image),
    ]
    preloadImages(urls)
  }, [])
}
