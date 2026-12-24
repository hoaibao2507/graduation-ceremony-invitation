import { ImageResponse } from '@vercel/og'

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

async function loadFont(cssUrl, fallbackUrl) {
  const ua = 'Mozilla/5.0 (Windows NT 6.1; WOW64; rv:27.0) Gecko/20100101 Firefox/27.0'
  try {
    const cssRes = await fetch(cssUrl, { headers: { 'User-Agent': ua } })
    const css = await cssRes.text()
    const match = css.match(/src:\s*url\(([^)]+\.woff)\)/)
    const fontUrl = match?.[1] || fallbackUrl
    const fontRes = await fetch(fontUrl)
    if (!fontRes.ok) throw new Error('Font fetch failed')
    return await fontRes.arrayBuffer()
  } catch {
    const fallbackRes = await fetch(fallbackUrl)
    return await fallbackRes.arrayBuffer()
  }
}

async function fetchAsDataUrl(url) {
  try {
    const res = await fetch(url)
    if (!res.ok) return null
    const contentType = res.headers.get('content-type') || 'image/jpeg'
    const buf = await res.arrayBuffer()
    const bytes = new Uint8Array(buf)
    let binary = ''
    for (let i = 0; i < bytes.byteLength; i += 0x8000) {
      binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
    }
    return `data:${contentType};base64,${btoa(binary)}`
  } catch {
    return null
  }
}

// Node.js Serverless Function handler (bypasses Vercel Hobby's 1 MB Edge Function limit!)
export default async function handler(req, res) {
  const proto = req.headers?.['x-forwarded-proto'] || 'https'
  const host = req.headers?.['x-forwarded-host'] || req.headers?.host || 'localhost'
  const origin = `${proto}://${host}`
  const url = new URL(req.url || '/api/og', origin)
  const guestName = getGuestName(url.searchParams)

  // Load Vietnamese-capable fonts (.woff supported natively by Satori / @vercel/og)
  const [fontRegular, fontExtraBold, fontScript, bgDataUrl, realPortraitUrl, tempPortraitUrl] =
    await Promise.all([
      loadFont(
        'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@600&display=swap',
        'https://fonts.gstatic.com/s/bevietnampro/v12/QdVMSTAyLFyeg_IDWvOJmVES_HToIV8x.woff',
      ),
      loadFont(
        'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@800&display=swap',
        'https://fonts.gstatic.com/s/bevietnampro/v12/QdVMSTAyLFyeg_IDWvOJmVES_HSQI18x.woff',
      ),
      loadFont(
        'https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap',
        'https://fonts.gstatic.com/s/dancingscript/v29/If2cXTr6YS-zF4S-kcSWSVi_sxjsohD9F50Ruu7B1i0HTg.woff',
      ),
      fetchAsDataUrl(`${origin}/bg-an-giang-watercolor.jpg`),
      fetchAsDataUrl(`${origin}/anh-ba-lua.jpg`),
      fetchAsDataUrl(`${origin}/anh-ba-lua-temp.jpg`),
    ])

  const portraitUrl = realPortraitUrl || tempPortraitUrl

  const nameFontSize = guestName.length > 26 ? 48 : guestName.length > 18 ? 58 : 68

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
          // Full-bleed Phú Tân watercolor background
          bgDataUrl
            ? {
                type: 'img',
                props: {
                  src: bgDataUrl,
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
              }
            : null,
          // Soft warm sunlit veil (keeps the Phu Tan watercolor scenery vivid around the card!)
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
          // Outer golden hairline picture frame inset cleanly inside the painting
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
          // Foreground layout: crisp text left + floating portrait right over live Phu Tan scenery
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
                // Left column: personalized guest greeting + title + event info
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
                      // Pill badge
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
                      // Salutation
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
                      // Dynamic Guest Name in handwritten script
                      {
                        type: 'div',
                        props: {
                          style: {
                            marginTop: '6px',
                            fontFamily: 'Dancing Script',
                            fontSize: `${nameFontSize + 8}px`,
                            fontWeight: 700,
                            color: '#286033',
                            lineHeight: 1.12,
                          },
                          children: guestName,
                        },
                      },
                      // Divider line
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
                      // Event headline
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
                      // Event time & venue pills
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
                // Right column: circular watercolor portrait floating over painted river & campus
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
                          children: portraitUrl
                            ? [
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
                              ]
                            : [],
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
        { name: 'Be Vietnam Pro', data: fontRegular, weight: 600, style: 'normal' },
        { name: 'Be Vietnam Pro', data: fontExtraBold, weight: 800, style: 'normal' },
        { name: 'Dancing Script', data: fontScript, weight: 700, style: 'normal' },
      ],
    },
  )

  const pngBuffer = Buffer.from(await imageResponse.arrayBuffer())
  res.setHeader('Content-Type', 'image/png')
  res.setHeader(
    'Cache-Control',
    'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
  )
  res.statusCode = 200
  res.end(pngBuffer)
}
