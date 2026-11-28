import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { faqs } from '../data/content'
export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <div className="mt-16 border-t border-ink/20">
      {faqs.map(([q, a], i) => {
        const on = open === i
        return (
          <div key={q} className="border-b border-ink/20">
            <h3>
              <button className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg md:text-2xl font-bold" aria-expanded={on} aria-controls={`faq-${i}`} onClick={() => setOpen(on ? -1 : i)}>
                <span>{q}</span>{on ? <Minus className="shrink-0 text-green" /> : <Plus className="shrink-0 text-green" />}
              </button>
            </h3>
            <div id={`faq-${i}`} role="region" className={`grid transition-all duration-300 ${on ? 'grid-rows-[1fr] pb-6' : 'grid-rows-[0fr]'}`}>
              <p className="overflow-hidden max-w-2xl text-ink/80 leading-relaxed">{a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
