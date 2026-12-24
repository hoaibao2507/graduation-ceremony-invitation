import React from 'react'

/**
 * Cánh hoa điên điển vàng vẽ tay bay nhẹ bằng 100% GPU CSS transform3d.
 * - Không dùng canvas loop, không setState theo frame -> 0% giật lag trên điện thoại.
 * - Màn hình lớn: 12 cánh hoa bay êm; Điện thoại: tự giảm còn 6 cánh hoa cực nhẹ.
 * - Tự tắt chuyển động khi thiết bị bật "prefers-reduced-motion".
 */

interface PetalSpec {
  left: string
  size: number
  dur: string
  delay: string
  driftX: string
  rot: string
  opacity: number
  desktopOnly?: boolean
  variant: 0 | 1 | 2
}

const PETALS: PetalSpec[] = [
  // 6 cánh hoa chính (hiện cả trên điện thoại & máy tính)
  { left: '6%', size: 18, dur: '14s', delay: '-2s', driftX: '34px', rot: '210deg', opacity: 0.9, variant: 0 },
  { left: '22%', size: 15, dur: '17s', delay: '-8s', driftX: '-28px', rot: '-185deg', opacity: 0.85, variant: 1 },
  { left: '41%', size: 16, dur: '15.5s', delay: '-5s', driftX: '24px', rot: '160deg', opacity: 0.78, variant: 2 },
  { left: '63%', size: 19, dur: '16.5s', delay: '-11s', driftX: '-32px', rot: '-220deg', opacity: 0.88, variant: 0 },
  { left: '81%', size: 15, dur: '13.5s', delay: '-4s', driftX: '26px', rot: '195deg', opacity: 0.82, variant: 1 },
  { left: '93%', size: 17, dur: '18s', delay: '-13s', driftX: '-24px', rot: '-170deg', opacity: 0.86, variant: 2 },

  // 6 cánh hoa bổ sung (chỉ hiện trên tablet/máy tính >= 640px để điện thoại siêu mượt)
  { left: '13%', size: 14, dur: '19s', delay: '-9s', driftX: '30px', rot: '240deg', opacity: 0.75, desktopOnly: true, variant: 2 },
  { left: '31%', size: 20, dur: '14.5s', delay: '-1s', driftX: '-36px', rot: '-200deg', opacity: 0.84, desktopOnly: true, variant: 0 },
  { left: '51%', size: 14, dur: '20s', delay: '-14s', driftX: '22px', rot: '175deg', opacity: 0.7, desktopOnly: true, variant: 1 },
  { left: '72%', size: 16, dur: '15s', delay: '-6s', driftX: '-26px', rot: '-190deg', opacity: 0.8, desktopOnly: true, variant: 2 },
  { left: '88%', size: 18, dur: '16s', delay: '-10s', driftX: '-22px', rot: '225deg', opacity: 0.82, desktopOnly: true, variant: 0 },
  { left: '4%', size: 15, dur: '17.5s', delay: '-15s', driftX: '38px', rot: '150deg', opacity: 0.74, desktopOnly: true, variant: 1 },
]

const PetalSvg: React.FC<{ variant: 0 | 1 | 2; size: number }> = ({ variant, size }) => {
  if (variant === 0) {
    // Cánh hoa điên điển dáng cánh bướm vàng ấm
    return (
      <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d="M14 3C9 4 5 9 6 15C7 20 11 23 14 25C17 22 21 19 22 13C23 8 19 3 14 3Z"
          fill="#f6cf4e"
          stroke="#9b6f1e"
          strokeWidth="1.2"
          strokeOpacity="0.6"
        />
        <path d="M14 6C13.2 12 13.4 17 14 22" stroke="#c88d1d" strokeWidth="0.9" strokeOpacity="0.55" />
      </svg>
    )
  }
  if (variant === 1) {
    // Nụ nhỏ bông điên điển chụm 2 cánh
    return (
      <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d="M14 22C9 19 4 14 6 8C8 4 13 6 14 11C15 6 20 4 22 8C24 14 19 19 14 22Z"
          fill="#f9dc6d"
          stroke="#9b6f1e"
          strokeWidth="1.1"
          strokeOpacity="0.55"
        />
      </svg>
    )
  }
  // Cánh hoa mỏng nhẹ ngả vàng mật ong
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M5 17C8 8 15 4 23 7C21 16 14 22 5 17Z"
        fill="#f3bf3b"
        stroke="#8d6219"
        strokeWidth="1.1"
        strokeOpacity="0.5"
      />
    </svg>
  )
}

export const DienDienPetals: React.FC = () => (
  <div
    className="fixed inset-0 z-10 overflow-hidden pointer-events-none select-none petal-layer"
    aria-hidden="true"
  >
    {PETALS.map((p, idx) => (
      <span
        key={idx}
        className={`petal-item ${p.desktopOnly ? 'hidden sm:block' : 'block'}`}
        style={
          {
            left: p.left,
            '--dur': p.dur,
            '--delay': p.delay,
            '--drift-x': p.driftX,
            '--rot': p.rot,
            '--petal-opacity': p.opacity,
          } as React.CSSProperties
        }
      >
        <PetalSvg variant={p.variant} size={p.size} />
      </span>
    ))}
  </div>
)
