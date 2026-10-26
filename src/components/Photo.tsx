import { useState } from 'react'
import type { CSSProperties } from 'react'
export function Photo({
  src,
  alt,
  className,
  eager = false,
  style,
  width,
  height,
}: {
  src: string
  alt: string
  className?: string
  eager?: boolean
  style?: CSSProperties
  width?: number
  height?: number
}) {
  const [failed, setFailed] = useState(false)
  if (failed)
    return (
      <span
        className={`photo-fallback ${className ?? ''}`}
        role="img"
        aria-label={alt}
        style={style}
      >
        <span>
          珍藏这一刻
          <br />
          <small>{alt}</small>
        </span>
      </span>
    )
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      width={width}
      height={height}
      style={style}
      onError={() => setFailed(true)}
    />
  )
}
