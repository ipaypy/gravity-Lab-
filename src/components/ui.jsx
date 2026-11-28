import { useEffect, useRef } from 'react'
export function Reveal({ children, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) { el?.classList.add('in'); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { threshold: 0.12 })
    io.observe(el); return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>
}
export const Btn = ({ href, variant = 'solid', children, ...p }) => (
  <a href={href} {...p} className={`inline-flex items-center justify-center px-7 py-4 text-sm font-semibold uppercase tracking-wider transition-colors duration-200 ${
    variant === 'solid' ? 'bg-green text-paper hover:bg-paper hover:text-ink' : 'border border-paper/40 text-paper hover:border-paper hover:bg-paper hover:text-ink'}`}>{children}</a>
)
export const Section = ({ id, dark = true, children }) => (
  <section id={id} className={`px-6 md:px-12 py-24 md:py-36 ${dark ? 'bg-ink text-paper' : 'bg-paper text-ink'}`}>
    <div className="mx-auto max-w-7xl">{children}</div>
  </section>
)
export const H2 = ({ children }) => <h2 className="text-4xl sm:text-5xl md:text-7xl font-extrabold uppercase leading-[0.95] tracking-tight">{children}</h2>
