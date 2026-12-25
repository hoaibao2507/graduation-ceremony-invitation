const NAME_KEYS = ['to', 'name', 'ten', 'guest', 'khach', 'moi']

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function getGuestName(searchParams) {
  for (const key of NAME_KEYS) {
    const val = searchParams.get(key)
    if (val && val.trim()) {
      return val.trim().slice(0, 48)
    }
  }
  return ''
}

export const config = {
  matcher: ['/'],
}

export default async function middleware(request) {
  try {
    const url = new URL(request.url)
    const accept = request.headers.get('accept') || ''

    // Only rewrite HTML document requests (let crawlers & browsers both receive tailored OG tags!)
    if (!accept.includes('text/html') && !accept.includes('*/*')) {
      return
    }

    // Forward auth/session headers so protected Vercel Preview URLs never loop into SSO login HTML
    const forwardHeaders = new Headers()
    forwardHeaders.set('x-middleware-skip', '1')
    for (const h of ['cookie', 'authorization', 'x-vercel-protection-bypass']) {
      const val = request.headers.get(h)
      if (val) forwardHeaders.set(h, val)
    }

    const response = await fetch(new URL('/index.html', url.origin), {
      headers: forwardHeaders,
      redirect: 'manual',
    })

    // Never hijack redirects (e.g., Vercel SSO Authentication) or non-200 responses
    if (response.status !== 200) {
      return
    }

    let html = await response.text()
    // Ensure we truly got our built Vite index.html before rewriting tags
    if (!html.includes('id="root"')) {
      return
    }

    const guestName = getGuestName(url.searchParams)
    const ogImageUrl = guestName
      ? `${url.origin}/api/og?to=${encodeURIComponent(guestName)}`
      : `${url.origin}/api/og`

    const title = guestName
      ? `Kính mời ${guestName} • Đám ra nghề của Anh Ba Lúa`
      : 'Đám ra nghề của Anh Ba Lúa | 11h00 • 09/01/2027'

    const description = guestName
      ? `Trân trọng kính mời ${guestName} đến chung vui lúc 11h00 sáng ngày 09/01/2027 tại ĐH Công nghệ Kỹ Thuật TP.HCM (1 Võ Văn Ngân, Thủ Đức). Chạm mở thiệp nha!`
      : 'Trân trọng kính mời người thương đến chung vui Đám ra nghề của Anh Ba Lúa — 11h00 sáng ngày 09/01/2027 tại ĐH Công nghệ Kỹ Thuật TP.HCM (1 Võ Văn Ngân, Thủ Đức).'

    const safeTitle = escapeHtml(title)
    const safeDesc = escapeHtml(description)
    const safeOgUrl = escapeHtml(ogImageUrl)
    const safePageUrl = escapeHtml(url.toString())

    const ogBlock = `
    <title>${safeTitle}</title>
    <meta name="description" content="${safeDesc}" />
    <meta property="og:title" content="${safeTitle}" />
    <meta property="og:description" content="${safeDesc}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${safePageUrl}" />
    <meta property="og:image" content="${safeOgUrl}" />
    <meta property="og:image:secure_url" content="${safeOgUrl}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${safeTitle}" />
    <meta name="twitter:description" content="${safeDesc}" />
    <meta name="twitter:image" content="${safeOgUrl}" />
  `

    html = html
      .replace(/<title>[\s\S]*?<\/title>/i, '')
      .replace(/<meta\s+(?:name|property)="(?:description|og:[^"]+|twitter:[^"]+)"[^>]*\/?>/gi, '')
      .replace('</head>', `${ogBlock}\n  </head>`)

    return new Response(html, {
      status: 200,
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400',
      },
    })
  } catch {
    // Graceful passthrough so the app always loads even if middleware fetch fails
    return
  }
}
