import { useReducedMotion } from '../hooks/useMediaQuery.js'
﻿import { AnimatePresence, m as motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { resume } from '../data/resume.js'

const links = ['About', 'Experience', 'Education', 'Skills', 'Projects', 'Contact']
export function Header() {
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [active, setActive] = useState('about')
  const button = useRef(null)
  const panel = useRef(null)
  const previous = useRef(0)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (value) => {
    if (Math.abs(value - previous.current) > 5) {
      setHidden(value > previous.current && value > 160)
      previous.current = value
    }
  })
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
    }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 })
    links.forEach((label) => { const el = document.getElementById(label.toLowerCase()); if (el) observer.observe(el) })
    const resize = () => { if (innerWidth >= 1024) setOpen(false) }
    window.addEventListener('resize', resize)
    return () => { observer.disconnect(); window.removeEventListener('resize', resize) }
  }, [])
  useEffect(() => {
    if (!open) return
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const main = document.getElementById('main-content')
    main.inert = true
    panel.current?.querySelector('a')?.focus()
    const keydown = (e) => {
      if (e.key === 'Escape') { setOpen(false); button.current?.focus() }
      if (e.key === 'Tab') {
        const nodes = [button.current, ...panel.current.querySelectorAll('a')]
        const index = nodes.indexOf(document.activeElement)
        e.preventDefault()
        nodes[(index + (e.shiftKey ? -1 : 1) + nodes.length) % nodes.length]?.focus()
      }
    }
    window.addEventListener('keydown', keydown)
    return () => { document.body.style.overflow = old; main.inert = false; window.removeEventListener('keydown', keydown) }
  }, [open])
  function close() { setOpen(false); button.current?.focus() }
  return <motion.header initial={false} animate={{ y: hidden && !open ? '-100%' : 0 }} transition={{ duration: reduced ? 0 : 0.3, ease: 'easeOut' }} className="fixed inset-x-0 top-0 z-40 border-b border-paper/10 bg-ink/95 text-paper">
    <nav className="page-shell relative z-10 flex h-16 items-center justify-between gap-3 sm:h-20" aria-label="Primary navigation">
      <a href="#main-content" className="py-3 font-mono text-sm font-semibold uppercase tracking-[0.14em]">{resume.person.shortName}</a>
      <div className="hidden items-center gap-5 lg:flex">{links.map((label) => <a key={label} href={`#${label.toLowerCase()}`} aria-current={active === label.toLowerCase() ? 'location' : undefined} className="relative py-4 font-mono text-xs uppercase tracking-[0.12em] text-mist hover:text-paper">
        {label}{active === label.toLowerCase() && <motion.span initial={{ scaleX: reduced ? 1 : 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.25, ease: 'easeOut' }} className="absolute inset-x-0 bottom-1 h-0.5 origin-left bg-acid" />}
      </a>)}</div>
      <button ref={button} type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)} className="flex min-h-11 items-center gap-3 rounded-full border border-paper/40 px-4 font-mono text-xs uppercase lg:hidden">
        {open ? 'Close' : 'Menu'}<span aria-hidden="true" className="relative block h-3 w-4"><motion.span animate={{ rotate: open ? 45 : 0, y: open ? 5 : 0 }} transition={{ duration: 0.2 }} className="absolute top-0 h-px w-4 bg-paper" /><motion.span animate={{ rotate: open ? -45 : 0, y: open ? -5 : 0 }} transition={{ duration: 0.2 }} className="absolute bottom-0 h-px w-4 bg-paper" /></span>
      </button>
      <a href={resume.links.email} className="hidden min-h-11 items-center rounded-full border border-paper/40 px-4 font-mono text-xs uppercase lg:inline-flex">Say hello</a>
    </nav>
    <AnimatePresence>{open && <motion.nav ref={panel} id="mobile-navigation" aria-label="Mobile navigation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="fixed inset-x-0 top-16 flex h-[calc(100dvh-4rem)] flex-col justify-center gap-1 overflow-y-auto bg-ink px-6 pb-12 sm:top-20 sm:h-[calc(100dvh-5rem)] lg:hidden">
      {links.map((label, i) => <motion.a key={label} href={`#${label.toLowerCase()}`} onClick={close} initial={{ opacity: 0, x: reduced ? 0 : -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, delay: reduced ? 0 : i * 0.04 }} className="flex min-h-14 items-center gap-6 py-2 text-3xl font-semibold tracking-tight"><span className="font-mono text-xs text-acid">0{i + 1}</span>{label}</motion.a>)}
    </motion.nav>}</AnimatePresence>
  </motion.header>
}
