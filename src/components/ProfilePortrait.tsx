import { GraduationCap, Network } from 'lucide-react'
import { useState } from 'react'
import { personal } from '../data/personal'

/**
 * Arched portrait frame with a slowly rotating "orbit" and two floating
 * fact chips. Falls back to an elegant monogram if the photo is missing.
 */
export function ProfilePortrait() {
  const [failed, setFailed] = useState(false)

  return (
    <div className="relative mx-auto w-full max-w-[19rem] sm:max-w-[23rem] lg:max-w-[25rem]">
      {/* Orbit rings */}
      <div aria-hidden="true" className="absolute -inset-6 sm:-inset-10">
        <svg viewBox="0 0 400 400" className="size-full animate-spin-slow text-lavender-500" fill="none">
          <circle cx="200" cy="200" r="196" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="2 10" strokeLinecap="round" />
          <circle cx="200" cy="4" r="5" fill="currentColor" />
          <circle cx="396" cy="200" r="3.5" fill="#ec4899" />
          <circle cx="62" cy="340" r="4" fill="currentColor" fillOpacity="0.6" />
        </svg>
      </div>
      <div aria-hidden="true" className="absolute inset-x-6 -bottom-6 h-24 rounded-full bg-lavender-500/30 blur-3xl" />

      {/* Frame */}
      <div className="relative aspect-[4/5] rounded-tl-[50%_40%] rounded-tr-[50%_40%] rounded-b-[2.5rem] bg-linear-to-br from-lavender-400 via-lavender-500 to-pink-400 p-[3px] shadow-2xl shadow-lavender-600/25">
        <div className="relative size-full overflow-hidden rounded-tl-[50%_40%] rounded-tr-[50%_40%] rounded-b-[calc(2.5rem-3px)] bg-lavender-100 dark:bg-navy-800">
          {failed ? (
            <div className="grid size-full place-items-center bg-linear-to-br from-lavender-100 to-lavender-200 dark:from-navy-800 dark:to-lavender-700/40">
              <span className="font-display text-7xl font-semibold text-lavender-600 dark:text-lavender-300">{personal.initials}</span>
            </div>
          ) : (
            <img
              src={personal.photo.src}
              alt={personal.photo.alt}
              width={800}
              height={1000}
              fetchPriority="high"
              decoding="async"
              onError={() => setFailed(true)}
              className="size-full object-cover"
            />
          )}
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-navy-900/25 to-transparent" />
        </div>
      </div>

      {/* Floating chips */}
      <div className="glass absolute top-[14%] -left-3 flex animate-float items-center gap-2.5 rounded-2xl px-3 py-2.5 shadow-xl shadow-navy-900/10 sm:-left-10">
        <span className="grid size-9 place-items-center rounded-xl bg-lavender-500/15 text-accent">
          <GraduationCap className="size-[18px]" aria-hidden="true" />
        </span>
        <span className="text-left leading-tight">
          <span className="block text-[0.7rem] text-muted">Studying at DIT</span>
          <span className="block text-[0.8rem] font-semibold">Computer Engineering</span>
        </span>
      </div>
      <div className="glass absolute -right-3 bottom-[12%] flex animate-float-delayed items-center gap-2.5 rounded-2xl px-3 py-2.5 shadow-xl shadow-navy-900/10 sm:-right-8">
        <span className="grid size-9 place-items-center rounded-xl bg-pink-500/15 text-pink-600 dark:text-pink-300">
          <Network className="size-[18px]" aria-hidden="true" />
        </span>
        <span className="text-left leading-tight">
          <span className="block text-[0.7rem] text-muted">Huawei ICT Academy</span>
          <span className="block text-[0.8rem] font-semibold">Networking Trainee</span>
        </span>
      </div>
    </div>
  )
}
