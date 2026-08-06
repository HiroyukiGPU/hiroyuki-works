import { useEffect, useState } from 'react'

const links = ['Home', 'Works', 'Skills', 'Services', 'About', 'Contact']

export function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.getAttribute('data-nav') || 'Home')), { rootMargin: '-35% 0px -55%' })
    document.querySelectorAll('[data-nav]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  return <header className="site-header"><a className="brand" href="#home" aria-label="ホームへ"><span className="brand-mark">H</span>Hiroyuki Works</a><button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-nav"><span/><span/><span/><span className="sr-only">メニュー</span></button><nav id="main-nav" className={open ? 'nav open' : 'nav'} aria-label="メインナビゲーション">{links.map((link) => <a className={active === link ? 'active' : ''} key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}</a>)}</nav></header>
}
