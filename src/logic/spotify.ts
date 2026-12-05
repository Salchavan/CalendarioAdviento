export type SpotifyKind = 'track' | 'album' | 'playlist' | 'episode' | 'artist'

export type SpotifyRef = {
  kind: SpotifyKind
  id: string
  embedUrl: string
  height: 152 | 352
}

const KINDS: readonly string[] = ['track', 'album', 'playlist', 'episode', 'artist']
const SPOTIFY_ID = /^[A-Za-z0-9]{22}$/
const SPOTIFY_HOSTS = new Set(['open.spotify.com', 'play.spotify.com'])
const URI_PATTERN = /^spotify:(track|album|playlist|episode|artist):([A-Za-z0-9]{22})$/

function build(kind: string, id: string): SpotifyRef | null {
  if (!KINDS.includes(kind) || !SPOTIFY_ID.test(id)) return null

  const typedKind = kind as SpotifyKind

  return {
    kind: typedKind,
    id,
    embedUrl: `https://open.spotify.com/embed/${typedKind}/${id}`,
    // Compact player for a single item, full player for collections.
    height: typedKind === 'track' || typedKind === 'episode' ? 152 : 352,
  }
}

/**
 * Accepts open.spotify.com share links (with or without /intl-xx or /embed)
 * and spotify:kind:id URIs. Short spotify.link URLs need a network call, so
 * they return null and must be replaced by the full link.
 */
export function parseSpotifyUrl(input: string): SpotifyRef | null {
  const value = input.trim()

  const uri = URI_PATTERN.exec(value)
  if (uri) return build(uri[1], uri[2])

  let url: URL
  try {
    url = new URL(value)
  } catch {
    return null
  }

  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null
  if (!SPOTIFY_HOSTS.has(url.hostname)) return null

  const segments = url.pathname.split('/').filter(Boolean)
  if (segments[0]?.startsWith('intl-')) segments.shift()
  if (segments[0] === 'embed') segments.shift()

  const [kind, id] = segments
  if (kind === undefined || id === undefined) return null

  return build(kind, id)
}
