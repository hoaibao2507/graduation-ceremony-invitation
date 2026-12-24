export const EVENT_CONFIG = {
  nickname: 'Anh Ba Lúa',
  title: 'Đám ra nghề của Anh Ba Lúa',
  subtitle: 'Lễ mừng chính thức ra nghề • Từ đất lúa An Giang ra phố lớn',
  eventDateISO: '2027-01-09T11:00:00+07:00',
  eventEndISO: '2027-01-09T13:30:00+07:00',
  timeDisplay: '11h00 sáng',
  dateDisplay: '09 / 01 / 2027',
  weekdayDisplay: 'Thứ Bảy',
  venueName: 'Trường Đại học Công nghệ Kỹ Thuật TP.HCM',
  address: 'Số 1 Võ Văn Ngân, Phường Linh Chiểu, TP. Thủ Đức, TP.HCM',
  coordinates: {
    lat: 10.8504,
    lng: 106.7719,
  },
  highSchool: {
    name: 'Trường THPT Chu Văn An',
    location: 'Phú Tân, An Giang',
    note: 'Nơi ấp ủ ước mơ thuở áo trắng bên dòng sông quê.',
  },
  university: {
    name: 'Trường ĐH Công nghệ Kỹ Thuật TP.HCM',
    location: 'Số 1 Võ Văn Ngân, Thủ Đức, TP.HCM',
    note: 'Nơi rèn giũa hành trang và chính thức "ra nghề"!',
  },
  // Drop your real photo into public/anh-ba-lua.jpg (or change this path)
  portraitSrc: '/anh-ba-lua.jpg',
  tempPortraitSrc: '/anh-ba-lua-temp.png',
  backgroundWatercolorSrc: '/bg-an-giang-watercolor.png',
  dressCode: 'Thoải mái, tươi tắn — điểm xuyết xanh lá, trắng hoặc vàng lúa cho đồng điệu nha!',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=10.8504,106.7719+(Tr%C6%B0%E1%BB%9Dng%20%C4%90%E1%BA%A1i%20h%E1%BB%8Dc%20C%C3%B4ng%20ngh%E1%BB%87%20K%E1%BB%B9%20Thu%E1%BA%ADt%20TP.HCM)&t=&z=16&ie=UTF8&iwloc=B&output=embed&hl=vi',
  mapDirectUrl:
    'https://www.google.com/maps/search/?api=1&query=Tr%C6%B0%E1%BB%9Dng+%C4%90%E1%BA%A1i+h%E1%BB%8Dc+C%C3%B4ng+ngh%E1%BB%87+K%E1%BB%B9+Thu%E1%BA%ADt+TP.HCM,+1+V%C3%B5+V%C4%83n+Ng%C3%A2n,+Th%E1%BB%A7+%C4%90%E1%BB%A9c,+TP.HCM',
  defaultGuestName: 'người thương',
  defaultPronoun: 'Ba Lúa',
} as const

export interface GuestInfo {
  name: string
  pronoun: string
  customNote: string
  isCustom: boolean
}

const NAME_KEYS = ['to', 'name', 'ten', 'guest', 'khach', 'moi']

export function parseGuestFromUrl(search: string = window.location.search): GuestInfo {
  const params = new URLSearchParams(search)
  let rawName = ''
  for (const key of NAME_KEYS) {
    const val = params.get(key)
    if (val && val.trim().length > 0) {
      rawName = val.trim()
      break
    }
  }

  const rawPronoun = (params.get('xung') || params.get('from') || '').trim()
  const rawNote = (params.get('msg') || params.get('note') || params.get('loi') || '').trim()

  return {
    name: rawName || EVENT_CONFIG.defaultGuestName,
    pronoun: rawPronoun || EVENT_CONFIG.defaultPronoun,
    customNote: rawNote,
    isCustom: rawName.length > 0,
  }
}

export function buildInviteUrl(opts: {
  name: string
  pronoun?: string
  note?: string
}): string {
  const url = new URL(window.location.href)
  url.search = ''
  url.hash = ''

  const cleanName = opts.name.trim()
  if (cleanName) url.searchParams.set('to', cleanName)

  const cleanPronoun = opts.pronoun?.trim()
  if (cleanPronoun && cleanPronoun !== EVENT_CONFIG.defaultPronoun) {
    url.searchParams.set('xung', cleanPronoun)
  }

  const cleanNote = opts.note?.trim()
  if (cleanNote) url.searchParams.set('msg', cleanNote)

  return url.toString()
}

export function getGoogleCalendarUrl(): string {
  const start = '20270109T040000Z' // 11:00 UTC+7
  const end = '20270109T063000Z' // 13:30 UTC+7
  const title = encodeURIComponent(EVENT_CONFIG.title)
  const details = encodeURIComponent(
    `Thân mời đến chung vui "${EVENT_CONFIG.title}"!\nThời gian: 11h00 sáng, Thứ Bảy 09/01/2027.\nĐịa điểm: ${EVENT_CONFIG.venueName}, ${EVENT_CONFIG.address}.`,
  )
  const location = encodeURIComponent(`${EVENT_CONFIG.venueName}, ${EVENT_CONFIG.address}`)
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&details=${details}&location=${location}`
}

export function downloadIcsFile(): void {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Anh Ba Lua//Dam Ra Nghe//VI',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:dam-ra-nghe-anh-ba-lua-20270109@anhbalua',
    'DTSTAMP:20261224T090000Z',
    'DTSTART:20270109T040000Z',
    'DTEND:20270109T063000Z',
    `SUMMARY:${EVENT_CONFIG.title}`,
    `DESCRIPTION:Thân mời đến chung vui Đám ra nghề của Anh Ba Lúa!`,
    `LOCATION:${EVENT_CONFIG.venueName}\\, ${EVENT_CONFIG.address}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'dam-ra-nghe-anh-ba-lua.ics'
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}
