import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { ImageResponse } from '@vercel/og'
import sharp from 'sharp'

const __dirname = dirname(fileURLToPath(import.meta.url))
const assetsDir = join(__dirname, 'assets')

// Load fonts & pre-sized base images ONCE at module cold start (0 external fetches per request!)
const FONT_REGULAR = readFileSync(join(assetsDir, 'bvp-600.woff'))
const FONT_EXTRABOLD = readFileSync(join(assetsDir, 'bvp-800.woff'))
const FONT_SCRIPT = readFileSync(join(assetsDir, 'ds-700.woff'))

const BG_DATA_URL = `data:image/jpeg;base64,${readFileSync(join(assetsDir, 'og-bg.jpg')).toString('base64')}`
const TEMP_AVATAR_DATA_URL = `data:image/jpeg;base64,${readFileSync(join(assetsDir, 'og-avatar-temp.jpg')).toString('base64')}`

// Optional override: if the user drops a real photo into public/anh-ba-lua.jpg
let cachedRealAvatarDataUrl = null
let realAvatarChecked = false

async function getAvatarDataUrl(origin) {
  if (realAvatarChecked) return cachedRealAvatarDataUrl || TEMP_AVATAR_DATA_URL
  realAvatarChecked = true

  // Check bundled local public path first
  const localRealPath = join(process.cwd(), 'public', 'anh-ba-lua.jpg')
  if (existsSync(localRealPath)) {
    try {
      const resized = await sharp(readFileSync(localRealPath))
        .resize(320, 320, { fit: 'cover', position: 'top' })
        .jpeg({ quality: 82 })
        .toBuffer()
      cachedRealAvatarDataUrl = `data:image/jpeg;base64,${resized.toString('base64')}`
      return cachedRealAvatarDataUrl
    } catch {
      // fall through
    }
  }

  // Fallback check via origin once per cold start (covers static public files served separately)
  try {
    const res = await fetch(`${origin}/anh-ba-lua.jpg`)
    if (res.ok) {
      const buf = Buffer.from(await res.arrayBuffer())
      const resized = await sharp(buf)
        .resize(320, 320, { fit: 'cover', position: 'top' })
        .jpeg({ quality: 82 })
        .toBuffer()
      cachedRealAvatarDataUrl = `data:image/jpeg;base64,${resized.toString('base64')}`
      return cachedRealAvatarDataUrl
    }
  } catch {
    // ignore
  }

  return TEMP_AVATAR_DATA_URL
}

const NAME_KEYS = ['to', 'name', 'ten', 'guest', 'khach', 'moi']

function getGuestName(searchParams) {
  for (const key of NAME_KEYS) {
    const val = searchParams.get(key)
    if (val && val.trim()) {
      return val.trim().slice(0, 48)
    }
  }
  return 'người thương'
}

