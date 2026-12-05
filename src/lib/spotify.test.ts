import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { parseSpotifyUrl } from './spotify.ts'

const TRACK_ID = '0bYg9bo50gSsH3LtXe2SQn'
const PLAYLIST_ID = '37i9dQZF1DX6mMeq1VVekF'

describe('parseSpotifyUrl', () => {
  it('parses a track link with query string', () => {
    assert.deepEqual(
      parseSpotifyUrl(`https://open.spotify.com/track/${TRACK_ID}?si=abc123`),
      {
        kind: 'track',
        id: TRACK_ID,
        embedUrl: `https://open.spotify.com/embed/track/${TRACK_ID}`,
        height: 152,
      },
    )
  })

  it('parses a playlist link with a 352px player', () => {
    assert.deepEqual(
      parseSpotifyUrl(`https://open.spotify.com/playlist/${PLAYLIST_ID}`),
      {
        kind: 'playlist',
        id: PLAYLIST_ID,
        embedUrl: `https://open.spotify.com/embed/playlist/${PLAYLIST_ID}`,
        height: 352,
      },
    )
  })

  it('parses localized and embed links', () => {
    assert.equal(
      parseSpotifyUrl(`https://open.spotify.com/intl-es/album/${TRACK_ID}`)?.kind,
      'album',
    )
    assert.equal(
      parseSpotifyUrl(`https://open.spotify.com/embed/track/${TRACK_ID}`)?.kind,
      'track',
    )
  })

  it('parses spotify: URIs', () => {
    assert.equal(parseSpotifyUrl(`spotify:episode:${TRACK_ID}`)?.height, 152)
    assert.equal(parseSpotifyUrl(`spotify:artist:${TRACK_ID}`)?.height, 352)
  })

  it('trims surrounding whitespace', () => {
    assert.equal(
      parseSpotifyUrl(`  https://open.spotify.com/track/${TRACK_ID}  `)?.id,
      TRACK_ID,
    )
  })

  it('rejects short links and unknown hosts', () => {
    assert.equal(parseSpotifyUrl('https://spotify.link/abc123'), null)
    assert.equal(parseSpotifyUrl(`https://example.com/track/${TRACK_ID}`), null)
  })

  it('rejects unsupported protocols and malformed URLs', () => {
    assert.equal(parseSpotifyUrl(`ftp://open.spotify.com/track/${TRACK_ID}`), null)
    assert.equal(parseSpotifyUrl('not a url'), null)
    assert.equal(parseSpotifyUrl(''), null)
  })

  it('rejects unknown kinds and bad ids', () => {
    assert.equal(parseSpotifyUrl(`https://open.spotify.com/show/${TRACK_ID}`), null)
    assert.equal(parseSpotifyUrl('https://open.spotify.com/track/short'), null)
    assert.equal(parseSpotifyUrl(`https://open.spotify.com/track/${TRACK_ID}x`), null)
    assert.equal(parseSpotifyUrl('https://open.spotify.com/track'), null)
  })
})
