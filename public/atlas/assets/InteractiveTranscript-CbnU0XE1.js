var e=`import { useEffect, useRef, useState } from "react";\r
\r
export interface TranscriptCue {\r
  /** Start time in seconds. */\r
  readonly start: number;\r
  readonly text: string;\r
}\r
\r
export interface InteractiveTranscriptLabels {\r
  readonly play: string;\r
  readonly pause: string;\r
  readonly transcript: string;\r
  /** Button that turns following back on after the reader scrolled away. */\r
  readonly follow: string;\r
}\r
\r
export interface InteractiveTranscriptProps {\r
  readonly cues: readonly TranscriptCue[];\r
  /** Length of the recording in seconds. */\r
  readonly duration: number;\r
  readonly labels: InteractiveTranscriptLabels;\r
}\r
\r
const TICK_SECONDS = 0.25;\r
const SCROLL_KEYS = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"];\r
\r
export function formatTime(seconds: number) {\r
  const whole = Math.floor(seconds);\r
  return \`\${Math.floor(whole / 60)}:\${String(whole % 60).padStart(2, "0")}\`;\r
}\r
\r
/**\r
 * Player with a transcript that follows playback. The sentence being spoken is highlighted\r
 * and kept in view; pressing any sentence seeks there. When the reader scrolls the transcript\r
 * themselves, following pauses so the list does not jump away, and a button brings it back.\r
 * Playback is simulated with a timer here; connect \`time\` to a real media element in use.\r
 */\r
export function InteractiveTranscript({ cues, duration, labels }: InteractiveTranscriptProps) {\r
  const listRef = useRef<HTMLOListElement>(null);\r
  const cueRefs = useRef<(HTMLButtonElement | null)[]>([]);\r
  const [time, setTime] = useState(0);\r
  const [playing, setPlaying] = useState(false);\r
  const [following, setFollowing] = useState(true);\r
  const current = cues.findLastIndex((cue) => cue.start <= time);\r
\r
  useEffect(() => {\r
    if (!playing) return;\r
    const timer = window.setInterval(() => {\r
      setTime((previous) => {\r
        const next = previous + TICK_SECONDS;\r
        if (next >= duration) setPlaying(false);\r
        return Math.min(next, duration);\r
      });\r
    }, TICK_SECONDS * 1000);\r
    return () => window.clearInterval(timer);\r
  }, [playing, duration]);\r
\r
  // Keep the spoken sentence in view, without scrolling the page around the transcript.\r
  useEffect(() => {\r
    const list = listRef.current;\r
    const cue = cueRefs.current[current];\r
    if (!following || !list || !cue) return;\r
    const top = cue.offsetTop - list.offsetTop - list.clientHeight / 2 + cue.offsetHeight / 2;\r
    if (list.scrollTo) list.scrollTo({ top, behavior: "smooth" });\r
    else list.scrollTop = top;\r
  }, [current, following]);\r
\r
  function seek(start: number) {\r
    setTime(start);\r
    setFollowing(true);\r
  }\r
\r
  return (\r
    <div className="space-y-2 text-sm">\r
      <div className="flex items-center gap-3">\r
        <button\r
          type="button"\r
          aria-label={playing ? labels.pause : labels.play}\r
          onClick={() => {\r
            if (time >= duration) setTime(0);\r
            setPlaying((value) => !value);\r
          }}\r
          className="grid size-9 shrink-0 place-items-center rounded-full bg-slate-900 text-white hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none"\r
        >\r
          <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>\r
        </button>\r
        <span aria-hidden="true" className="h-1 flex-1 overflow-hidden rounded-full bg-slate-200">\r
          <span\r
            className="block h-full bg-slate-900"\r
            style={{ width: \`\${(time / duration) * 100}%\` }}\r
          />\r
        </span>\r
        <span className="text-xs text-slate-500 tabular-nums">\r
          <time>{formatTime(time)}</time> / <time>{formatTime(duration)}</time>\r
        </span>\r
      </div>\r
\r
      <div className="relative">\r
        <ol\r
          ref={listRef}\r
          aria-label={labels.transcript}\r
          onWheel={() => setFollowing(false)}\r
          onTouchMove={() => setFollowing(false)}\r
          onKeyDown={(event) => {\r
            if (SCROLL_KEYS.includes(event.key)) setFollowing(false);\r
          }}\r
          className="max-h-40 space-y-0.5 overflow-y-auto overscroll-contain rounded-lg border border-slate-200 p-1"\r
        >\r
          {cues.map((cue, index) => (\r
            <li key={cue.start}>\r
              <button\r
                ref={(element) => {\r
                  cueRefs.current[index] = element;\r
                }}\r
                type="button"\r
                aria-current={index === current ? "true" : undefined}\r
                onClick={() => seek(cue.start)}\r
                className="flex w-full gap-2 rounded-md px-2 py-1.5 text-left text-slate-600 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none aria-[current]:bg-amber-100 aria-[current]:text-slate-900"\r
              >\r
                <time className="w-9 shrink-0 text-xs leading-5 text-slate-400 tabular-nums">\r
                  {formatTime(cue.start)}\r
                </time>\r
                <span>{cue.text}</span>\r
              </button>\r
            </li>\r
          ))}\r
        </ol>\r
        {!following && (\r
          <button\r
            type="button"\r
            onClick={() => setFollowing(true)}\r
            className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-slate-900 px-3 py-1 text-xs text-white shadow focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none"\r
          >\r
            {labels.follow}\r
          </button>\r
        )}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};