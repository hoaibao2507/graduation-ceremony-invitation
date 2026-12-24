import React from 'react'
import { motion } from 'framer-motion'
import { EVENT_CONFIG, type GuestInfo } from '../config/eventConfig'
import { PortraitFrame } from './PortraitFrame'
import { CountdownTimer } from './CountdownTimer'
import { EventDetailsMap } from './EventDetailsMap'
import { GuestRsvpWidget } from './GuestRsvpWidget'
import {
  CalendarIcon,
  EnvelopeIcon,
  GradCapIcon,
  LinkRibbonIcon,
  LotusIcon,
  PinMapIcon,
  RiceCornerGarland,
  RiceSprigIcon,
  SampanIcon,
  SchoolHouseIcon,
  SparkleStarIcon,
  TowerIcon,
} from './BaLuaIcons'

interface InvitationViewProps {
  guest: GuestInfo
  muted: boolean
  customPreviewUrl: string | null
  onReplayEnvelope: () => void
  onOpenHostModal: () => void
}

export const InvitationView: React.FC<InvitationViewProps> = ({
  guest,
  muted,
  customPreviewUrl,
  onReplayEnvelope,
  onOpenHostModal,
}) => {
  const milestones = [
    {
      Icon: SampanIcon,
      tint: 'bg-[#edf6df] border-[#a8c67e]',
      badge: 'Cội nguồn',
      title: 'Đồng nếp Phú Tân',
      desc: 'Cù lao hiền hòa giữa sông Tiền – sông Hậu, rợp bóng thốt nốt, bông điên điển và xuồng ba lá.',
    },
    {
      Icon: SchoolHouseIcon,
      tint: 'bg-[#fdf1dc] border-[#dfb574]',
      badge: 'Cấp 3',
      title: EVENT_CONFIG.highSchool.name,
      desc: 'Phú Tân, An Giang — nơi ấp ủ thanh xuân áo trắng và những ước mơ đầu đời.',
    },
    {
      Icon: TowerIcon,
      tint: 'bg-[#e3f2f6] border-[#82b9c9]',
      badge: '09/01/2027',
      title: EVENT_CONFIG.university.name,
      desc: 'Số 1 Võ Văn Ngân, Thủ Đức — chặng đường rèn giũa để chính thức "ra nghề"!',
    },
  ]

  return (
    <motion.main
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 mx-auto max-w-[780px] px-4 sm:px-6 pt-18 sm:pt-12 pb-24 space-y-6 sm:space-y-7"
    >
      {/* 1. HERO INVITATION CARD */}
      <motion.section
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.08, type: 'spring', stiffness: 160, damping: 20 }}
        className="watercolor-card rounded-[2rem] p-6 sm:p-10 text-center relative overflow-hidden"
      >
        {/* Botanical watercolor corner garlands */}
        <RiceCornerGarland className="w-36 sm:w-44 absolute top-0 left-0 opacity-85 pointer-events-none" />
        <RiceCornerGarland className="w-36 sm:w-44 absolute top-0 right-0 -scale-x-100 opacity-85 pointer-events-none" />

        {/* Dynamic Guest Greeting Ribbon */}
        <div className="relative inline-flex flex-col items-center pt-2">
          <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-gradient-to-r from-[#3f8a4b] to-[#58a154] text-[#fffef5] text-xs font-bold uppercase tracking-[0.16em] shadow-md border border-[#e9daa6]">
            <SparkleStarIcon size={15} />
            Thiệp mời đặc biệt
            <SparkleStarIcon size={15} />
          </span>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-[#5e7346]">
            Trân trọng kính mời
          </p>
          <p className="font-script text-3xl sm:text-4xl font-bold text-[#326c3b] leading-tight mt-0.5 px-4">
            {guest.name}
          </p>
        </div>

        {/* Main Title — "Đám ra nghề của Anh Ba Lúa" */}
        <div className="mt-4 relative">
          <h1 className="font-display text-4xl sm:text-[54px] font-extrabold text-[#234527] leading-[1.06] tracking-tight">
            Đám ra nghề
            <span className="block text-xl sm:text-2xl font-script font-bold text-[#a97622] my-1">
              — của —
            </span>
            <span className="inline-flex items-center justify-center gap-2 flex-wrap">
              <span className="text-[#3b8447] whitespace-nowrap">
                Anh Ba Lúa
              </span>
              <RiceSprigIcon size={40} className="inline-block -mt-1" />
            </span>
          </h1>
          <p className="mt-2.5 text-xs sm:text-sm font-semibold text-[#5a503e] max-w-md mx-auto">
            {EVENT_CONFIG.subtitle}
          </p>
        </div>

        {/* Nano Banana Watercolor Portrait Frame */}
        <div className="mt-7 mb-8">
          <PortraitFrame
            customPreviewUrl={customPreviewUrl}
            onOpenHostModal={onOpenHostModal}
          />
        </div>

        {/* Quick Key Info Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-7">
          <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#fffdf6] border border-[#c8b27c] text-[#2c432b] text-xs sm:text-sm font-bold shadow-sm">
            <CalendarIcon size={18} />
            <span>
              {EVENT_CONFIG.timeDisplay} • {EVENT_CONFIG.weekdayDisplay}, {EVENT_CONFIG.dateDisplay}
            </span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#fffdf6] border border-[#8fb9c7] text-[#284857] text-xs sm:text-sm font-bold shadow-sm">
            <PinMapIcon size={18} />
            <span>1 Võ Văn Ngân, Thủ Đức</span>
          </div>
        </div>

        {/* Live Countdown */}
        <CountdownTimer />
      </motion.section>

      {/* 2. HEARTFELT PERSONAL MESSAGE — warm, inclusive, cheerful, neutral pronouns */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.5 }}
        className="watercolor-card rounded-3xl p-6 sm:p-9 relative overflow-hidden"
      >
        <div className="flex items-center justify-center gap-2.5 mb-4">
          <span className="h-[1.5px] w-10 bg-[#c8b27c]/70" />
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#f4f7e6] border border-[#cbd2a6] text-[#3a5d34] text-xs font-bold uppercase tracking-wider">
            <LotusIcon size={18} />
            Lời gửi gắm nhỏ
          </span>
          <span className="h-[1.5px] w-10 bg-[#c8b27c]/70" />
        </div>

        <div className="max-w-2xl mx-auto space-y-3.5 text-[15px] sm:text-base leading-[1.82] text-[#3f382d]">
          <p className="font-script text-2xl sm:text-3xl font-bold text-[#326c3b]">
            Gửi {guest.name},
          </p>

          <p>
            Thế là sau bao mùa nắng gió đi học — từ thuở cắp sách bên đồng lúa xanh mướt quê nhà{' '}
            <strong className="text-[#265931]">An Giang</strong>, những buổi chiều áo trắng rộn ràng tại{' '}
            <strong className="text-[#265931]">THPT Chu Văn An</strong>, cho đến chuỗi ngày miệt mài
            đồ án ở <strong className="text-[#1f556e]">Trường Đại học Công nghệ Kỹ Thuật TP.HCM</strong>{' '}
            — cuối cùng <strong className="text-[#3f8a4b]">Anh Ba Lúa</strong> cũng tới ngày{' '}
            <strong className="text-[#a4731e]">“làm đám ra nghề”</strong> rồi đây!
          </p>

          <p>
            Hành trình này vui thiệt sự — đôi lúc cũng có hơi đuối chút xíu nhưng luôn đầy ắp tiếng
            cười nhờ có mọi người ở bên ủng hộ, hỏi han và cổ vũ. Ngày tốt nghiệp không chỉ là
            dịp khép lại một chặng đường học hành, mà còn là cái cớ siêu dễ thương để tụ họp, tay
            bắt mặt mừng, chụp vài tấm hình thiệt tươi và chia sẻ niềm vui trọn vẹn cùng nhau.
          </p>

          <p>
            Hôm đó, rất mong {guest.name} thu xếp chút thời gian ghé chung vui với{' '}
            <strong>Ba Lúa</strong> nha! Không cần hoa quà cầu kỳ đâu — chỉ cần có mặt đông đủ,
            cười thật rạng rỡ là ngày ra nghề đã “hết nước chấm” luôn rồi!
          </p>

          {guest.customNote && (
            <div className="rounded-2xl bg-[#fef6d8]/92 border border-[#dbb55b] px-4 py-3 text-sm text-[#5c4318] font-medium italic flex items-start gap-2">
              <SparkleStarIcon size={17} className="shrink-0 mt-0.5" />
              <span>Nhắn riêng đôi dòng: “{guest.customNote}”</span>
            </div>
          )}

          <div className="pt-3 text-right flex flex-col items-end">
            <p className="text-xs uppercase tracking-[0.18em] text-[#6d7455] font-semibold">
              Thân mến & hẹn ngày hội ngộ,
            </p>
            <p className="font-script text-3xl sm:text-4xl font-bold text-[#326c3b] mt-0.5 flex items-center gap-1.5">
              Anh Ba Lúa
              <RiceSprigIcon size={28} />
            </p>
          </div>
        </div>
      </motion.section>

      {/* 3. JOURNEY MILESTONES STRIP */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.5 }}
        className="watercolor-card rounded-3xl p-6 sm:p-8"
      >
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eef5de] border border-[#c3d59c] text-[#355d32] text-xs font-bold uppercase tracking-wider">
            <GradCapIcon size={18} />
            Hành trình từ quê ra phố
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#234527] mt-2">
            Ba chặng đường đáng nhớ
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 relative">
          {milestones.map((m, i) => {
            const Icon = m.Icon
            return (
              <motion.div
                key={m.title}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                className="rounded-2xl bg-[#fffdf7]/95 border border-[#d6c8a2] p-4 shadow-sm flex flex-col items-start"
              >
                <div className="flex items-center gap-2 w-full mb-2.5">
                  <div
                    className={`w-11 h-11 rounded-xl border ${m.tint} flex items-center justify-center shrink-0`}
                  >
                    <Icon size={26} />
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-[#f1f4e4] text-[#3b5a34] text-[10px] font-bold whitespace-nowrap border border-[#d3dcb5]">
                    Chặng {i + 1} • {m.badge}
                  </span>
                </div>
                <h3 className="font-display text-base font-extrabold text-[#234527] leading-snug text-balance">
                  {m.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#574f40] leading-relaxed mt-1">
                  {m.desc}
                </p>
              </motion.div>
            )
          })}
        </div>
      </motion.section>

      {/* 4. EVENT DETAILS & GOOGLE MAP */}
      <EventDetailsMap />

      {/* 5. INTERACTIVE RSVP & CELEBRATION WIDGET */}
      <GuestRsvpWidget guest={guest} muted={muted} />

      {/* 6. FOOTER WITH REPLAY & HOST LINK BUILDER */}
      <footer className="text-center space-y-3 pt-2">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={onReplayEnvelope}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full watercolor-pill hover:bg-[#fffef8] text-[#34492d] text-xs font-bold cursor-pointer transition-colors"
          >
            <EnvelopeIcon size={17} />
            Xem lại hoạt ảnh mở thiệp
          </button>
          <button
            type="button"
            onClick={onOpenHostModal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full watercolor-pill hover:bg-[#fffef8] text-[#34492d] text-xs font-bold cursor-pointer transition-colors"
          >
            <LinkRibbonIcon size={17} />
            Tạo link mời theo tên khách
          </button>
        </div>
        <p className="text-xs font-semibold text-[#3f382d] watercolor-pill inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full">
          <span>Thiệp được chăm chút cho ngày vui của</span>
          <strong className="text-[#2e6b3a]">Anh Ba Lúa</strong>
          <RiceSprigIcon size={16} />
          <span>An Giang — TP.HCM</span>
        </p>
      </footer>
    </motion.main>
  )
}
