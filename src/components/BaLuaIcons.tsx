import React from 'react'

/**
 * Bộ icon & sticker vẽ tay độc quyền mang phong cách màu nước & bút mực nâu ấm
 * dành riêng cho "Đám ra nghề của Anh Ba Lúa".
 * Không sử dụng bất kỳ icon library hay sticker bên ngoài nào.
 */

interface IconProps {
  className?: string
  size?: number
}

const baseProps = (size: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: '0 0 40 40',
  fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg',
  className,
  'aria-hidden': true as const,
})

/** Bông lúa vàng An Giang — icon đặc trưng của Anh Ba Lúa */
export const RiceSprigIcon: React.FC<IconProps> = ({ className = '', size = 22 }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M11 35C14 26 20 17 29 7"
      stroke="#5c4732"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M14 29C9 27 7 22 9 17C13 20 15 24 14 29Z"
      fill="#76b852"
      stroke="#4a3b2a"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M18 23C14 20 13 15 16 12C19 15 20 19 18 23Z"
      fill="#f4c95d"
      stroke="#6e5028"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M20 22C24 22 28 19 29 15C25 15 21 18 20 22Z"
      fill="#eab308"
      stroke="#6e5028"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M23 16C19 13 19 9 22 6C25 9 25 13 23 16Z"
      fill="#facc15"
      stroke="#6e5028"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M25 15C29 14 33 11 33 8C29 8 26 11 25 15Z"
      fill="#f5d273"
      stroke="#6e5028"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <circle cx="30" cy="6.5" r="2.2" fill="#fde68a" stroke="#6e5028" strokeWidth="1.2" />
  </svg>
)

/** Nón tốt nghiệp nét màu nước */
export const GradCapIcon: React.FC<IconProps> = ({ className = '', size = 22 }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M4 17L20 9L36 17L20 25L4 17Z"
      fill="#2e7d52"
      stroke="#3b2f24"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M11 21V28C11 28 15 32 20 32C25 32 29 28 29 28V21"
      fill="#4ca068"
      fillOpacity="0.65"
      stroke="#3b2f24"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M34 18V27"
      stroke="#c89228"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="34" cy="29" r="2.6" fill="#f2c94c" stroke="#5c4732" strokeWidth="1.2" />
    <circle cx="20" cy="17" r="2" fill="#f5d76e" />
  </svg>
)

/** Mái trường làng / THPT Chu Văn An */
export const SchoolHouseIcon: React.FC<IconProps> = ({ className = '', size = 22 }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M5 19L20 8L35 19"
      fill="#e07a5f"
      stroke="#4a3b2a"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M9 19V33H31V19"
      fill="#fef6d8"
      stroke="#4a3b2a"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <rect x="17" y="24" width="6" height="9" rx="1" fill="#3a7d44" stroke="#4a3b2a" strokeWidth="1.3" />
    <rect x="11.5" y="22" width="4" height="4.5" rx="0.8" fill="#7ec4cf" stroke="#4a3b2a" strokeWidth="1.1" />
    <rect x="24.5" y="22" width="4" height="4.5" rx="0.8" fill="#7ec4cf" stroke="#4a3b2a" strokeWidth="1.1" />
    <path d="M20 8V3" stroke="#4a3b2a" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M20 3H27L25.5 5.5L27 8H20" fill="#dc4c3e" stroke="#4a3b2a" strokeWidth="1.1" strokeLinejoin="round" />
  </svg>
)

/** Tòa nhà Đại học Công nghệ Kỹ Thuật TP.HCM */
export const TowerIcon: React.FC<IconProps> = ({ className = '', size = 22 }) => (
  <svg {...baseProps(size, className)}>
    <rect x="5" y="22" width="8" height="12" rx="1" fill="#f7f9f2" stroke="#4a3b2a" strokeWidth="1.4" />
    <rect x="27" y="22" width="8" height="12" rx="1" fill="#f7f9f2" stroke="#4a3b2a" strokeWidth="1.4" />
    <rect x="12" y="7" width="16" height="27" rx="1.5" fill="#e8f5fa" stroke="#3b4d54" strokeWidth="1.5" />
    <rect x="15" y="10" width="10" height="18" rx="0.8" fill="#6ab7d6" opacity="0.85" />
    <line x1="15" y1="15" x2="25" y2="15" stroke="#fefefe" strokeWidth="1.3" />
    <line x1="15" y1="20" x2="25" y2="20" stroke="#fefefe" strokeWidth="1.3" />
    <line x1="15" y1="25" x2="25" y2="25" stroke="#fefefe" strokeWidth="1.3" />
    <rect x="17" y="29" width="6" height="5" fill="#3b7a57" />
    <path d="M16 7L20 3L24 7" fill="#3b7a57" stroke="#3b4d54" strokeWidth="1.3" strokeLinejoin="round" />
  </svg>
)

