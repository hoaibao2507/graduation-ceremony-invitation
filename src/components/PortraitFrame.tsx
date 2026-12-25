import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { EVENT_CONFIG } from '../config/eventConfig'
import { BaLuaStickerBadge, CameraInkIcon } from './BaLuaIcons'

interface PortraitFrameProps {
  isHost?: boolean
  customPreviewUrl?: string | null
  onOpenHostModal?: () => void
}

/**
 * Hiển thị ảnh thật tại `/anh-ba-lua.jpg` nếu có.
 * Khi chưa chèn ảnh thật, tự động hiển thị tranh chân dung màu nước tạm vẽ bằng Nano Banana.
 */
export const PortraitFrame: React.FC<PortraitFrameProps> = ({
  isHost = false,
  customPreviewUrl,
  onOpenHostModal,
}) => {
  const [phase, setPhase] = useState<'custom' | 'temp'>('custom')

  useEffect(() => {
    setPhase('custom')
  }, [customPreviewUrl])

  const activeSrc =
    customPreviewUrl || (phase === 'custom' ? EVENT_CONFIG.portraitSrc : '/anh-ba-lua-temp.jpg')
  const isUsingTemp = !customPreviewUrl && phase === 'temp'

  return (
    <div className="relative mx-auto w-52 h-52 sm:w-60 sm:h-60 flex items-center justify-center">
      {/* Soft watercolor double brush ring */}
      <div
        className="absolute inset-0 rounded-full anim-spin-halo"
        style={{
          background:
            'conic-gradient(from 0deg, #58a665, #f0c95e, #8cc86c, #68adc4, #d9e89a, #58a665)',
          padding: '4px',
        }}
      >
        <div className="w-full h-full rounded-full bg-[#fefaf0]" />
      </div>

      {/* Hand-drawn sepia dashed halo */}
      <div className="absolute -inset-2.5 rounded-full border-[1.8px] border-dashed border-[#a58652]/65 pointer-events-none" />

      {/* Circular watercolor portrait frame */}
      <motion.div
        whileHover={{ scale: 1.035, rotate: 0.8 }}
        transition={{ type: 'spring', stiffness: 280, damping: 20 }}
        className="relative z-10 w-[calc(100%-14px)] h-[calc(100%-14px)] rounded-full overflow-hidden border-[5px] border-[#fffdf6] shadow-[0_14px_34px_-10px_rgba(74,59,42,0.34)] bg-[#f7f5e8]"
      >
        <img
          src={activeSrc}
          alt={isUsingTemp ? 'Ảnh màu nước tạm của Anh Ba Lúa' : 'Ảnh chân dung Anh Ba Lúa'}
          className="w-full h-full object-cover object-top"
          onError={() => {
            if (!customPreviewUrl && phase === 'custom') {
              setPhase('temp')
            }
          }}
        />
      </motion.div>

      {/* Hand-crafted sticker badge */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-2 -right-2 sm:-right-6 z-20"
      >
        <BaLuaStickerBadge label="Ra nghề rồi!" />
      </motion.div>

      {isUsingTemp &&
        (isHost ? (
          <button
            type="button"
            onClick={onOpenHostModal}
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap px-3.5 py-1 rounded-full bg-[#fffdf5]/95 hover:bg-[#f4f8e8] text-[#4a3b2a] text-[11px] font-bold shadow-[0_6px_14px_-4px_rgba(74,59,42,0.28)] border border-[#d6b267]/90 flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Nhấn để thử chèn ảnh của bạn"
          >
            <CameraInkIcon size={15} />
            Ảnh tạm — sắp cập nhật
          </button>
        ) : (
          <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap px-3.5 py-1 rounded-full bg-[#fffdf5]/95 text-[#4a3b2a] text-[11px] font-bold shadow-[0_6px_14px_-4px_rgba(74,59,42,0.24)] border border-[#d6b267]/90 flex items-center gap-1.5 select-none">
            <CameraInkIcon size={15} />
            Ảnh tạm — sắp cập nhật
          </span>
        ))}
    </div>
  )
}