export default async function handler(req, res) {
  const proto = req.headers?.['x-forwarded-proto'] || 'https'
  const host = req.headers?.['x-forwarded-host'] || req.headers?.host || 'localhost'
  const origin = `${proto}://${host}`
  const url = new URL(req.url || '/api/og', origin)
  const guestName = getGuestName(url.searchParams)

  const portraitUrl = await getAvatarDataUrl(origin)
  const nameFontSize = guestName.length > 26 ? 56 : guestName.length > 18 ? 66 : 76

  const imageResponse = new ImageResponse(
    {
      type: 'div',
      props: {
        style: {
          width: '1200px',
          height: '630px',
          display: 'flex',
          position: 'relative',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f3f0e0',
          fontFamily: 'Be Vietnam Pro',
          overflow: 'hidden',
        },
        children: [
          {
            type: 'img',
            props: {
              src: BG_DATA_URL,
              width: 1200,
              height: 630,
              style: {
                position: 'absolute',
                top: 0,
                left: 0,
                width: '1200px',
                height: '630px',
                objectFit: 'cover',
              },
            },
          },
          {
            type: 'div',
            props: {
              style: {
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background:
                  'linear-gradient(95deg, rgba(255,251,240,0.88) 0%, rgba(254,250,240,0.82) 54%, rgba(254,250,240,0.18) 82%, rgba(254,250,240,0.06) 100%)',
              },
            },
          },
          {
            type: 'div',
            props: {
              style: {
                position: 'absolute',
                top: '22px',
                left: '22px',
                right: '22px',
                bottom: '22px',
                borderRadius: '28px',
                border: '3px solid rgba(255, 252, 240, 0.88)',
                boxShadow: 'inset 0 0 0 2px rgba(212, 180, 106, 0.72)',
              },
            },
          },
          {
            type: 'div',
            props: {
              style: {
                position: 'relative',
                width: '1200px',
                height: '630px',
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '54px 72px',
              },
              children: [
                {
                  type: 'div',
                  props: {
                    style: {
                      display: 'flex',
                      flexDirection: 'column',
                      width: '680px',
                      justifyContent: 'center',
                    },
                    children: [
                      {
                        type: 'div',
                        props: {
                          style: {
                            display: 'flex',
                            alignItems: 'center',
                            alignSelf: 'flex-start',
                            padding: '8px 22px',
                            borderRadius: '999px',
                            backgroundColor: '#3f8a4b',
                            border: '2px solid #f4e6b8',
                            color: '#fffef5',
                            fontSize: '18px',
                            fontWeight: 800,
                            letterSpacing: '2px',
                          },
                          children: 'THIỆP MỜI ĐẶC BIỆT • 09.01.2027',
                        },
                      },
                      {
                        type: 'div',
                        props: {
                          style: {
                            marginTop: '24px',
                            fontSize: '21px',
                            fontWeight: 800,
                            color: '#4e693a',
                            letterSpacing: '3px',
                            textTransform: 'uppercase',
                          },
                          children: 'TRÂN TRỌNG KÍNH MỜI',
                        },
                      },
                      {
                        type: 'div',
                        props: {
                          style: {
                            marginTop: '6px',
                            fontFamily: 'Dancing Script',
                            fontSize: `${nameFontSize}px`,
                            fontWeight: 700,
                            color: '#286033',
                            lineHeight: 1.12,
                          },
                          children: guestName,
                        },
                      },
                      {
                        type: 'div',
                        props: {
                          style: {
                            width: '130px',
                            height: '4px',
                            borderRadius: '2px',
                            backgroundColor: '#d9a436',
                            marginTop: '16px',
                            marginBottom: '16px',
                          },
                        },
                      },
                      {
                        type: 'div',
                        props: {
                          style: {
                            fontSize: '46px',
                            fontWeight: 800,
                            color: '#1f3e23',
                            lineHeight: 1.14,
                          },
                          children: 'Đám ra nghề của Anh Ba Lúa',
                        },
                      },
                      {
                        type: 'div',
                        props: {
                          style: {
                            marginTop: '22px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px',
                            fontSize: '21px',
                            fontWeight: 600,
                            color: '#3f382a',
                          },
                          children: [
                            {
                              type: 'div',
                              props: {
                                children: '11h00 sáng • Thứ Bảy, ngày 09/01/2027',
                              },
                            },
                            {
                              type: 'div',
                              props: {
                                style: { color: '#21546b', fontSize: '19px', fontWeight: 800 },
                                children: 'ĐH Công nghệ Kỹ Thuật TP.HCM • 1 Võ Văn Ngân, Thủ Đức',
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  type: 'div',
                  props: {
                    style: {
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '300px',
                    },
                    children: [
                      {
                        type: 'div',
                        props: {
                          style: {
                            width: '276px',
                            height: '276px',
                            borderRadius: '999px',
                            border: '8px solid #fffdf6',
                            boxShadow: '0 18px 40px rgba(48, 62, 34, 0.36)',
                            overflow: 'hidden',
                            display: 'flex',
                            backgroundColor: '#e8f4d4',
                          },
                          children: [
                            {
                              type: 'img',
                              props: {
                                src: portraitUrl,
                                width: 276,
                                height: 276,
                                style: {
                                  width: '276px',
                                  height: '276px',
                                  objectFit: 'cover',
                                },
                              },
                            },
                          ],
                        },
                      },
                      {
                        type: 'div',
                        props: {
                          style: {
                            marginTop: '-24px',
                            padding: '9px 22px',
                            borderRadius: '999px',
                            backgroundColor: '#fef6d8',
                            border: '3px solid #d4a644',
                            boxShadow: '0 8px 18px rgba(74, 59, 42, 0.25)',
                            color: '#4c3510',
                            fontSize: '19px',
                            fontWeight: 800,
                          },
                          children: 'Ra nghề rồi!',
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Be Vietnam Pro', data: FONT_REGULAR, weight: 600, style: 'normal' },
        { name: 'Be Vietnam Pro', data: FONT_EXTRABOLD, weight: 800, style: 'normal' },
        { name: 'Dancing Script', data: FONT_SCRIPT, weight: 700, style: 'normal' },
      ],
    },
  )

  // Compress ~1.36 MB PNG -> ~95 KB crisp JPEG for instant Zalo / Messenger loading!
  const pngBuffer = Buffer.from(await imageResponse.arrayBuffer())
  const jpegBuffer = await sharp(pngBuffer)
    .jpeg({ quality: 84, mozjpeg: true })
    .toBuffer()

  res.setHeader('Content-Type', 'image/jpeg')
  res.setHeader(
    'Cache-Control',
    'public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000',
  )
  res.statusCode = 200
  res.end(jpegBuffer)
}