/** Hoa sen hồng miền Tây (thay icon trái tim/hoa trang trí) */
export const LotusIcon: React.FC<IconProps> = ({ className = '', size = 22 }) => (
  <svg {...baseProps(size, className)}>
    <ellipse cx="20" cy="31" rx="13" ry="3.5" fill="#65a85e" fillOpacity="0.6" stroke="#3b5e35" strokeWidth="1.3" />
    <path
      d="M20 9C16 14 16 22 20 28C24 22 24 14 20 9Z"
      fill="#f5b3c4"
      stroke="#6d434f"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M20 28C13 24 9 18 11 12C15 15 18 21 20 28Z"
      fill="#f9ccd8"
      stroke="#6d434f"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M20 28C27 24 31 18 29 12C25 15 22 21 20 28Z"
      fill="#f9ccd8"
      stroke="#6d434f"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <circle cx="20" cy="24.5" r="2.2" fill="#f7d060" />
  </svg>
)

/** Ghim bản đồ mang dáng nón lá & mầm xanh */
export const PinMapIcon: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M20 5C13.4 5 8 10.2 8 16.6C8 25.5 20 35 20 35C20 35 32 25.5 32 16.6C32 10.2 26.6 5 20 5Z"
      fill="#52a467"
      stroke="#3b2f24"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <circle cx="20" cy="16.5" r="5.5" fill="#fef7db" stroke="#3b2f24" strokeWidth="1.3" />
    <circle cx="20" cy="16.5" r="2.2" fill="#e59f24" />
  </svg>
)

/** Tờ lịch xé vẽ màu nước */
export const CalendarIcon: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg {...baseProps(size, className)}>
    <rect x="6" y="9" width="28" height="25" rx="4" fill="#fefbf0" stroke="#4a3b2a" strokeWidth="1.6" />
    <path d="M6 14C6 11.2 8.2 9 11 9H29C31.8 9 34 11.2 34 14V17H6V14Z" fill="#46965c" stroke="#4a3b2a" strokeWidth="1.5" />
    <path d="M13 6V11M27 6V11" stroke="#4a3b2a" strokeWidth="2" strokeLinecap="round" />
    <circle cx="14" cy="23.5" r="1.7" fill="#7aa874" />
    <circle cx="20" cy="23.5" r="1.7" fill="#eab308" />
    <circle cx="26" cy="23.5" r="1.7" fill="#7aa874" />
    <circle cx="14" cy="29" r="1.7" fill="#7aa874" />
    <circle cx="20" cy="29" r="1.7" fill="#7aa874" />
  </svg>
)

/** Đồng hồ bỏ túi cổ điển màu nước */
export const ClockIcon: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="20" cy="21" r="12.5" fill="#fefbf0" stroke="#4a3b2a" strokeWidth="1.6" />
    <circle cx="20" cy="21" r="9.5" fill="#e9f7dd" fillOpacity="0.6" />
    <path d="M16 5.5H24M20 5.5V8.5" stroke="#4a3b2a" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M20 14V21L25 24" stroke="#367a48" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="20" cy="21" r="1.8" fill="#c89228" />
  </svg>
)

/** Phong bì thư sáp ong vẽ tay */
export const EnvelopeIcon: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg {...baseProps(size, className)}>
    <rect x="4" y="10" width="32" height="22" rx="3.5" fill="#fef7dc" stroke="#4a3b2a" strokeWidth="1.6" />
    <path d="M5 12L20 23L35 12" stroke="#4a3b2a" strokeWidth="1.5" strokeLinejoin="round" />
    <circle cx="20" cy="22" r="4.2" fill="#e8b238" stroke="#6a481f" strokeWidth="1.3" />
    <circle cx="20" cy="22" r="1.4" fill="#fef9c3" />
  </svg>
)

