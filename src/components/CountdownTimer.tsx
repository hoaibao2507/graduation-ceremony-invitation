import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { EVENT_CONFIG } from '../config/eventConfig'
import { ClockIcon, ConfettiPopIcon } from './BaLuaIcons'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
  reached: boolean
}

function calcTimeLeft(): TimeLeft {
  const target = new Date(EVENT_CONFIG.eventDateISO).getTime()
  const diff = target - Date.now()

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, reached: true }
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    reached: false,
  }
}

const pad = (n: number) => String(n).padStart(2, '0')

export const CountdownTimer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calcTimeLeft())

  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(calcTimeLeft()), 1000)
    return () => window.clearInterval(id)
  }, [])

  if (timeLeft.reached) {
    return (
      <div className="rounded-2xl bg-gradient-to-r from-[#3f8a4b] to-[#68ad57] text-[#fffef6] px-5 py-4 text-center shadow-lg border border-[#e7d8ae] flex items-center justify-center gap-2">
        <ConfettiPopIcon size={24} />
        <p className="font-display text-xl font-extrabold">
          Hôm nay là Đám ra nghề của Anh Ba Lúa rồi! Hẹn gặp các tình iu nha!
        </p>
      </div>
    )
  }

  const units = [
    { label: 'Ngày', value: timeLeft.days },
    { label: 'Giờ', value: timeLeft.hours },
    { label: 'Phút', value: timeLeft.minutes },
    { label: 'Giây', value: timeLeft.seconds },
  ]

  return (
    <div className="w-full">
      <p className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#3a7542] mb-3">
        <ClockIcon size={17} />
        Đếm ngược tới giờ G
      </p>
      <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-md mx-auto">
        {units.map((u) => (
          <div
            key={u.label}
            className="rounded-2xl bg-gradient-to-b from-[#438e4e] to-[#2e6b3a] text-[#fffdf5] py-3 px-1 shadow-[0_10px_22px_-10px_rgba(46,107,58,0.52)] border-[1.6px] border-[#e7d59c]/80 flex flex-col items-center"
          >
            <motion.span
              key={u.value}
              initial={{ y: -5, opacity: 0.65 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="font-display text-2xl sm:text-3xl font-extrabold leading-none tabular-nums"
            >
              {pad(u.value)}
            </motion.span>
            <span className="text-[11px] font-semibold text-[#f3e3a3] mt-1.5 uppercase tracking-wider">
              {u.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
