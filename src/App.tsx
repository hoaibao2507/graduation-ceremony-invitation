import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { isHostMode, parseGuestFromUrl } from './config/eventConfig'
import { AnGiangBackground } from './components/AnGiangBackground'
import { EnvelopeHero } from './components/EnvelopeHero'
import { InvitationView } from './components/InvitationView'
import { LinkBuilderModal } from './components/LinkBuilderModal'
import {
  EnvelopeIcon,
  LinkRibbonIcon,
  SoundOffIcon,
  SoundOnIcon,
} from './components/BaLuaIcons'

export function App() {
  const guest = useMemo(() => parseGuestFromUrl(window.location.search), [])
  const isHost = useMemo(() => isHostMode(window.location.search), [])
  const [isOpened, setIsOpened] = useState(false)
  const [muted, setMuted] = useState(false)
  const [hostModalOpen, setHostModalOpen] = useState(false)
  const [customPreviewUrl, setCustomPreviewUrl] = useState<string | null>(null)

  useEffect(() => {
    if (guest.isCustom) {
      document.title = `Kính mời ${guest.name} • Đám ra nghề của Anh Ba Lúa`
    }
  }, [guest])

  useEffect(() => {
    return () => {
      if (customPreviewUrl) {
        URL.revokeObjectURL(customPreviewUrl)
      }
    }
  }, [customPreviewUrl])

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setIsOpened(false)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        {/* Nano Banana Watercolor An Giang scenery + interactive school nameplates */}
        <AnGiangBackground isOpened={isOpened} />

        {/* Subtle Floating Controls using custom hand-drawn watercolor icons */}
        <div className="fixed top-4 right-4 z-40 flex items-center gap-2">
          {isOpened && (
            <button
              type="button"
              onClick={handleReplay}
              className="watercolor-pill w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#fffef8] transition-colors cursor-pointer"
              title="Gấp lại thiệp"
              aria-label="Gấp lại thiệp"
            >
              <EnvelopeIcon size={20} />
            </button>
          )}
          {isHost && (
            <button
              type="button"
              onClick={() => setHostModalOpen(true)}
              className="watercolor-pill w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#fffef8] transition-colors cursor-pointer"
              title="Tạo link mời theo tên"
              aria-label="Tạo link mời theo tên"
            >
              <LinkRibbonIcon size={19} />
            </button>
          )}
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="watercolor-pill w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#fffef8] transition-colors cursor-pointer"
            title={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
            aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
          >
            {muted ? <SoundOffIcon size={19} /> : <SoundOnIcon size={19} />}
          </button>
        </div>

        {/* Two-act interactive invitation flow */}
        <AnimatePresence mode="wait">
          {!isOpened ? (
            <EnvelopeHero
              key="envelope"
              guest={guest}
              muted={muted}
              onOpened={() => {
                setIsOpened(true)
                window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
              }}
            />
          ) : (
            <InvitationView
              key="invitation"
              guest={guest}
              isHost={isHost}
              customPreviewUrl={customPreviewUrl}
              onReplayEnvelope={handleReplay}
              onOpenHostModal={() => setHostModalOpen(true)}
            />
          )}
        </AnimatePresence>

        {/* Link Generator & Photo Preview Modal — Host mode only */}
        {isHost && (
          <LinkBuilderModal
            open={hostModalOpen}
            onClose={() => setHostModalOpen(false)}
            onSelectPhotoPreview={(url) => {
              if (customPreviewUrl) URL.revokeObjectURL(customPreviewUrl)
              setCustomPreviewUrl(url)
            }}
            hasPhotoPreview={Boolean(customPreviewUrl)}
          />
        )}
      </div>
    </MotionConfig>
  )
}

export default App