/** Thiệp mở tung bung nét màu nước */
export const OpenLetterIcon: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg {...baseProps(size, className)}>
    <path d="M10 17V9C10 7.9 10.9 7 12 7H28C29.1 7 30 7.9 30 9V17" fill="#fefcf2" stroke="#4a3b2a" strokeWidth="1.5" />
    <path d="M5 17L20 25L35 17V31C35 32.1 34.1 33 33 33H7C5.9 33 5 32.1 5 31V17Z" fill="#50a367" stroke="#4a3b2a" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M15 12H25M15 16H22" stroke="#5a8f5e" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

/** Chiếc xuồng ba lá miền Tây đích thực (không mui, mũi & lái nhọn vểnh nhẹ, 3 tấm ván) */
export const SampanIcon: React.FC<IconProps> = ({ className = '', size = 26 }) => (
  <svg {...baseProps(size, className)}>
    {/* Slender open-top 3-plank wooden hull with upturned pointed bow & stern (NO roof!) */}
    <path
      d="M2 22C10 25 30 25 38 21L35.5 26.5C28 30.5 12 30.5 4.5 26.5L2 22Z"
      fill="#9c663c"
      stroke="#4a3322"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    {/* Inner wooden cross-rib planks */}
    <line x1="12" y1="23.5" x2="12" y2="27.5" stroke="#5c3a1e" strokeWidth="1.3" />
    <line x1="20" y1="24" x2="20" y2="28" stroke="#5c3a1e" strokeWidth="1.3" />
    <line x1="28" y1="23.5" x2="28" y2="27.5" stroke="#5c3a1e" strokeWidth="1.3" />
    {/* Rowers silhouette with Nón lá + wooden paddle (dầm) */}
    <path d="M18 22L21 14L24 22Z" fill="#5da15a" stroke="#3c5a32" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M15 14L21 9.5L27 14Z" fill="#f7e29c" stroke="#7c5b28" strokeWidth="1.2" strokeLinejoin="round" />
    <line x1="22" y1="17" x2="31" y2="29" stroke="#6b4423" strokeWidth="1.7" strokeLinecap="round" />
    {/* Subtle water ripples */}
    <path d="M5 32.5C12 34 22 33.5 31 32.5" stroke="#58a6c8" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

/** La bàn / Chỉ đường màu nước */
export const CompassIcon: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="20" cy="20" r="13.5" fill="#fefbf0" stroke="#4a3b2a" strokeWidth="1.6" />
    <path d="M26 14L22 22L14 26L18 18L26 14Z" fill="#46965c" stroke="#3b2f24" strokeWidth="1.3" strokeLinejoin="round" />
    <path d="M26 14L22 22L18 18L26 14Z" fill="#e59f24" />
    <circle cx="20" cy="20" r="1.8" fill="#fefbf0" stroke="#3b2f24" strokeWidth="1.1" />
  </svg>
)

/** Áo bà ba / Trang phục gợi ý */
export const ShirtIcon: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M14 8L20 11L26 8L34 13L30 20L26 18V33H14V18L10 20L6 13L14 8Z"
      fill="#8fd175"
      stroke="#3d4f33"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M20 11V21" stroke="#3d4f33" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="20" cy="15" r="1.1" fill="#fef9c3" />
    <circle cx="20" cy="19" r="1.1" fill="#fef9c3" />
  </svg>
)

/** Hai bàn tay / Lời chúc gắn kết */
export const CheerIcon: React.FC<IconProps> = ({ className = '', size = 22 }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M11 26L15 11L24 14L19 29Z"
      fill="#f6cf65"
      stroke="#5c4732"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M29 26L25 11L16 14L21 29Z"
      fill="#87c96d"
      fillOpacity="0.88"
      stroke="#3d4f33"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path d="M20 5V9M12 7L14.5 10M28 7L25.5 10" stroke="#e09f24" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M12 32H28" stroke="#5c4732" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

/** Ngôi sao lấp lánh vẽ tay 4 cánh */
export const SparkleStarIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M20 4C21.5 13 27 18.5 36 20C27 21.5 21.5 27 20 36C18.5 27 13 21.5 4 20C13 18.5 18.5 13 20 4Z"
      fill="#f7d060"
      stroke="#855f1e"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
  </svg>
)

/** Pháo giấy hoa lúa chúc mừng */
export const ConfettiPopIcon: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg {...baseProps(size, className)}>
    <path d="M8 32L17 13L27 23L8 32Z" fill="#e8b238" stroke="#5c4732" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M12 24L20 30" stroke="#3c7a49" strokeWidth="2.2" />
    <circle cx="25" cy="9" r="2.2" fill="#52a467" />
    <circle cx="33" cy="17" r="2" fill="#e07a5f" />
    <path d="M21 15C24 12 28 12 31 10" stroke="#46965c" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M28 22C31 23 33 26 35 25" stroke="#eab308" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

