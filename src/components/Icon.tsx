import type { CSSProperties } from 'react'
type IconName =
  | 'arrow'
  | 'down'
  | 'close'
  | 'music'
  | 'muted'
  | 'pin'
  | 'share'
  | 'heart'
  | 'glass'
  | 'rings'
  | 'dinner'
  | 'check'
  | 'calendar'
  | 'plus'
  | 'copy'
const paths: Record<IconName, React.ReactNode> = {
  arrow: (
    <>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </>
  ),
  down: (
    <>
      <path d="M12 4v15m-6-6 6 6 6-6" />
    </>
  ),
  close: <path d="m6 6 12 12M6 18 18 6" />,
  music: (
    <>
      <path d="M9 18V5l11-2v13M9 8l11-2" />
      <ellipse cx="6" cy="18" rx="3" ry="2.5" />
      <ellipse cx="17" cy="16" rx="3" ry="2.5" />
    </>
  ),
  muted: (
    <>
      <path d="M9 18V5l11-2v13M9 8l11-2M3 3l18 18" />
      <ellipse cx="6" cy="18" rx="3" ry="2.5" />
    </>
  ),
  pin: (
    <>
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  share: (
    <>
      <path d="M12 15V3m-4 4 4-4 4 4M5 12v8h14v-8" />
    </>
  ),
  heart: <path d="M20 5c-4-4-8 1-8 1S8 1 4 5c-5 6 8 15 8 15s13-9 8-15Z" />,
  glass: (
    <>
      <path d="M7 3h10l-1 7a4 4 0 0 1-8 0L7 3Zm5 11v7m-4 0h8M8 7h8" />
    </>
  ),
  rings: (
    <>
      <circle cx="8.5" cy="13" r="5.5" />
      <circle cx="15.5" cy="13" r="5.5" />
      <path d="m14 5 2-3 2 3" />
    </>
  ),
  dinner: (
    <>
      <path d="M5 3v6m3-6v6m-6-6v6c0 3 6 3 6 0M5 12v9M19 3v18m0-18c-5 4-5 10 0 10" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  calendar: (
    <>
      <rect x="4" y="5" width="16" height="16" rx="1" />
      <path d="M8 3v4m8-4v4M4 11h16m-11 4h6" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  copy: (
    <>
      <rect x="8" y="8" width="12" height="13" rx="1" />
      <path d="M16 8V3H3v13h5" />
    </>
  ),
}
export function Icon({
  name,
  className,
  style,
}: {
  name: IconName
  className?: string
  style?: CSSProperties
}) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      style={style}
    >
      {paths[name]}
    </svg>
  )
}
