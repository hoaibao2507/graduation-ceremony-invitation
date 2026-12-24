import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { EVENT_CONFIG } from '../config/eventConfig'
import {
  CloseInkIcon,
  GradCapIcon,
  PinMapIcon,
  SchoolHouseIcon,
} from './BaLuaIcons'
import { DienDienPetals } from './DienDienPetals'

type LandmarkKey = 'cva' | 'hcmute' | null

export const AnGiangBackground: React.FC<{ isOpened: boolean }> = ({ isOpened }) => {
  const [activeLandmark, setActiveLandmark] = useState<LandmarkKey>(null)
  const bgLayerRef = useRef<HTMLDivElement>(null)
  const leftPinRef = useRef<HTMLButtonElement>(null)
  const rightPinRef = useRef<HTMLButtonElement>(null)

  // Silky-smooth scroll parallax using ONE passive listener + requestAnimationFrame.
  // Writes transform3d directly on DOM refs -> zero React re-renders, locked 60fps on mobile!
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let ticking = false
    let latestY = 0

    const applyParallax = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      )
      const progress = Math.min(Math.max(latestY / maxScroll, 0), 1)
      // Gentle vertical shift inside the 1.07 scaled bleed so edges never show gaps
      const bgShiftY = -(progress * 34) + 12
      const pinShiftY = -(progress * 26) + 8

      if (bgLayerRef.current) {
        bgLayerRef.current.style.transform = `translate3d(0, ${bgShiftY.toFixed(2)}px, 0) scale(1.07)`
      }
      if (leftPinRef.current) {
        leftPinRef.current.style.transform = `translate3d(0, calc(-50% + ${pinShiftY.toFixed(2)}px), 0)`
      }
      if (rightPinRef.current) {
        rightPinRef.current.style.transform = `translate3d(0, calc(-50% + ${(pinShiftY * 1.15).toFixed(2)}px), 0)`
      }
      ticking = false
    }

    const onScroll = () => {
      latestY = window.scrollY || window.pageYOffset || 0
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(applyParallax)
      }
    }

    applyParallax()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [isOpened])

  return (
    <>
      {/* Full-viewport Nano Banana Watercolor Panorama with GPU scroll parallax */}
      <div
        className="fixed inset-0 z-0 overflow-hidden select-none pointer-events-none bg-[#f5f3e5]"
        aria-hidden="true"
      >
        <div
          ref={bgLayerRef}
          className="w-full h-full parallax-bg-layer"
        >
          <img
            src="/bg-an-giang-watercolor.jpg"
            alt=""
            decoding="async"
            className="w-full h-full object-cover object-[center_62%]"
          />
        </div>

        {/* Delicate sunlit atmospheric wash (subtle, keeps watercolor texture luminous) */}
        <div
          className="fixed inset-0 transition-opacity duration-700"
          style={{
            background: isOpened
              ? 'radial-gradient(ellipse at center, rgba(255, 252, 240, 0.34) 0%, rgba(244, 250, 232, 0.14) 55%, rgba(62, 92, 52, 0.08) 100%)'
              : 'radial-gradient(ellipse at center, rgba(255, 252, 240, 0.1) 0%, rgba(244, 250, 232, 0.02) 60%, rgba(62, 92, 52, 0.08) 100%)',
          }}
        />

        {/* Soft sunlit dust motes (desktop only to keep mobile ultra-smooth) */}
        <div className="hidden sm:block fixed inset-0 overflow-hidden">
          {[
            { left: '14%', top: '26%', size: 6, dur: '7s', delay: '0s' },
            { left: '28%', top: '18%', size: 5, dur: '6.2s', delay: '1.2s' },
            { left: '46%', top: '22%', size: 7, dur: '8s', delay: '0.6s' },
            { left: '66%', top: '20%', size: 5, dur: '6.8s', delay: '2s' },
            { left: '84%', top: '28%', size: 6, dur: '7.4s', delay: '0.9s' },
          ].map((m, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-[#fef3b8]/80 anim-mote"
              style={
                {
                  left: m.left,
                  top: m.top,
                  width: m.size,
                  height: m.size,
                  '--dur': m.dur,
                  '--delay': m.delay,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      </div>

      {/* Gentle drifting yellow bông điên điển petals (GPU transform3d, mobile-adaptive count!) */}
      <DienDienPetals />

      {/* Crisp Watercolor School Nameplate Pins (desktop & tablet with subtle scroll parallax) */}
      <div className="hidden md:block fixed inset-0 z-10 pointer-events-none">
        {/* Left Landmark: Trường THPT Chu Văn An */}
        <button
          ref={leftPinRef}
          type="button"
          onClick={() => setActiveLandmark(activeLandmark === 'cva' ? null : 'cva')}
          style={{ transform: 'translate3d(0, -50%, 0)' }}
          className="pointer-events-auto cursor-pointer absolute left-[5%] lg:left-[6%] top-[53%] flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#fffaf0]/94 hover:bg-[#fffef8] border-[1.8px] border-[#c89a45]/85 shadow-[0_10px_24px_-8px_rgba(74,59,42,0.34)] transition-colors hover:scale-105 will-change-transform"
        >
          <SchoolHouseIcon size={24} className="shrink-0" />
          <div className="text-left leading-tight">
            <p className="font-display text-[13px] font-extrabold text-[#2f5b37] whitespace-nowrap">
              THPT Chu Văn An
            </p>
            <p className="text-[10.5px] font-semibold text-[#7a5b2e] whitespace-nowrap">
              Phú Tân, An Giang
            </p>
          </div>
        </button>

        {/* Right Landmark: Trường ĐH Công nghệ Kỹ Thuật TP.HCM */}
        <button
          ref={rightPinRef}
          type="button"
          onClick={() => setActiveLandmark(activeLandmark === 'hcmute' ? null : 'hcmute')}
          style={{ transform: 'translate3d(0, -50%, 0)' }}
          className="pointer-events-auto cursor-pointer absolute right-[3%] lg:right-[4%] top-[53%] flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#fffaf0]/94 hover:bg-[#fffef8] border-[1.8px] border-[#5b99b2]/85 shadow-[0_10px_24px_-8px_rgba(52,78,88,0.32)] transition-colors hover:scale-105 will-change-transform"
        >
          <GradCapIcon size={24} className="shrink-0" />
          <div className="text-left leading-tight">
            <p className="font-display text-[12.5px] font-extrabold text-[#1e4d63] whitespace-nowrap">
              ĐH Công nghệ Kỹ Thuật TP.HCM
            </p>
            <p className="text-[10.5px] font-semibold text-[#3f7285] whitespace-nowrap">
              1 Võ Văn Ngân, Thủ Đức
            </p>
          </div>
        </button>
      </div>

      {/* Watercolor Info Card Popup when a school nameplate is clicked */}
      <AnimatePresence>
        {activeLandmark && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="fixed bottom-16 left-1/2 -translate-x-1/2 z-50 w-[min(92vw,400px)] watercolor-card rounded-3xl p-4"
          >
            <button
              type="button"
              onClick={() => setActiveLandmark(null)}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#f1eedc] hover:bg-[#e7e2c8] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Đóng thông tin"
            >
              <CloseInkIcon size={16} />
            </button>
            <div className="flex items-start gap-3 pr-7">
              <div className="w-12 h-12 rounded-2xl bg-[#f4f7e6] border border-[#d6c291] flex items-center justify-center shrink-0">
                {activeLandmark === 'cva' ? (
                  <SchoolHouseIcon size={30} />
                ) : (
                  <GradCapIcon size={30} />
                )}
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#6e8a4a]">
                  {activeLandmark === 'cva' ? 'Dấu ấn quê nhà' : 'Nơi tổ chức lễ'}
                </p>
                <h4 className="font-display text-lg font-extrabold text-[#2b4d2e] leading-tight mt-0.5">
                  {activeLandmark === 'cva'
                    ? EVENT_CONFIG.highSchool.name
                    : EVENT_CONFIG.university.name}
                </h4>
                <p className="text-xs font-semibold text-[#6a5230] flex items-center gap-1 mt-1">
                  <PinMapIcon size={15} className="shrink-0" />
                  {activeLandmark === 'cva'
                    ? EVENT_CONFIG.highSchool.location
                    : EVENT_CONFIG.university.location}
                </p>
                <p className="text-xs text-[#4d4a3a] mt-1.5 leading-relaxed">
                  {activeLandmark === 'cva'
                    ? EVENT_CONFIG.highSchool.note
                    : EVENT_CONFIG.university.note}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