/** Biểu tượng sao chép tờ giấy chồng nhau */
export const CopyNoteIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg {...baseProps(size, className)}>
    <rect x="13" y="8" width="18" height="22" rx="2.5" fill="#eaf5df" stroke="#4a3b2a" strokeWidth="1.5" />
    <rect x="8" y="12" width="18" height="22" rx="2.5" fill="#fefcf2" stroke="#4a3b2a" strokeWidth="1.5" />
    <path d="M12 18H22M12 23H20" stroke="#4f8b55" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

/** Dấu tick vẽ bút mực xanh lá */
export const CheckInkIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="20" cy="20" r="13" fill="#dff5d3" stroke="#367a48" strokeWidth="1.6" />
    <path
      d="M12.5 20.5L17.8 25.5L28 14.5"
      stroke="#1e6b38"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

/** Mũi tên tải xuống nét bút */
export const DownloadInkIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg {...baseProps(size, className)}>
    <path d="M20 7V24" stroke="#3b5e35" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M12.5 17.5L20 25L27.5 17.5" stroke="#3b5e35" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M8 29C12 31.5 28 31.5 32 29" stroke="#5c4732" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

/** Nút mở liên kết ngoài */
export const ExternalInkIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg {...baseProps(size, className)}>
    <path d="M17 10H10C8.9 10 8 10.9 8 12V30C8 31.1 8.9 32 10 32H28C29.1 32 30 31.1 30 30V23" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M21 8H32V19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M31 9L17 23" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
)

/** Dây nối tạo link mời */
export const LinkRibbonIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M17 23L23 17"
      stroke="#5c4732"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M21 12L24 9C26.8 6.2 31.2 6.2 34 9C36.8 11.8 36.8 16.2 34 19L29 24C26.2 26.8 21.8 26.8 19 24"
      stroke="#367a48"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M19 28L16 31C13.2 33.8 8.8 33.8 6 31C3.2 28.2 3.2 23.8 6 21L11 16C13.8 13.2 18.2 13.2 21 16"
      stroke="#b78522"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
)

/** Nốt nhạc / Loa âm thanh bật */
export const SoundOnIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M10 16H16L24 9V31L16 24H10V16Z"
      fill="#76b852"
      stroke="#3d4f33"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path d="M29 14C31.5 17 31.5 23 29 26" stroke="#367a48" strokeWidth="2" strokeLinecap="round" />
    <path d="M33 10C37 15.5 37 24.5 33 30" stroke="#76b852" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

/** Nút tắt âm */
export const SoundOffIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M10 16H16L24 9V31L16 24H10V16Z"
      fill="#cbd5c0"
      stroke="#5c4732"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path d="M29 15L36 25M36 15L29 25" stroke="#c2593f" strokeWidth="2.1" strokeLinecap="round" />
  </svg>
)

/** Đóng dấu X nét mực */
export const CloseInkIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg {...baseProps(size, className)}>
    <path d="M11 11L29 29M29 11L11 29" stroke="#5c4732" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
)

/** Nhóm bạn / Nhiều khách */
export const GroupIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="14" cy="14" r="4.5" fill="#f6cf65" stroke="#5c4732" strokeWidth="1.4" />
    <path d="M6 30C6 24 10 21 14 21C18 21 22 24 22 30" fill="#76b852" stroke="#3d4f33" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="27" cy="15" r="3.8" fill="#f5d9a1" stroke="#5c4732" strokeWidth="1.3" />
    <path d="M22 30C22.5 25 25 22 28.5 22C31.5 22 34 24.5 34.5 30" fill="#50a367" stroke="#3d4f33" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
)

/** Khung máy ảnh nét mực (dành cho ảnh tạm) */
export const CameraInkIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg {...baseProps(size, className)}>
    <path d="M6 14C6 12.3 7.3 11 9 11H13L15.5 7.5H24.5L27 11H31C32.7 11 34 12.3 34 14V29C34 30.7 32.7 32 31 32H9C7.3 32 6 30.7 6 29V14Z" fill="#fefbf0" stroke="#4a3b2a" strokeWidth="1.6" strokeLinejoin="round" />
    <circle cx="20" cy="21" r="6" fill="#9ed1a8" stroke="#3b5e35" strokeWidth="1.6" />
    <circle cx="20" cy="21" r="2.2" fill="#fefbf0" />
  </svg>
)

