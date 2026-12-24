import React, { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { buildInviteUrl } from '../config/eventConfig'
import {
  CameraInkIcon,
  CheckInkIcon,
  CloseInkIcon,
  CopyNoteIcon,
  ExternalInkIcon,
  GroupIcon,
  LinkRibbonIcon,
  SparkleStarIcon,
} from './BaLuaIcons'

interface LinkBuilderModalProps {
  open: boolean
  onClose: () => void
  onSelectPhotoPreview: (url: string | null) => void
  hasPhotoPreview: boolean
}

export const LinkBuilderModal: React.FC<LinkBuilderModalProps> = ({
  open,
  onClose,
  onSelectPhotoPreview,
  hasPhotoPreview,
}) => {
  const [guestName, setGuestName] = useState('')
  const [customNote, setCustomNote] = useState('')
  const [batchText, setBatchText] = useState('')
  const [tab, setTab] = useState<'single' | 'batch'>('single')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  const singleUrl = useMemo(
    () => buildInviteUrl({ name: guestName || 'Anh Tư Xóm Trên', note: customNote }),
    [guestName, customNote],
  )

  const batchItems = useMemo(
    () =>
      batchText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean)
        .map((name) => ({
          name,
          url: buildInviteUrl({ name, note: customNote }),
        })),
    [batchText, customNote],
  )

  const copyText = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 1800)
  }

  const handlePhotoFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    onSelectPhotoPreview(url)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#2f3b28]/45 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#fefaf0] border-2 border-[#d4bb82] shadow-2xl p-6 space-y-5"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#3f7a44] flex items-center gap-1.5">
                  <SparkleStarIcon size={15} />
                  Tiện ích cho Anh Ba Lúa
                </p>
                <h3 className="font-display text-2xl font-extrabold text-[#234527] leading-tight mt-0.5">
                  Tạo link mời theo tên khách
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-[#f0ead6] hover:bg-[#e4dbc0] flex items-center justify-center cursor-pointer transition-colors"
                aria-label="Đóng"
              >
                <CloseInkIcon size={16} />
              </button>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#efe9d4] border border-[#dcd1ae]">
              <button
                type="button"
                onClick={() => setTab('single')}
                className={`py-2 px-3 rounded-xl text-sm font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  tab === 'single'
                    ? 'bg-[#fffdf7] text-[#234527] shadow-sm'
                    : 'text-[#625740] hover:text-[#234527]'
                }`}
              >
                <LinkRibbonIcon size={17} />
                Tạo từng người
              </button>
              <button
                type="button"
                onClick={() => setTab('batch')}
                className={`py-2 px-3 rounded-xl text-sm font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  tab === 'batch'
                    ? 'bg-[#fffdf7] text-[#234527] shadow-sm'
                    : 'text-[#625740] hover:text-[#234527]'
                }`}
              >
                <GroupIcon size={17} />
                Tạo hàng loạt
              </button>
            </div>

            {/* Optional Personal PS Note */}
            <div>
              <label
                htmlFor="ba-lua-note"
                className="block text-xs font-bold text-[#3f5034] mb-1"
              >
                Lời nhắn riêng nhỏ (không bắt buộc —{' '}
                <code className="px-1.5 py-0.5 rounded bg-[#edf2dd] text-[#2f6636] font-mono text-[11px]">
                  ?msg=
                </code>
                )
              </label>
              <input
                id="ba-lua-note"
                name="customNote"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="VD: Nhớ dẫn theo máy ảnh xịn nha!"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm border border-[#d0c19a] bg-[#fffdf8] text-[#2f3b28] focus:outline-none focus:ring-2 focus:ring-[#68ad57]"
              />
            </div>

            {tab === 'single' ? (
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="ba-lua-guest-name"
                    className="block text-xs font-bold text-[#3f5034] mb-1"
                  >
                    Tên người được mời{' '}
                    <code className="px-1.5 py-0.5 rounded bg-[#edf2dd] text-[#2f6636] font-mono text-[11px]">
                      ?to=
                    </code>
                  </label>
                  <input
                    id="ba-lua-guest-name"
                    name="guestName"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="VD: Chị Hai, Bạn Minh, Thầy Hùng, Cô Út..."
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm border border-[#d0c19a] bg-[#fffdf8] text-[#2f3b28] focus:outline-none focus:ring-2 focus:ring-[#68ad57]"
                  />
                </div>

                <div className="rounded-2xl bg-[#f3f6e6] border border-[#c9d4a6] p-3.5 space-y-2.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#3f7a44]">
                    Link mời đã tạo
                  </p>
                  <p className="text-xs font-mono break-all text-[#2e3d28] bg-[#fffdf8] rounded-xl p-2.5 border border-[#d8dfc0]">
                    {singleUrl}
                  </p>

                  {/* Live Zalo / Messenger Share Card Preview */}
                  <div className="rounded-2xl overflow-hidden border border-[#d4bb82] bg-[#fffdf7] shadow-sm">
                    <p className="px-3 py-1 bg-[#edf2dd] text-[10px] font-bold uppercase tracking-wider text-[#3a683f]">
                      Xem trước khi dán lên Zalo / Messenger
                    </p>
                    <div className="relative aspect-[1200/630] w-full overflow-hidden flex items-center justify-between px-4 py-3 gap-2">
                      <img
                        src="/bg-an-giang-watercolor.jpg"
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(95deg, rgba(255,251,240,0.88) 0%, rgba(254,250,240,0.80) 54%, rgba(254,250,240,0.16) 85%, rgba(254,250,240,0.06) 100%)',
                        }}
                      />
                      <div className="absolute inset-1.5 rounded-xl border border-[#d4b46a]/80 pointer-events-none" />
                      <div className="relative z-10 min-w-0 flex-1 text-left">
                        <span className="inline-block px-2 py-0.5 rounded-full bg-[#3f8a4b] text-[#fffef5] text-[8px] sm:text-[9px] font-extrabold tracking-wider border border-[#f4e6b8]">
                          THIỆP MỜI • 09.01.2027
                        </span>
                        <p className="text-[8px] sm:text-[9px] font-bold uppercase tracking-widest text-[#4e693a] mt-1">
                          Trân trọng kính mời
                        </p>
                        <p className="font-script text-xl sm:text-2xl font-bold text-[#286033] leading-tight truncate">
                          {guestName.trim() || 'Anh Tư Xóm Trên'}
                        </p>
                        <div className="w-10 h-[2px] bg-[#d9a436] my-1 rounded" />
                        <p className="font-display text-xs sm:text-sm font-extrabold text-[#1f3e23] leading-tight">
                          Đám ra nghề của Anh Ba Lúa
                        </p>
                        <p className="text-[8px] sm:text-[9px] font-semibold text-[#3f382a] mt-0.5">
                          11h00 sáng • 09/01/2027 • Thủ Đức
                        </p>
                      </div>
                      <div className="relative z-10 flex flex-col items-center shrink-0">
                        <div className="w-18 h-18 sm:w-22 sm:h-22 rounded-full border-[3px] border-white shadow-md overflow-hidden bg-[#e8f4d4]">
                          <img
                            src="/anh-ba-lua-temp.jpg"
                            alt=""
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <span className="-mt-2 px-2 py-0.5 rounded-full bg-[#fef6d8] border border-[#d4a644] text-[#4c3510] text-[7.5px] font-extrabold shadow-sm">
                          Ra nghề rồi!
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => copyText(singleUrl, 'single')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#3f8a4b] hover:bg-[#34763f] text-[#fffef5] text-xs font-bold cursor-pointer transition-colors"
                    >
                      {copiedId === 'single' ? (
                        <>
                          <CheckInkIcon size={16} /> Đã copy link!
                        </>
                      ) : (
                        <>
                          <CopyNoteIcon size={16} /> Copy link mời
                        </>
                      )}
                    </button>
                    <a
                      href={singleUrl}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#fffdf8] hover:bg-[#edf2de] text-[#2f4b2d] text-xs font-bold border border-[#c9b98c]"
                    >
                      <ExternalInkIcon size={14} /> Mở xem thử
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="ba-lua-batch"
                    className="block text-xs font-bold text-[#3f5034] mb-1"
                  >
                    Nhập mỗi tên trên 1 dòng:
                  </label>
                  <textarea
                    id="ba-lua-batch"
                    name="batchNames"
                    rows={4}
                    value={batchText}
                    onChange={(e) => setBatchText(e.target.value)}
                    placeholder={'Bạn Minh\nChị Lan\nAnh Hoàng\nThầy Tuấn'}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm border border-[#d0c19a] bg-[#fffdf8] text-[#2f3b28] focus:outline-none focus:ring-2 focus:ring-[#68ad57]"
                  />
                </div>

                {batchItems.length > 0 && (
                  <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#3f7a44]">
                        {batchItems.length} link sẵn sàng
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          copyText(
                            batchItems.map((i) => `${i.name}: ${i.url}`).join('\n'),
                            'batch-all',
                          )
                        }
                        className="text-xs font-bold text-[#3f7a44] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        {copiedId === 'batch-all' ? (
                          <>
                            <CheckInkIcon size={15} /> Đã copy tất cả
                          </>
                        ) : (
                          <>
                            <CopyNoteIcon size={15} /> Copy tất cả
                          </>
                        )}
                      </button>
                    </div>
                    {batchItems.map((item, idx) => (
                      <div
                        key={`${item.name}-${idx}`}
                        className="flex items-center justify-between gap-2 rounded-xl bg-[#f3f6e6] border border-[#c9d4a6] px-3 py-2"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#234527] truncate">{item.name}</p>
                          <p className="text-[11px] text-[#55503f] truncate font-mono">
                            {item.url}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyText(item.url, `b-${idx}`)}
                          className="shrink-0 px-2.5 py-1 rounded-full bg-[#fffdf8] border border-[#c9b98c] text-[11px] font-bold text-[#2f4b2d] hover:bg-[#edf2de] cursor-pointer flex items-center gap-1"
                        >
                          {copiedId === `b-${idx}` ? (
                            <CheckInkIcon size={14} />
                          ) : (
                            <CopyNoteIcon size={14} />
                          )}
                          Copy
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Quick Local Photo Preview helper */}
            <div className="pt-3 border-t border-[#ddd1af] flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-[#574f3e]">
                <p className="font-bold text-[#234527]">Xem thử ảnh chân dung thật</p>
                <p>
                  Để gắn vĩnh viễn: chép ảnh vào{' '}
                  <code className="px-1.5 py-0.5 rounded bg-[#edf2dd] text-[#2f6636] font-mono text-[11px]">
                    public/anh-ba-lua.jpg
                  </code>
                </p>
              </div>
              <div className="flex items-center gap-2">
                {hasPhotoPreview && (
                  <button
                    type="button"
                    onClick={() => onSelectPhotoPreview(null)}
                    className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#efe9d4] text-[#3c4a2e] hover:bg-[#e5dcbe] cursor-pointer"
                  >
                    Dùng tranh tạm
                  </button>
                )}
                <label className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#fbf0cc] hover:bg-[#f6e4ab] text-[#5c4318] text-xs font-bold border border-[#dcc073] cursor-pointer transition-colors">
                  <CameraInkIcon size={15} />
                  Chọn ảnh thử
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoFile}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
