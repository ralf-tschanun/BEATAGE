/**
 * Which live source new quizzes use.
 * "spotify" — host connects Spotify in BEATAGE (no Last.fm API key).
 * "lastfm" — host enters a Last.fm username. Set this again when the
 * Last.fm API key has Pro. Quizzes already created keep their own source.
 */
export type LivePlaybackProvider = "spotify" | "lastfm";

export const LIVE_PLAYBACK_PROVIDER: LivePlaybackProvider = "spotify";

export function livePlaybackUsesLastfm(): boolean {
  return LIVE_PLAYBACK_PROVIDER === "lastfm";
}

export function defaultLivePlayMode(): "auto_lastfm" | "auto_spotify" {
  return livePlaybackUsesLastfm() ? "auto_lastfm" : "auto_spotify";
}
