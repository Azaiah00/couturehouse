import { getStore } from '@netlify/blobs'

export const config = { path: '/screen/:file' }

const accessHeaders = {
  'Cache-Control': 'private, no-store',
  'Netlify-CDN-Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff'
}

// One unlisted key per video. No directory, other stores or client records.
export async function screen(request, read, now) {
  const deny = (status, extra) => new Response(null, { status, headers: { ...accessHeaders, ...extra } })
  const match = /^\/screen\/([0-9a-f]{40})\.mp4$/.exec(new URL(request.url).pathname)
  if (!match || now >= Date.parse('2027-02-01T05:00:00Z')) return deny(404)
  if (!['GET', 'HEAD'].includes(request.method)) return deny(405, { Allow: 'GET, HEAD' })
  const data = await read(match[1])
  if (!data?.byteLength || data.byteLength > 4000000) return deny(404)
  const size = data.byteLength
  const headers = {
    ...accessHeaders, 'Content-Type': 'video/mp4', 'Content-Disposition': 'inline',
    'Accept-Ranges': 'bytes', 'Content-Length': String(size)
  }
  if (request.method === 'HEAD') return new Response(null, { headers })
  const range = request.headers.get('range')
  if (!range) return new Response(data, { headers })
  const bounds = /^bytes=(\d*)-(\d*)$/.exec(range)
  const invalid = () => deny(416, { 'Content-Range': 'bytes */' + size })
  if (!bounds || (!bounds[1] && !bounds[2])) return invalid()
  const start = bounds[1] ? Number(bounds[1]) : Math.max(0, size - Number(bounds[2]))
  const end = bounds[1] && bounds[2] ? Math.min(size - 1, Number(bounds[2])) : size - 1
  if (start > end) return invalid()
  headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + size
  headers['Content-Length'] = String(end - start + 1)
  return new Response(data.slice(start, end + 1), { status: 206, headers })
}

export default function handler(request) {
  return screen(request, key => getStore('studio-screeners').get(key, { type: 'arrayBuffer' }), Date.now())
}