/** Sticker trang trí góc thiệp: cành lúa & lá xanh màu nước */
export const RiceCornerGarland: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M6 58C46 50 100 34 166 12" stroke="#5c4732" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M22 54C12 42 16 28 28 24C28 36 26 46 22 54Z" fill="#77b85a" fillOpacity="0.82" stroke="#3d5432" strokeWidth="1.3" />
    <path d="M44 48C48 36 60 28 70 30C62 40 52 46 44 48Z" fill="#5da65e" fillOpacity="0.78" stroke="#3d5432" strokeWidth="1.3" />
    <path d="M74 39C68 25 74 14 86 12C84 24 80 34 74 39Z" fill="#f3c653" fillOpacity="0.92" stroke="#6e5028" strokeWidth="1.2" />
    <path d="M98 31C106 20 118 14 126 16C116 26 108 30 98 31Z" fill="#e9b83e" fillOpacity="0.92" stroke="#6e5028" strokeWidth="1.2" />
    <path d="M126 22C126 12 134 6 144 6C140 16 134 21 126 22Z" fill="#f7d572" stroke="#6e5028" strokeWidth="1.2" />
    <circle cx="56" cy="22" r="4" fill="#f4b6c2" fillOpacity="0.8" />
    <circle cx="108" cy="40" r="3" fill="#f6cf65" fillOpacity="0.75" />
    <circle cx="152" cy="12" r="3.4" fill="#f8d87b" stroke="#6e5028" strokeWidth="1" />
  </svg>
)

/** Con dấu sáp ong vẽ tay độc quyền cho phong bì "Anh Ba Lúa" */
export const BaLuaWaxSeal: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 110 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Organic scalloped wax seal shape */}
    <path
      d="M55 6C65 4 74 11 82 16C91 21 98 29 101 39C105 49 104 60 100 70C96 80 88 89 79 95C70 101 59 105 48 103C37 101 27 95 19 86C11 77 7 66 7 54C7 42 12 31 20 22C28 13 44 8 55 6Z"
      fill="#d89b2b"
      stroke="#7a4f18"
      strokeWidth="2.5"
    />
    <circle cx="55" cy="54" r="39" fill="#eab949" stroke="#fef3c7" strokeWidth="2.2" strokeDasharray="4 3" />
    <circle cx="55" cy="54" r="33" fill="#cf8f20" fillOpacity="0.22" stroke="#855618" strokeWidth="1.4" />
    {/* Tiny hand-drawn graduation cap + golden rice wreath inside seal */}
    <path
      d="M27 57C26 43 34 32 45 27M83 57C84 43 76 32 65 27"
      stroke="#fef9c3"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <ellipse cx="28" cy="49" rx="3.4" ry="1.9" fill="#fef08a" transform="rotate(-35 28 49)" />
    <ellipse cx="32" cy="40" rx="3.4" ry="1.9" fill="#fef08a" transform="rotate(-22 32 40)" />
    <ellipse cx="82" cy="49" rx="3.4" ry="1.9" fill="#fef08a" transform="rotate(35 82 49)" />
    <ellipse cx="78" cy="40" rx="3.4" ry="1.9" fill="#fef08a" transform="rotate(22 78 40)" />
    <path d="M36 45L55 36L74 45L55 54L36 45Z" fill="#2e6b46" stroke="#5c4015" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M44 49V55C44 55 49 58 55 58C61 58 66 55 66 55V49" stroke="#fef9c3" strokeWidth="1.8" strokeLinecap="round" />
    <text
      x="55"
      y="74"
      textAnchor="middle"
      fill="#4c2f0a"
      fontSize="11.5"
      fontWeight="800"
      fontFamily="Baloo 2, Be Vietnam Pro, sans-serif"
      letterSpacing="0.8"
    >
      MỞ THIỆP
    </text>
  </svg>
)

/** Sticker nhân vật nhãn dán mini "Cử nhân Đất Lúa" vẽ tay */
export const BaLuaStickerBadge: React.FC<{ label: string; className?: string }> = ({
  label,
  className = '',
}) => (
  <span
    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fffaf0] text-[#3f5932] font-display font-bold text-xs shadow-[0_6px_14px_-4px_rgba(74,59,42,0.28)] border-[1.8px] border-[#d6b267] ${className}`}
  >
    <SparkleStarIcon size={15} />
    {label}
  </span>
)
