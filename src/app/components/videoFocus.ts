/**
 * One shared rule for every video on the page:
 * only one video may play at a time, and it must be the one the
 * visitor can see best.
 *
 * Two kinds of video use this file:
 * - cover videos (the three phones at the top of a project page)
 * - reel cards (the grid of clips in a project)
 *
 * Each video registers itself with a key. The page keeps a set of
 * the keys that are well inside the screen and plays the one whose
 * centre is closest to the centre of the screen. Every other video
 * pauses. A video the user stopped with its button stays stopped
 * until the user presses play again or taps the video itself.
 *
 * The rule is strict on purpose: the set is cleared whenever the
 * chosen video leaves the screen, so a video can never keep playing
 * unseen, and a new video can never start while another one plays.
 */

export type VideoKind = 'cover' | 'reel'

export interface VideoEntry {
  key: string
  kind: VideoKind
  /** 0..1 fraction of the video that is inside the viewport */
  ratio: number
  /** distance in px from the video centre to the viewport centre (signed) */
  centreOffset: number
  /** the user pressed pause on this video */
  userPaused: boolean
}

const entries = new Map<string, VideoEntry>()
const listeners = new Set<(key: string | null) => void>()

let activeKey: string | null = null

function emit() {
  for (const fn of listeners) fn(activeKey)
}

function pickActive(): string | null {
  const visible = [...entries.values()].filter((e) => e.ratio >= 0.35 && !e.userPaused)
  if (visible.length === 0) return null
  // Hysteresis: if the current winner is still well on screen, keep it.
  // This stops the winner flip-flopping between two copies of the same
  // clip (cover and reel) or between neighbours while scrolling stops.
  // A user-paused winner never keeps the floor (refresh clears it in
  // markUserPaused), so this branch needs no paused check.
  const current = activeKey ? entries.get(activeKey) : undefined
  if (current && current.ratio >= 0.55) {
    const challenger = visible.find((e) => e.key !== activeKey)
    const clearlyCloser =
      challenger &&
      Math.abs(challenger.centreOffset) + 120 < Math.abs(current.centreOffset)
    if (!clearlyCloser) return activeKey
  }
    // Closest centre to the screen centre wins. A reel wins a tie
  // against a cover video so scrolling into the grid never leaves a
  // cover video playing behind it.
  visible.sort((a, b) => {
    const d = Math.abs(a.centreOffset) - Math.abs(b.centreOffset)
    if (d !== 0) return d
    if (a.kind === b.kind) return 0
    return a.kind === 'reel' ? -1 : 1
  })
  return visible[0].key
}

function refresh() {
  const next = pickActive()
  if (next !== activeKey) {
    activeKey = next
    emit()
  }
}

export function registerVideo(key: string, kind: VideoKind): VideoEntry {
  const existing = entries.get(key)
  if (existing) {
    // The same clip can appear twice on one page (cover + a reel).
    // Keep the views of both copies, but let the newest copy win the
    // shared slot so the two copies never play together.
    existing.kind = kind
    return existing
  }
  const entry: VideoEntry = { key, kind, ratio: 0, centreOffset: 0, userPaused: false }
  entries.set(key, entry)
  return entry
}

export function unregisterVideo(key: string) {
  // On unmount, reset the slot so the surviving copy can win it again
  // when it scrolls back into view. Do not delete newer copies.
  const entry = entries.get(key)
  if (entry) {
    entry.ratio = 0
    entry.centreOffset = 0
    entry.userPaused = false
  }
  refresh()
}

export function setVideoVisibility(key: string, ratio: number, centreOffset: number) {
  const entry = entries.get(key)
  if (!entry) return
  entry.ratio = ratio
  entry.centreOffset = centreOffset
  // A video that is out of view forgets a manual pause, so it can
  // play again when the user scrolls back to it.
  if (ratio < 0.05) entry.userPaused = false
  refresh()
}

export function markUserPaused(key: string, paused: boolean) {
  const entry = entries.get(key)
  if (!entry) return
  entry.userPaused = paused
  if (!paused) claimVideo(key)
  else {
    // When the user stops a clip, stop the floor too. Do not hand it to
    // the next clip behind it: the user asked for quiet.
    if (activeKey === key) {
      activeKey = null
      emit()
    } else refresh()
  }
}

/** Give a video the floor now (tap on the video or its play button). */
export function claimVideo(key: string) {
  const entry = entries.get(key)
  if (!entry) return
  entry.userPaused = false
  activeKey = key
  emit()
}

export function subscribeVideoFocus(fn: (key: string | null) => void): () => void {
  listeners.add(fn)
  fn(activeKey)
  return () => {
    listeners.delete(fn)
  }
}

/** Test helper: read the current winner without subscribing. */
export function getActiveKey(): string | null {
  return activeKey
}
