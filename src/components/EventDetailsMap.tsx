import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  EVENT_CONFIG,
  downloadIcsFile,
  getGoogleCalendarUrl,
} from '../config/eventConfig'
import {
  CalendarIcon,
  CheckInkIcon,
  ClockIcon,
  CompassIcon,
  CopyNoteIcon,
  DownloadInkIcon,
  ExternalInkIcon,
  PinMapIcon,
  ShirtIcon,
} from './BaLuaIcons'

export const EventDetailsMap: React.FC = () => {
  const [copied, setCopied] = useState(false)

  const handleCopyAddress = async () => {
    const full = `${EVENT_CONFIG.venueName}, ${EVENT_CONFIG.address}`
    try {
      await navigator.clipboard.writeText(full)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = full
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
      className="watercolor-card rounded-3xl p-6 sm:p-8 space-y-6"
    >
      {/* Section Header */}
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eef5de] border border-[#c3d59c] text-[#355d32] text-xs font-bold uppercase tracking-wider">
          <PinMapIcon size={17} />
          Thời gian & Địa điểm
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#234527] mt-2">
          Hẹn nhau tại Thủ Đức nha!
        </h2>
      </div>

      {/* Info Tiles */}
      <div className="grid sm:grid-cols-2 gap-3.5">
        <div className="rounded-2xl bg-[#fffdf7]/95 border border-[#d6c8a2] p-4 flex items-start gap-3.5 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-[#edf6df] border border-[#a8c67e] flex items-center justify-center shrink-0">
            <ClockIcon size={26} />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#3f7a44]">
              Thời gian tổ chức
            </p>
            <p className="font-display text-xl font-extrabold text-[#234527] mt-0.5 leading-tight">
              {EVENT_CONFIG.timeDisplay} • {EVENT_CONFIG.weekdayDisplay}
            </p>
            <p className="text-sm font-semibold text-[#5e523d] mt-0.5">
              Ngày {EVENT_CONFIG.dateDisplay}
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#fffdf7]/95 border border-[#b4d1db] p-4 flex items-start gap-3.5 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-[#e3f2f6] border border-[#82b9c9] flex items-center justify-center shrink-0">
            <PinMapIcon size={26} />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#2f6e87]">
              Địa điểm buổi lễ
            </p>
            <p className="font-display text-base sm:text-lg font-extrabold text-[#1e404e] mt-0.5 leading-snug">
              {EVENT_CONFIG.venueName}
            </p>
            <p className="text-xs sm:text-sm text-[#4e585a] mt-0.5">
              {EVENT_CONFIG.address}
            </p>
          </div>
        </div>
      </div>

      {/* Dress code friendly note */}
      <div className="rounded-2xl bg-[#fbf6e0]/92 border border-[#dec47a] px-4 py-3 flex items-center gap-3 text-sm text-[#4a3e2c]">
        <div className="w-10 h-10 rounded-xl bg-[#fffdf5] border border-[#d6be7a] flex items-center justify-center shrink-0">
          <ShirtIcon size={22} />
        </div>
        <p className="leading-snug">
          <strong className="font-bold text-[#2f4d2d]">Gợi ý trang phục:</strong>{' '}
          {EVENT_CONFIG.dressCode}
        </p>
      </div>

      {/* Quick Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <a
          href={getGoogleCalendarUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#3f8a4b] hover:bg-[#34763f] text-[#fffef5] text-sm font-bold shadow-md transition-all hover:-translate-y-0.5 border border-[#e7d8ae]"
        >
          <CalendarIcon size={18} />
          Thêm Google Calendar
        </a>
        <button
          type="button"
          onClick={downloadIcsFile}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#fffdf6] hover:bg-[#f4f7e6] text-[#324a2f] text-sm font-bold border border-[#c8b88a] shadow-sm transition-all hover:-translate-y-0.5 cursor-pointer"
        >
          <DownloadInkIcon size={18} />
          Tải file lịch (.ics)
        </button>
        <button
          type="button"
          onClick={handleCopyAddress}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#fffdf6] hover:bg-[#f4f7e6] text-[#324a2f] text-sm font-bold border border-[#c8b88a] shadow-sm transition-all hover:-translate-y-0.5 cursor-pointer"
        >
          {copied ? (
            <>
              <CheckInkIcon size={18} />
              Đã sao chép địa chỉ!
            </>
          ) : (
            <>
              <CopyNoteIcon size={18} />
              Sao chép địa chỉ
            </>
          )}
        </button>
      </div>

      {/* Google Map Embed */}
      <div className="rounded-2xl overflow-hidden border-2 border-[#c8b27c] shadow-lg bg-[#fffdf5]">
        <div className="bg-gradient-to-r from-[#3f8a4b] to-[#569853] text-[#fffef5] px-4 py-2.5 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
            <CompassIcon size={20} />
            <span>Bản đồ đến {EVENT_CONFIG.venueName}</span>
          </div>
          <a
            href={EVENT_CONFIG.mapDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#fffdf5]/22 hover:bg-[#fffdf5]/34 px-3 py-1 rounded-full transition-colors border border-[#fffdf5]/45"
          >
            Mở Google Maps
            <ExternalInkIcon size={13} />
          </a>
        </div>
        <div className="relative w-full h-[300px] sm:h-[340px] bg-[#edf3e2]">
          <iframe
            title="Google Map - Trường Đại học Công nghệ Kỹ Thuật TP.HCM"
            src={EVENT_CONFIG.mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </motion.section>
  )
}
