import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { type GuestInfo } from '../config/eventConfig'
import { playPopChime } from '../utils/sound'
import {
  CheerIcon,
  ConfettiPopIcon,
  LotusIcon,
  RiceSprigIcon,
  SampanIcon,
} from './BaLuaIcons'

type RsvpChoice = 'yes' | 'maybe' | 'far' | null

interface GuestRsvpWidgetProps {
  guest: GuestInfo
  muted: boolean
}

const OPTIONS: {
  id: Exclude<RsvpChoice, null>
  Icon: React.FC<{ size?: number; className?: string }>
  label: string
  sub: string
  activeClass: string
  reply: (name: string) => string
}[] = [
  {
    id: 'yes',
    Icon: ConfettiPopIcon,
    label: 'Chắc chắn có mặt!',
    sub: 'Sẵn sàng lên đồ chụp hình liền',
    activeClass: 'bg-[#3f8a4b] text-[#fffef5] border-[#2e6b3a] shadow-lg shadow-[#3f8a4b]/25',
    reply: (name) =>
      `Trời ơi quá đã luôn ${name} ơi! Anh Ba Lúa giữ sẵn góc chụp đẹp nhất tại Thủ Đức chờ đón nè!`,
  },
  {
    id: 'maybe',
    Icon: SampanIcon,
    label: 'Đang sắp xếp nha',
    sub: 'Ráng thu xếp ghé chung vui',
    activeClass: 'bg-[#c9912b] text-[#fffef5] border-[#9f6f1b] shadow-lg shadow-[#c9912b]/25',
    reply: (name) =>
      `Mong lắm luôn á ${name}! Rảnh ghé chút xíu chụp tấm hình kỷ niệm thôi là Ba Lúa vui nguyên tuần rồi!`,
  },
  {
    id: 'far',
    Icon: LotusIcon,
    label: 'Gửi lời chúc từ xa',
    sub: 'Ở xa nhưng vẫn cổ vũ hết mình',
    activeClass: 'bg-[#4687a1] text-[#fffef5] border-[#31667c] shadow-lg shadow-[#4687a1]/25',
    reply: (name) =>
      `Cảm ơn tấm lòng của ${name} nhiều lắm! Xa mặt chứ không cách lòng, hôm đó Ba Lúa gửi hình thiệt tươi qua nha!`,
  },
]

export const GuestRsvpWidget: React.FC<GuestRsvpWidgetProps> = ({ guest, muted }) => {
  const storageKey = `ba-lua-rsvp:${guest.name}`
  const [choice, setChoice] = useState<RsvpChoice>(null)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey) as RsvpChoice
      if (saved === 'yes' || saved === 'maybe' || saved === 'far') {
        setChoice(saved)
      }
    } catch {
      // ignore storage errors
    }
  }, [storageKey])

  const handleSelect = (id: Exclude<RsvpChoice, null>) => {
    setChoice(id)
    try {
      window.localStorage.setItem(storageKey, id)
    } catch {
      // ignore
    }
    playPopChime(muted)
    confetti({
      particleCount: id === 'yes' ? 72 : 42,
      spread: 74,
      origin: { y: 0.72 },
      colors: ['#58a665', '#92c763', '#e8b949', '#fef6d8', '#68adc4', '#f4b6c2'],
    })
  }

  const activeOption = OPTIONS.find((o) => o.id === choice)

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="watercolor-card rounded-3xl p-6 sm:p-8 text-center"
    >
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fcf0cf] border border-[#dfc074] text-[#72511a] text-xs font-bold uppercase tracking-wider">
        <CheerIcon size={18} />
        Hồi âm cho vui nè
      </span>
      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#234527] mt-2">
        {guest.isCustom ? `${guest.name} ơi, hôm đó ghé chơi nha?` : 'Tình iu ơi, hôm đó ghé chung vui nha?'}
      </h2>
      <p className="text-xs sm:text-sm text-[#5e523d] mt-1.5">
        Chạm nhẹ một ô bên dưới cho xôm tụ — có pháo giấy bay tưng bừng luôn!
      </p>

      <div className="grid sm:grid-cols-3 gap-3 mt-5">
        {OPTIONS.map((opt) => {
          const active = choice === opt.id
          const Icon = opt.Icon
          return (
            <motion.button
              key={opt.id}
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleSelect(opt.id)}
              className={`rounded-2xl border-2 p-4 text-left transition-all cursor-pointer ${
                active
                  ? opt.activeClass
                  : 'bg-[#fffdf7]/95 hover:bg-[#f4f7e6] text-[#2c432b] border-[#d7c9a3]'
              }`}
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                  active ? 'bg-[#fffdf5]/92 border border-[#fffdf5]' : 'bg-[#f4f7e8] border border-[#d6dec0]'
                }`}
              >
                <Icon size={26} />
              </div>
              <p className="font-display font-bold text-base mt-2.5 leading-snug">
                {opt.label}
              </p>
              <p
                className={`text-xs mt-0.5 ${
                  active ? 'text-[#fffef5]/90' : 'text-[#625744]'
                }`}
              >
                {opt.sub}
              </p>
            </motion.button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        {activeOption && (
          <motion.div
            key={activeOption.id}
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-5 rounded-2xl bg-[#f1f6e3] border border-[#bfd296] px-5 py-3.5 text-sm font-medium text-[#2f4d2c] flex items-center justify-center gap-2"
          >
            <RiceSprigIcon size={20} className="shrink-0" />
            <span>{activeOption.reply(guest.isCustom ? guest.name : 'tình iu')}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Celebratory confetti button */}
      <div className="mt-5">
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => {
            playPopChime(muted)
            confetti({
              particleCount: 88,
              spread: 95,
              origin: { y: 0.65 },
              colors: ['#58a665', '#92c763', '#e8b949', '#fef6d8', '#68adc4', '#f4b6c2'],
            })
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#e2b346] to-[#f2d06b] hover:brightness-105 text-[#4a330c] font-display font-bold text-sm shadow-md border-2 border-[#fffaf0] cursor-pointer"
        >
          <ConfettiPopIcon size={20} />
          Bắn pháo giấy chúc mừng!
        </motion.button>
      </div>
    </motion.section>
  )
}
