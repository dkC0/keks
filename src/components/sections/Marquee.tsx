import React from 'react'
import { MARQUEE_ITEMS } from '../../data/content'

function Dot() {
  return (
    <span
      className="inline-block w-1 h-1 rounded-full bg-acc mx-5 flex-shrink-0 align-middle"
      aria-hidden
    />
  )
}

export function Marquee() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

  return (
    <div
      className="bg-espresso overflow-hidden py-3.5 border-y border-[rgba(255,255,255,0.06)]"
      aria-hidden
    >
      <div className="flex marquee-track whitespace-nowrap">
        {doubled.map((item, i) => (
          <React.Fragment key={i}>
            <span className="font-body text-micro uppercase tracking-[0.15em] text-cream/50 flex-shrink-0">
              {item}
            </span>
            <Dot />
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}
