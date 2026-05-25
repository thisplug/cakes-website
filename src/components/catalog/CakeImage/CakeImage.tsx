import { useState } from 'react'

type CakeImageProps = {
  src: string
  alt: string
  className?: string
  fallback?: string
}

export default function CakeImage({ src, alt, className = '', fallback }: CakeImageProps) {
  const [failed, setFailed] = useState(false)
  const show = !failed ? src : (fallback ?? src)

  return (
    <img
      src={show}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}
