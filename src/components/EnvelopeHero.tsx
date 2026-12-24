import React, { useState } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { EVENT_CONFIG, type GuestInfo } from '../config/eventConfig'
import { playOpenEnvelopeChime } from '../utils/sound'
import {
  BaLuaWaxSeal,
  CalendarIcon,
  OpenLetterIcon,
  PinMapIcon,
  RiceCornerGarland,
  RiceSprigIcon,
  SparkleStarIcon,
} from './BaLuaIcons'

interface EnvelopeHeroProps {
  guest: GuestInfo
  muted: boolean
  onOpened: () => void
}

function fireOpeningConfetti() {
  const colors = ['#58a665', '#92c763', '#e8b949', '#fef6d8', '#68adc4', '#f4b6c2']
  confetti({
    particleCount: 82,
    spread: 76,
    origin: { y: 0.56 },
    colors,
    scalar: 1.05,
    ticks: 240,
  })
  setTimeout(() => {
    confetti({
      particleCount: 40,
      angle: 60,
      spread: 56,
      origin: { x: 0.08, y: 0.64 },
      colors,
    })
    confetti({
      particleCount: 40,
      angle: 120,
      spread: 56,
      origin: { x: 0.92, y: 0.64 },
      colors,
    })
  }, 240)
}

export const EnvelopeHero: React.FC<EnvelopeHeroProps> = ({ guest, muted, onOpened }) => {
  const [stage, setStage] = useState<'sealed' | 'flap' | 'slide'>('sealed')

  const handleOpen = () => {
    if (stage !== 'sealed') return
    playOpenEnvelopeChime(muted)
    setStage('flap')
    fireOpeningConfetti()

    setTimeout(() => {
      setStage('slide')
    }, 520)

    setTimeout(() => {
      onOpened()
    }, 1360)
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 1.06, y: -24 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 min-h-screen flex flex-col items-center justify-center px-4 py-12"
    >
      {/* Top watercolor badge */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
        className="mb-4 watercolor-pill rounded-full px-4 py-1.5 flex items-center gap-2 text-xs sm:text-sm font-bold text-[#3b5631]"
      >
        <SparkleStarIcon size={16} />
        <span>THIỆP MỜI ĐẶC BIỆT</span>
        <span className="text-[#c09e55]">•</span>
        <span>09.01.2027</span>
        <RiceSprigIcon size={18} />
      </motion.div>

      {/* Teaser heading */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-center mb-6 max-w-2xl px-3"
      >
        <p className="font-script text-[25px] sm:text-[31px] text-[#3f3122] drop-shadow-[0_2px_10px_rgba(255,253,245,0.96)] leading-snug">
          Một chiếc thiệp nhỏ gửi từ vùng đất lúa{' '}
          <span className="whitespace-nowrap">An Giang...</span>
        </p>
        <h1 className="font-display text-3xl sm:text-[48px] font-extrabold text-[#234527] leading-[1.1] mt-0.5 drop-shadow-[0_2px_14px_rgba(255,253,245,0.98)]">
          Đám ra nghề của{' '}
          <span className="whitespace-nowrap text-[#3f8a4b]">
            Anh Ba Lúa
          </span>
        </h1>
      </motion.div>

      {/* Tactile Watercolor Envelope */}
      <div className="relative w-[min(92vw,448px)] anim-float perspective-1400">
        <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-4/5 h-8 rounded-full bg-[#4a3b2a]/22 blur-xl pointer-events-none" />

        <div
          onClick={handleOpen}
          role="button"
          tabIndex={0}
          aria-label="Chạm để mở thiệp mời Đám ra nghề của Anh Ba Lúa"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleOpen()
          }}
          className={`relative w-full h-[278px] sm:h-[306px] rounded-[26px] cursor-pointer group focus:outline-none focus-visible:ring-4 focus-visible:ring-[#e8c366] ${
            stage === 'sealed' ? 'hover:scale-[1.02] transition-transform duration-300' : ''
          }`}
        >
          {/* Back interior */}
          <div className="absolute inset-0 rounded-[26px] wc-env-back shadow-[0_22px_48px_-14px_rgba(52,66,40,0.42)] border-2 border-[#e7d8ae] overflow-hidden">
            <div className="absolute inset-0 wc-grain-overlay opacity-75" />
          </div>

          {/* Inner Sliding Cream Watercolor Invitation Card */}
          <motion.div
            initial={false}
            animate={
              stage === 'slide'
                ? { y: -116, scale: 1.02, rotate: -1 }
                : stage === 'flap'
                  ? { y: -22, scale: 0.99 }
                  : { y: 12, scale: 0.95 }
            }
            transition={{ type: 'spring', stiffness: 128, damping: 16 }}
            className="absolute inset-x-4 top-3 bottom-3 z-10 rounded-2xl bg-[#fffdf5] border-2 border-[#d9b764] shadow-lg flex flex-col items-center justify-center px-5 text-center overflow-hidden"
          >
            <div className="absolute inset-2 rounded-xl border border-dashed border-[#a6b888] pointer-events-none" />
            <RiceCornerGarland className="w-28 absolute -top-1 -left-3 opacity-80 pointer-events-none" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#3f8a4b] flex items-center gap-1.5">
              <RiceSprigIcon size={16} />
              Trân trọng kính mời
              <RiceSprigIcon size={16} className="-scale-x-100" />
            </span>
            <p className="font-display text-2xl sm:text-[26px] font-extrabold text-[#234527] mt-1 leading-tight">
              Đám ra nghề của Anh Ba Lúa
            </p>
            <p className="text-xs sm:text-sm font-semibold text-[#3b6e3f] mt-2 flex items-center gap-1.5">
              <CalendarIcon size={16} />
              {EVENT_CONFIG.timeDisplay} • {EVENT_CONFIG.dateDisplay}
            </p>
            <p className="text-[11px] text-[#5a4a35] mt-1 flex items-center gap-1">
              <PinMapIcon size={15} className="shrink-0" />
              ĐH Công nghệ Kỹ Thuật TP.HCM
            </p>
          </motion.div>

          {/* Left / Right / Bottom Watercolor Pocket Folds */}
          <div
            className="absolute inset-0 z-20 rounded-[26px] overflow-hidden pointer-events-none border-[1.5px] border-[#f2e5bd]/70"
            style={{ filter: 'drop-shadow(0 -2px 6px rgba(45, 58, 36, 0.14))' }}
          >
            <div
              className="absolute inset-0 wc-env-left"
              style={{ clipPath: 'polygon(0 0, 52% 54%, 0 100%)' }}
            />
            <div
              className="absolute inset-0 wc-env-right"
              style={{ clipPath: 'polygon(100% 0, 48% 54%, 100% 100%)' }}
            />
            <div
              className="absolute inset-0 wc-env-bottom"
              style={{ clipPath: 'polygon(0 100%, 50% 47%, 100% 100%)' }}
            />
            {/* Hand-painted gold-ink trim inside corners */}
            <svg viewBox="0 0 448 306" className="w-full h-full absolute inset-0" preserveAspectRatio="none">
              <path
                d="M16 298 L224 148 L432 298"
                fill="none"
                stroke="#f6df95"
                strokeWidth="2.2"
                strokeOpacity="0.72"
              />
            </svg>
          </div>

          {/* Personalized Guest Name Label Band */}
          <motion.div
            animate={stage !== 'sealed' ? { opacity: 0.2, y: 8 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute bottom-5 left-1/2 -translate-x-1/2 z-25 w-[86%] rounded-2xl bg-[#fffdf5]/96 border-[1.6px] border-[#d6b267] shadow-[0_8px_18px_-6px_rgba(62,48,28,0.28)] px-4 py-2.5 text-center pointer-events-none"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#4c7d4d]">
              Thân gửi / Kính mời
            </p>
            <p className="font-script text-2xl sm:text-[28px] font-bold text-[#2b4a2b] leading-tight truncate mt-0.5">
              {guest.name}
            </p>
          </motion.div>

          {/* 3D Animated Top Watercolor Flap */}
          <motion.div
            initial={false}
            animate={{ rotateX: stage === 'sealed' ? 0 : -178 }}
            transition={{ duration: 0.62, ease: [0.32, 0.72, 0, 1] }}
            style={{
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
              zIndex: stage === 'sealed' ? 30 : 5,
            }}
            className="absolute inset-x-0 top-0 h-[62%] pointer-events-none"
          >
            <div
              className="absolute inset-0 backface-hidden rounded-t-[26px] overflow-hidden wc-env-flap"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                boxShadow: '0 8px 18px rgba(45, 58, 36, 0.24)',
              }}
            >
              <svg viewBox="0 0 448 190" className="w-full h-full" preserveAspectRatio="none">
                <path
                  d="M16 0 L224 184 L432 0"
                  fill="none"
                  stroke="#f8e6a6"
                  strokeWidth="2.8"
                  strokeOpacity="0.82"
                />
              </svg>
            </div>
            <div
              className="absolute inset-0 rounded-t-[26px]"
              style={{
                transform: 'rotateX(180deg)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                background: 'linear-gradient(180deg, #e7f2d2 0%, #d4e8ba 100%)',
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              }}
            />
          </motion.div>

          {/* Hand-drawn Beeswax Seal Trigger */}
          <motion.div
            initial={false}
            animate={
              stage === 'sealed'
                ? { scale: 1, opacity: 1 }
                : { scale: 1.45, opacity: 0, rotate: 22 }
            }
            transition={{ duration: 0.35 }}
            className="absolute top-[49%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-40"
          >
            <span className="absolute -inset-2 rounded-full bg-[#f0cb66]/70 anim-seal-pulse pointer-events-none" />
            <BaLuaWaxSeal className="w-22 h-22 sm:w-24 sm:h-24 drop-shadow-[0_10px_18px_rgba(92,62,18,0.42)] group-hover:scale-110 transition-transform duration-200" />
          </motion.div>
        </div>
      </div>

      {/* CTA Button */}
      <motion.button
        type="button"
        onClick={handleOpen}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        disabled={stage !== 'sealed'}
        className="mt-8 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#3b8447] via-[#4a944e] to-[#68ad57] hover:brightness-105 text-[#fffef6] font-display font-bold text-base sm:text-lg shadow-[0_12px_26px_-8px_rgba(52,108,58,0.52)] border-2 border-[#fffaf0] flex items-center gap-2.5 cursor-pointer transition-all"
      >
        <OpenLetterIcon size={22} />
        <span>Chạm để mở thiệp mời</span>
      </motion.button>

      <p className="mt-3 hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-[#3f4b33] watercolor-pill px-4 py-1.5 rounded-full">
        <SparkleStarIcon size={15} />
        Nhấn vào bảng tên hai ngôi trường trên bức tranh để xem kỷ niệm nha!
      </p>
      <p className="mt-3 md:hidden inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#3f4b33] watercolor-pill px-4 py-1.5 rounded-full text-center">
        <RiceSprigIcon size={15} />
        An Giang • THPT Chu Văn An — ĐH Công nghệ Kỹ Thuật TP.HCM
      </p>
    </motion.div>
  )
}
