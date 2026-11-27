import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useAuth, adminLogout, isAdminLoggedIn } from '../lib/auth.jsx'
import { getSettings, isDemoMode, latestOrdersForHome } from '../lib/store.js'
import { fmtBDT, GAMES } from '../data/products.js'

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 shrink-0">
      <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#2B6BFF] to-[#0B4ED8] flex items-center justify-center font-extrabold text-white text-base shadow-md shadow-blue-200">SP</span>
      <span className="leading-none">
        <span className="block font-extrabold text-lg tracking-tight text-slate-900">SP <span className="text-[#0B4ED8]">TopUp</span></span>
        <span className="block text-[11px] text-slate-500">প্রিমিয়াম গেমিং টপ-আপ</span>
      </span>
    </Link>
  )
}

const NAV = [
  { to: '/', label: 'হোম' },
  { to: '/free-fire', label: 'UID টপ আপ' },
  { to: '/topup', label: 'টপ আপ' },
  { to: '/pubg', label: 'PUBG UC' },
  { to: '/track', label: 'অর্ডার ট্র্যাক' },
  { to: '/contact', label: 'যোগাযোগ' },
]

/* ---------- Header: sticky white + closable blue notice bar ---------- */

export function NoticeBar() {
  const [closed, setClosed] = useState(false)
  if (closed) return null
  const text = getSettings().offerBanner
  return (
    <div className="bg-[#0B4ED8] text-white">
      <div className="max-w-[1240px] mx-auto px-3 sm:px-4 py-2 flex items-center gap-3">
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="currentColor" aria-hidden="true"><path d="M12 22a2.4 2.4 0 0 0 2.4-2.4H9.6A2.4 2.4 0 0 0 12 22zm7-5.5v.5H5v-.5l1.8-1.8V10a5.2 5.2 0 0 1 3.9-5V4.5a1.3 1.3 0 0 1 2.6 0V5a5.2 5.2 0 0 1 3.9 5v4.7L19 16.5z" /></svg>
        <p className="flex-1 text-sm font-semibold truncate">{text}</p>
        <button onClick={() => setClosed(true)} aria-label="বন্ধ করুন" className="text-white/80 hover:text-white font-bold px-1 shrink-0">✕</button>
      </div>
    </div>
  )
}

const UID_DROPDOWN = [
  { to: '/free-fire', label: 'Free Fire UID Topup', sub: 'ডায়মন্ড ও মেম্বারশিপ', grad: 'from-orange-500 to-rose-600', icon: 'diamond' },
  { to: '/pubg', label: 'PUBG UC Topup', sub: 'UC ও রয়্যাল পাস', grad: 'from-amber-400 to-orange-600', icon: 'uc' },
]

export function Header() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const [drop, setDrop] = useState(false)
  const nav = useNavigate()
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
      <div className="max-w-[1240px] mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-3">
        <Logo />
        <nav className="hidden md:flex items-center gap-1 text-[15px] font-semibold text-slate-800" aria-label="প্রধান মেনু">
          <div className="relative">
            <button onClick={() => setDrop(!drop)} onBlur={() => setTimeout(() => setDrop(false), 150)} className="flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-[#EEF4FA] hover:text-[#0B4ED8]">
              Uid Topup
              <svg viewBox="0 0 24 24" className={`w-4 h-4 transition-transform ${drop ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg>
            </button>
            {drop && (
              <div className="absolute left-0 top-full mt-1 w-72 bg-white rounded-xl border border-slate-200 shadow-xl shadow-blue-900/10 p-2 z-50">
                {UID_DROPDOWN.map((d) => (
                  <Link key={d.to} to={d.to} onClick={() => setDrop(false)} className="flex items-center gap-3 px-2 py-2.5 rounded-lg hover:bg-[#EEF4FA]">
                    <span className={`w-10 h-10 rounded-lg bg-gradient-to-br ${d.grad} flex items-center justify-center text-white shrink-0`}>
                      {d.icon === 'diamond'
                        ? <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M12 2 20 9l-8 13L4 9l8-7zm0 2.6L6.6 9 12 18.6 17.4 9 12 4.6z" /></svg>
                        : <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 2.4 1.2 4.2 2.6 5.4V19a2 2 0 0 0 2 2h4.8a2 2 0 0 0 2-2v-4.6C17.8 13.2 19 11.4 19 9a7 7 0 0 0-7-7z" /></svg>}
                    </span>
                    <span>
                      <span className="block font-bold text-slate-900 text-sm">{d.label}</span>
                      <span className="block text-xs text-slate-500">{d.sub}</span>
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link to="/topup" className="px-3 py-2 rounded-lg hover:bg-[#EEF4FA] hover:text-[#0B4ED8]">Topup</Link>
          <Link to="/contact" className="px-3 py-2 rounded-lg hover:bg-[#EEF4FA] hover:text-[#0B4ED8]">Contact</Link>
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Link to="/my-orders" className="hidden sm:inline-flex bg-white border border-slate-300 text-slate-900 font-bold px-4 py-2 rounded-lg text-sm hover:border-[#0B4ED8] hover:text-[#0B4ED8]">আমার অর্ডার</Link>
              <Link to="/profile" className="hidden sm:inline-flex bg-white border border-slate-300 text-slate-900 font-bold px-4 py-2 rounded-lg text-sm hover:border-[#0B4ED8] hover:text-[#0B4ED8]">{user.name}</Link>
              <button onClick={() => { logout(); nav('/') }} className="hidden sm:block text-sm text-slate-500 hover:text-slate-900 px-2">লগআউট</button>
            </>
          ) : (
            <Link to="/login" className="inline-flex bg-[#0B4ED8] hover:bg-[#1447E6] text-white font-bold px-5 py-2 rounded-lg text-sm">Login</Link>
          )}
          <button className="md:hidden text-slate-900 p-2" onClick={() => setOpen(!open)} aria-label="মেনু">
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-200 px-4 py-3 space-y-1 bg-white">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-slate-800 font-semibold hover:bg-[#EEF4FA]">{n.label}</NavLink>
          ))}
          {user ? (
            <>
              <Link to="/my-orders" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-slate-800 font-semibold">আমার অর্ডার</Link>
              <Link to="/profile" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-slate-800 font-semibold">প্রোফাইল ({user.name})</Link>
              <button onClick={() => { logout(); setOpen(false); nav('/') }} className="block px-3 py-2 text-slate-500">লগআউট</button>
            </>
          ) : (
            <Link to="/register" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-slate-800 font-semibold">Sign Up — নতুন অ্যাকাউন্ট খুলুন</Link>
          )}
        </div>
      )}
      <NoticeBar />
    </header>
  )
}

/* ---------- Footer: deep navy gradient, 3 columns ---------- */

export function Footer() {
  const s = getSettings()
  return (
    <footer className="mt-16 text-white" style={{ background: 'linear-gradient(180deg,#021B4A,#041E4E)' }}>
      <div className="max-w-[1240px] mx-auto px-4 py-10">
        <div className="grid md:grid-cols-3 gap-8">
          {/* 1. Customer Support */}
          <div>
            <h3 className="font-extrabold text-lg">Customer Support</h3>
            <div className="space-y-3 mt-4">
              <Link to="/contact" className="flex items-center gap-3 rounded-xl border border-white/25 bg-white/5 px-4 py-3 hover:bg-white/10">
                <span className="w-10 h-10 rounded-full bg-[#229ED9] flex items-center justify-center shrink-0" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor"><path d="M21.9 3.3 2.9 10.6c-1.3.5-1.3 1.3-.2 1.6l4.9 1.5 1.9 5.9c.2.7.1.9.8.9l2.7-.3 4.5 3.3c.6.3 1 .1 1.2-.5l3.5-15.4c.3-1.2-.5-1.8-1.3-1.3zM8.6 13.3l10.7-6.7c.5-.3.9-.1.6.2l-9.1 8.2-.4 3.8-1.8-5.5z" /></svg>
                </span>
                <span><span className="block font-bold text-sm">Telegram Support</span><span className="block text-xs text-blue-200">{s.supportHours}</span></span>
              </Link>
              <Link to="/contact" className="flex items-center gap-3 rounded-xl border border-white/25 bg-white/5 px-4 py-3 hover:bg-white/10">
                <span className="w-10 h-10 rounded-full bg-[#229ED9] flex items-center justify-center shrink-0" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor"><path d="M16 11a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm-8 0a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-2.7 0-8 1.3-8 4v2h10v-2c0-1.5-.7-2.8-1.9-3.6A8.6 8.6 0 0 0 8 13zm8 0c-.4 0-.9 0-1.3.1A5.4 5.4 0 0 1 16 17v2h8v-2c0-2.7-5.3-4-8-4z" /></svg>
                </span>
                <span><span className="block font-bold text-sm">Telegram Group</span><span className="block text-xs text-blue-200">আপডেট ও অফার পান</span></span>
              </Link>
              <Link to="/contact" className="flex items-center gap-3 rounded-xl border border-white/25 bg-white/5 px-4 py-3 hover:bg-white/10">
                <span className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center shrink-0" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.1 14.9l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 0 1 12 4zm-3.2 5.2c-.3 0-.7.1-.9.4-.3.4-.7 1-.7 2s.5 1.9 1.3 2.9c.9 1.1 2 2.1 3.4 2.7 1 .5 1.8.6 2.4.4.6-.2 1-.9 1.2-1.6.1-.4 0-.7-.2-.9l-.5-.4c-.2-.2-.5-.3-.8-.1l-.7.5c-.3.2-.6.2-.9 0-.5-.3-1.6-1.3-2-1.8-.3-.4-.2-.7 0-.9l.5-.7c.2-.3.1-.6 0-.8l-.8-1.2c-.2-.3-.5-.5-.8-.5z" /></svg>
                </span>
                <span><span className="block font-bold text-sm">WhatsApp Support</span><span className="block text-xs text-blue-200">২৪/৭ — যেকোনো সময়</span></span>
              </Link>
            </div>
          </div>
          {/* 2. Information */}
          <div>
            <h3 className="font-extrabold text-lg">Information</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4 text-sm">
              {[
                ['/', 'Home'], ['/free-fire', 'Free Fire Topup'], ['/pubg', 'PUBG UC Topup'], ['/topup', 'All Topup'],
                ['/track', 'Track Order'], ['/contact', 'Contact'], ['/terms', 'Terms'], ['/privacy', 'Privacy'],
                ['/refund', 'Refund Policy'], ['/login', 'Login'], ['/register', 'Register'], ['/admin', 'Admin'],
              ].map(([to, label]) => (
                <Link key={to + label} to={to} className="text-blue-200 hover:text-white">{label}</Link>
              ))}
            </div>
            <p className="text-sm text-blue-200 mt-5 leading-relaxed">{s.tagline}। Free Fire ডায়মন্ড ও PUBG UC — শুধু UID দিয়ে, বিকাশ ও নগদে নিরাপদ পেমেন্ট।</p>
          </div>
          {/* 3. Stay Connected */}
          <div>
            <h3 className="font-extrabold text-lg">Stay Connected</h3>
            <div className="bg-white text-slate-900 rounded-xl p-5 mt-4">
              <p className="font-extrabold text-lg">SP TopUp</p>
              <p className="text-sm text-slate-500 mt-1">{s.supportEmail}</p>
              <p className="text-sm text-slate-500">{s.supportPhone}</p>
              <div className="flex gap-3 mt-4">
                <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook" className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center font-extrabold">f</a>
                <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube" className="w-10 h-10 rounded-full bg-[#FF0000] text-white flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M23 7.2s-.2-1.6-.9-2.3c-.9-.9-1.9-.9-2.3-1C16.6 3.6 12 3.6 12 3.6s-4.6 0-7.8.3c-.4.1-1.4.1-2.3 1-.7.7-.9 2.3-.9 2.3S.8 9.1.8 11v1.8c0 1.9.2 3.8.2 3.8s.2 1.6.9 2.3c.9.9 2 .9 2.5 1 1.8.2 7.6.3 7.6.3s4.6 0 7.8-.4c.4-.1 1.4-.1 2.3-1 .7-.7.9-2.3.9-2.3s.2-1.9.2-3.8V11c0-1.9-.2-3.8-.2-3.8zM9.8 15.1V8.4l6.2 3.4-6.2 3.3z" /></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/15 mt-10 pt-5 text-center">
          <p className="text-sm text-blue-200">© {new Date().getFullYear()} SP TopUp — সর্বস্বত্ব সংরক্ষিত।</p>
          <div className="flex flex-wrap justify-center gap-2 mt-3">
            <span className="text-xs font-bold bg-white/10 border border-white/20 rounded-full px-3 py-1 text-pink-300">bKash</span>
            <span className="text-xs font-bold bg-white/10 border border-white/20 rounded-full px-3 py-1 text-orange-300">Nagad</span>
            <span className="text-xs font-bold bg-white/10 border border-white/20 rounded-full px-3 py-1 text-blue-200">Send Money</span>
          </div>
          <p className="text-[11px] text-blue-300/70 mt-3">SP TopUp Garena বা PUBG-এর অফিসিয়াল পার্টনার নয়; Free Fire ও PUBG Mobile সংশ্লিষ্ট কোম্পানির ট্রেডমার্ক।</p>
          {isAdminLoggedIn() && <button onClick={() => { adminLogout(); window.location.href = '/' }} className="text-xs text-blue-300 underline mt-3">অ্যাডমিন লগআউট</button>}
        </div>
      </div>
    </footer>
  )
}

/* ---------- Floating support: red headset circle + Telegram/WhatsApp ---------- */

export function FloatingSupport() {
  const [open, setOpen] = useState(false)
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-center gap-2">
      {open && (
        <div className="flex flex-col items-center gap-2">
          <Link to="/contact" aria-label="Telegram সাপোর্ট" className="w-12 h-12 rounded-full bg-[#229ED9] text-white flex items-center justify-center shadow-lg hover:scale-105 transition">
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor"><path d="M21.9 3.3 2.9 10.6c-1.3.5-1.3 1.3-.2 1.6l4.9 1.5 1.9 5.9c.2.7.1.9.8.9l2.7-.3 4.5 3.3c.6.3 1 .1 1.2-.5l3.5-15.4c.3-1.2-.5-1.8-1.3-1.3zM8.6 13.3l10.7-6.7c.5-.3.9-.1.6.2l-9.1 8.2-.4 3.8-1.8-5.5z" /></svg>
          </Link>
          <Link to="/contact" aria-label="WhatsApp সাপোর্ট" className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-105 transition">
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.1 14.9l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 0 1 12 4zm-3.2 5.2c-.3 0-.7.1-.9.4-.3.4-.7 1-.7 2s.5 1.9 1.3 2.9c.9 1.1 2 2.1 3.4 2.7 1 .5 1.8.6 2.4.4.6-.2 1-.9 1.2-1.6.1-.4 0-.7-.2-.9l-.5-.4c-.2-.2-.5-.3-.8-.1l-.7.5c-.3.2-.6.2-.9 0-.5-.3-1.6-1.3-2-1.8-.3-.4-.2-.7 0-.9l.5-.7c.2-.3.1-.6 0-.8l-.8-1.2c-.2-.3-.5-.5-.8-.5z" /></svg>
          </Link>
        </div>
      )}
      <button onClick={() => setOpen(!open)} aria-label="সাপোর্ট" className="relative w-14 h-14 rounded-full bg-[#D32F2F] text-white flex items-center justify-center shadow-lg shadow-red-900/40 hover:bg-[#B71C1C]">
        <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor" aria-hidden="true"><path d="M12 2a9 9 0 0 0-9 9v4a3 3 0 0 0 3 3h1a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2H6.1A7 7 0 1 1 17.9 11H17a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1a3 3 0 0 0 3-3v-4a9 9 0 0 0-9-9zM6 13h1v3H6a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1zm12 0h1a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-1v-3z" /></svg>
        <span className="absolute top-0 right-0 w-3.5 h-3.5 rounded-full bg-[#16A34A] border-2 border-white" aria-hidden="true" />
      </button>
      <span className="text-xs font-bold text-slate-700 bg-white/90 rounded-full px-2 py-0.5 shadow">Support</span>
    </div>
  )
}

export function DemoBanner() {
  if (!isDemoMode()) return null
  return (
    <div className="bg-amber-50 border border-amber-300 text-amber-800 text-xs sm:text-sm rounded-xl px-4 py-2.5 mb-4">
      ডেমো মোড: Firebase এখনো কনফিগার করা হয়নি — অর্ডার ও অ্যাকাউন্ট এই ব্রাউজারের localStorage-এ সংরক্ষিত হচ্ছে। আসল ডেটার জন্য README-এর Firebase সেটআপ ধাপ দেখুন।
    </div>
  )
}

/* ---------- Shared landing sections ---------- */

export function PageHero({ badge, title, sub, chips = [], large = false, children }) {
  return (
    <section className={`landing-hero ${large ? 'landing-hero-lg' : ''}`}>
      <div className="relative w-full">
        {badge && <span className="eyebrow">{badge}</span>}
        <h1 className={`${large ? 'text-3xl sm:text-5xl' : 'text-2xl sm:text-3xl'} font-extrabold leading-tight text-white mt-3`}>{title}</h1>
        {sub && <p className="text-blue-100 mt-3 text-base sm:text-lg max-w-2xl mx-auto">{sub}</p>}
        {chips.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mt-5">
            {chips.map((c) => <span key={c} className="trust-chip">{c}</span>)}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}

export function SectionHeader({ title, sub, link, linkLabel, centre = false }) {
  if (centre) {
    return (
      <div className="section-centre">
        <h2>{title}</h2>
        {sub && <p className="text-sm text-slate-500 mt-2">{sub}</p>}
        {link && <Link to={link} className="inline-block mt-2 text-sm font-bold text-[#0B4ED8] hover:underline">{linkLabel} →</Link>}
      </div>
    )
  }
  return (
    <div>
      <div className="section-head">
        <span className="section-head-bar" aria-hidden="true" />
        <h2>{title}</h2>
        <span className="section-head-rule" aria-hidden="true" />
        {link && <Link to={link} className="text-sm font-bold text-[#0B4ED8] hover:underline shrink-0">{linkLabel} →</Link>}
      </div>
      {sub && <p className="text-sm text-slate-500 mt-1.5 pl-[18px]">{sub}</p>}
    </div>
  )
}

export function TrustStrip() {
  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
      {[
        ['শুধু UID দরকার', 'আপনার গেম অ্যাকাউন্টের পাসওয়ার্ড কখনো চাওয়া হয় না।'],
        ['দ্রুত ডেলিভারি', 'পেমেন্ট ভেরিফাই হলেই ৫–৩০ মিনিটে ডেলিভারি।'],
        ['নিরাপদ পেমেন্ট', 'bKash ও Nagad Send Money — ম্যানুয়াল ভেরিফিকেশন।'],
        ['২৪/৭ সাপোর্ট', 'যেকোনো সমস্যায় যোগাযোগ পেজ থেকে মেসেজ করুন।'],
      ].map(([t, d]) => (
        <div key={t} className="landing-card p-4">
          <p className="font-bold text-slate-900">{t}</p>
          <p className="text-xs text-slate-500 mt-1">{d}</p>
        </div>
      ))}
    </section>
  )
}

export function HowItWorks() {
  return (
    <section className="mt-10">
      <SectionHeader centre title="কীভাবে টপ আপ করবেন?" sub="মাত্র ৩ ধাপে আপনার গেম অ্যাকাউন্টে ডায়মন্ড বা UC পৌঁছে যাবে।" />
      <div className="grid sm:grid-cols-3 gap-4 mt-6">
        {[
          ['১', 'প্যাকেজ বেছে নিন', 'পছন্দের ডায়মন্ড বা UC প্যাকেজটি সিলেক্ট করুন।'],
          ['২', 'UID ও পেমেন্ট দিন', 'আপনার Player UID ও মোবাইল নম্বর দিন, bKash/Nagad দিয়ে পেমেন্ট করে Transaction ID জমা দিন।'],
          ['৩', 'ডেলিভারি পান', 'পেমেন্ট ভেরিফাই হলেই ৫–৩০ মিনিটে আপনার অ্যাকাউন্টে ডায়মন্ড/UC পৌঁছে যাবে।'],
        ].map(([n, t, d]) => (
          <div key={n} className="landing-card p-5">
            <span className="w-10 h-10 rounded-full bg-[#0B4ED8] flex items-center justify-center font-extrabold text-white">{n}</span>
            <p className="font-bold text-slate-900 mt-3">{t}</p>
            <p className="text-sm text-slate-500 mt-1">{d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* 3 pill gradient-blue CTA buttons with icons (WhatsApp / Telegram / Telegram group). */
export function SupportPills() {
  const pills = [
    { label: 'WhatsApp সাপোর্ট', to: '/contact', icon: 'wa' },
    { label: 'Telegram সাপোর্ট', to: '/contact', icon: 'tg' },
    { label: 'Telegram গ্রুপ', to: '/contact', icon: 'group' },
  ]
  return (
    <section className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 mt-6">
      {pills.map((p) => (
        <Link key={p.label} to={p.to} className="pill-cta text-xs sm:text-sm">
          {p.icon === 'wa' && <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.1 14.9l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 0 1 12 4zm-3.2 5.2c-.3 0-.7.1-.9.4-.3.4-.7 1-.7 2s.5 1.9 1.3 2.9c.9 1.1 2 2.1 3.4 2.7 1 .5 1.8.6 2.4.4.6-.2 1-.9 1.2-1.6.1-.4 0-.7-.2-.9l-.5-.4c-.2-.2-.5-.3-.8-.1l-.7.5c-.3.2-.6.2-.9 0-.5-.3-1.6-1.3-2-1.8-.3-.4-.2-.7 0-.9l.5-.7c.2-.3.1-.6 0-.8l-.8-1.2c-.2-.3-.5-.5-.8-.5z" /></svg>}
          {p.icon === 'tg' && <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="currentColor"><path d="M21.9 3.3 2.9 10.6c-1.3.5-1.3 1.3-.2 1.6l4.9 1.5 1.9 5.9c.2.7.1.9.8.9l2.7-.3 4.5 3.3c.6.3 1 .1 1.2-.5l3.5-15.4c.3-1.2-.5-1.8-1.3-1.3zM8.6 13.3l10.7-6.7c.5-.3.9-.1.6.2l-9.1 8.2-.4 3.8-1.8-5.5z" /></svg>}
          {p.icon === 'group' && <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="currentColor"><path d="M16 11a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm-8 0a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-2.7 0-8 1.3-8 4v2h10v-2c0-1.5-.7-2.8-1.9-3.6A8.6 8.6 0 0 0 8 13zm8 0c-.4 0-.9 0-1.3.1A5.4 5.4 0 0 1 16 17v2h8v-2c0-2.7-5.3-4-8-4z" /></svg>}
          {p.label}
        </Link>
      ))}
    </section>
  )
}

export function PremiumSection() {
  return (
    <section className="mt-10">
      <SectionHeader centre title="Premium Customer" sub="প্রিমিয়াম গ্রাহকদের জন্য অগ্রাধিকার সুবিধা" />
      <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 mt-6 max-w-3xl mx-auto">
        {[
          { to: '/free-fire', grad: 'from-amber-500 to-orange-600', icon: 'crown', title: 'অগ্রাধিকার ডেলিভারি', sub: 'প্রিমিয়াম অর্ডার আগে ডেলিভারি হয়' },
          { to: '/contact', grad: 'from-[#2B6BFF] to-[#0B4ED8]', icon: 'gift', title: '২৪/৭ প্রিমিয়াম সাপোর্ট', sub: 'যেকোনো সমস্যায় দ্রুত উত্তর' },
        ].map((c) => (
          <Link key={c.title} to={c.to} className="landing-card overflow-hidden card-hover block">
            <div className={`bg-gradient-to-br ${c.grad} h-40 sm:h-48 flex items-center justify-center text-white`}>
              <span className="relative animate-floaty">{ICONS[c.icon]}</span>
            </div>
            <div className="px-3 py-3 text-center border-b-2 border-[#0B4ED8]">
              <p className="font-extrabold text-slate-900 uppercase text-sm tracking-wide">{c.title}</p>
              <p className="text-xs text-slate-500 mt-0.5">{c.sub}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

/* Wide Telegram-join banner. */
export function SupportCTA() {
  const s = getSettings()
  return (
    <section className="mt-10 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md" style={{ background: 'linear-gradient(90deg,#2B6BFF,#0B4ED8)' }}>
      <div className="flex items-start gap-4">
        <span className="w-12 h-12 rounded-full bg-white/20 border border-white/40 flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor"><path d="M21.9 3.3 2.9 10.6c-1.3.5-1.3 1.3-.2 1.6l4.9 1.5 1.9 5.9c.2.7.1.9.8.9l2.7-.3 4.5 3.3c.6.3 1 .1 1.2-.5l3.5-15.4c.3-1.2-.5-1.8-1.3-1.3zM8.6 13.3l10.7-6.7c.5-.3.9-.1.6.2l-9.1 8.2-.4 3.8-1.8-5.5z" /></svg>
        </span>
        <div>
          <h3 className="text-xl font-extrabold text-white">Telegram গ্রুপে যোগ দিন</h3>
          <p className="text-blue-100 text-sm mt-1">নতুন অফার, আপডেট ও সাপোর্ট — সব এক জায়গায়। {s.supportHours}</p>
        </div>
      </div>
      <Link to="/contact" className="bg-white text-[#0B4ED8] font-bold px-5 py-2.5 rounded-full shrink-0">Join Telegram</Link>
    </section>
  )
}

export function Avatar({ name }) {
  const ch = (name || 'গ্রাহক').trim().charAt(0).toUpperCase()
  return <span className="avatar-circle" aria-hidden="true">{ch}</span>
}

/* Latest Orders — chapri style: light-grey rounded rows, orange price, #16A34A completed pill. */
export function LatestOrders({ limit = 10, title = 'Latest Orders' }) {
  const [orders, setOrders] = useState([])
  useEffect(() => { setOrders(latestOrdersForHome()) }, [])
  const list = orders.slice(0, limit)
  return (
    <section className="mt-10">
      <div className="section-centre">
        <h2>{title}</h2>
        <p className="text-sm text-slate-500 mt-2">সর্বশেষ আপডেট: এইমাত্র · {isDemoMode() ? 'ডেমো মোডে নমুনা ডেটা দেখানো হচ্ছে।' : 'আসল অর্ডার থেকে।'}</p>
      </div>
      {isDemoMode() && <p className="text-center mt-3"><span className="text-xs bg-amber-100 text-amber-800 border border-amber-300 px-2 py-1 rounded-full font-bold">নমুনা অর্ডার</span></p>}
      <div className="landing-card p-3 sm:p-4 mt-5">
        {list.length === 0 && <p className="p-6 text-slate-500 text-sm text-center">এখনো কোনো অর্ডার নেই।</p>}
        <div className="space-y-2">
          {list.map((o) => (
            <div key={o.id} className="flex items-center gap-3 bg-slate-50 rounded-xl px-3 sm:px-4 py-3">
              <Avatar name={o.name} />
              <div className="min-w-0 flex-1">
                <p className="font-bold text-slate-900 truncate">{o.name || 'গ্রাহক'}</p>
                <p className="text-xs text-slate-500 truncate">{o.productName} · <span className="font-extrabold text-[#F97316]">{o.amount}৳</span></p>
                <p className="text-[11px] text-slate-400">ordered {timeAgo(o.createdAt)}</p>
              </div>
              <div className="text-right shrink-0">
                <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-[#16A34A] text-white">completed</span>
                <p className="text-[11px] text-slate-400 mt-1">{fmtDate(o.updatedAt || o.createdAt)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Numbered step card: blue circle number overlapping the top-left edge. */
export function StepCard({ n, title, children, muted = false }) {
  return (
    <section className={`step-card ${muted ? 'opacity-70' : ''}`}>
      <span className="step-num">{n}</span>
      <h2 className="step-title">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}

/* ---------- Category tiles: image-top ~70%, white label strip, blue bottom line ---------- */

export const CATEGORY_META = {
  diamonds: { gradient: 'from-orange-500 to-rose-600', icon: 'diamond' },
  weekly: { gradient: 'from-violet-500 to-purple-700', icon: 'weekly' },
  monthly: { gradient: 'from-fuchsia-500 to-violet-700', icon: 'monthly' },
  'weekly-lite': { gradient: 'from-sky-500 to-indigo-600', icon: 'lite' },
  'level-up': { gradient: 'from-blue-500 to-indigo-600', icon: 'level' },
  special: { gradient: 'from-amber-500 to-orange-600', icon: 'gift' },
  like: { gradient: 'from-pink-500 to-rose-600', icon: 'heart' },
  uc: { gradient: 'from-amber-400 to-orange-600', icon: 'uc' },
  'royale-pass': { gradient: 'from-yellow-400 to-amber-600', icon: 'crown' },
}

export const FF_TILES = [
  { cat: 'diamonds', title: 'UID টপ আপ [BD]', sub: 'ডায়মন্ড প্যাক' },
  { cat: 'weekly', title: 'উইকলি', sub: 'মেম্বারশিপ' },
  { cat: 'monthly', title: 'মান্থলি', sub: 'মেম্বারশিপ' },
  { cat: 'special', title: 'উইকলি + মান্থলি', sub: 'কম্বো অফার' },
  { cat: 'weekly-lite', title: 'উইকলি লাইট [BD সার্ভার]', sub: 'লাইট প্যাক' },
  { cat: 'level-up', title: 'লেভেল আপ প্যাকেজ', sub: 'রিওয়ার্ড আনলক' },
  { cat: 'like', title: '১০০ লাইক প্রতিদিন', sub: 'লাইক সার্ভিস' },
  { cat: 'all', title: 'সব প্যাকেজ দেখুন', sub: 'ফ্রি ফায়ার' },
]

export const PUBG_TILES = [
  { cat: 'uc', title: 'UC প্যাকেজ', sub: '৬০–৮১০০ UC' },
  { cat: 'royale-pass', title: 'রয়্যাল পাস', sub: 'সিজন রিওয়ার্ড' },
  { cat: 'special', title: 'স্পেশাল UC', sub: 'বোনাসসহ' },
  { cat: 'all', title: 'সব প্যাকেজ দেখুন', sub: 'PUBG Mobile' },
]

export function CategoryTile({ to, title, sub, gradient, icon }) {
  const art = ICONS[icon] || ICONS.diamond
  return (
    <Link to={to} className="landing-card overflow-hidden card-hover block">
      <div className={`tile-art bg-gradient-to-br ${gradient}`}>
        <span className="relative animate-floaty">{art}</span>
      </div>
      <div className="px-2 py-2.5 text-center border-b-2 border-[#0B4ED8]">
        <p className="font-extrabold text-slate-900 uppercase text-[11px] sm:text-sm tracking-wide leading-tight">{title}</p>
        <p className="text-[11px] text-slate-500 mt-0.5">{sub}</p>
      </div>
    </Link>
  )
}

export function CategoryTileGrid({ game }) {
  const tiles = game === 'pubg' ? PUBG_TILES : FF_TILES
  const base = game === 'pubg' ? '/pubg' : '/free-fire'
  return (
    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-4">
      {tiles.map((t) => {
        const meta = CATEGORY_META[t.cat] || { gradient: 'from-[#2B6BFF] to-[#0B4ED8]', icon: 'diamond' }
        const to = t.cat === 'all' ? base : `${base}?cat=${t.cat}`
        return <CategoryTile key={t.title} to={to} title={t.title} sub={t.sub} gradient={meta.gradient} icon={meta.icon} />
      })}
    </div>
  )
}

/* Coming-soon tile: clearly labelled, disabled, no price, no fake product page. */
export function ComingSoonTile({ title, sub, gradient, icon }) {
  const art = ICONS[icon] || ICONS.gift
  return (
    <div className="landing-card overflow-hidden opacity-90" aria-disabled="true">
      <div className={`tile-art bg-gradient-to-br ${gradient}`}>
        <span className="relative">{art}</span>
      </div>
      <div className="px-2 py-2.5 text-center border-b-2 border-slate-200">
        <p className="font-extrabold text-slate-900 uppercase text-[11px] sm:text-sm tracking-wide leading-tight">{title}</p>
        <p className="text-[11px] text-slate-500 mt-0.5">{sub}</p>
        <span className="inline-block mt-1.5 text-[11px] font-bold bg-slate-100 text-slate-500 border border-slate-200 px-2 py-0.5 rounded-full">শীঘ্রই আসছে</span>
      </div>
    </div>
  )
}

/* ---------- Product art / cards (chapri style: square image, bold uppercase title, no price) ---------- */

const ICONS = {
  diamond: (
    <svg viewBox="0 0 24 24" className="w-10 h-10" fill="currentColor"><path d="M12 2 20 9l-8 13L4 9l8-7zm0 2.6L6.6 9 12 18.6 17.4 9 12 4.6zM8 9h8l-4 6.5L8 9z" /></svg>
  ),
  uc: (
    <svg viewBox="0 0 24 24" className="w-10 h-10" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 2.4 1.2 4.2 2.6 5.4V19a2 2 0 0 0 2 2h4.8a2 2 0 0 0 2-2v-4.6C17.8 13.2 19 11.4 19 9a7 7 0 0 0-7-7zm-2 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm4 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" /></svg>
  ),
  weekly: (
    <svg viewBox="0 0 24 24" className="w-10 h-10" fill="currentColor"><path d="M19 3h-1V1h-2v2H8V1H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" /></svg>
  ),
  monthly: (
    <svg viewBox="0 0 24 24" className="w-10 h-10" fill="currentColor"><path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
  ),
  lite: (
    <svg viewBox="0 0 24 24" className="w-10 h-10" fill="currentColor"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" /></svg>
  ),
  level: (
    <svg viewBox="0 0 24 24" className="w-10 h-10" fill="currentColor"><path d="M5 3h14v2H5V3zm2 4h10v2H7V7zm-2 4h14v2H5v-2zm3 4h8v2H8v-2zm-1 4h10v2H7v-2z" /></svg>
  ),
  gift: (
    <svg viewBox="0 0 24 24" className="w-10 h-10" fill="currentColor"><path d="M20 6h-2.18A3 3 0 1 0 15.5 3.5c-.5 1.5-1 3.5-2 5.5h6.5V6zM9.5 3.5A3 3 0 1 0 6.18 6H4v3h6.5c-1-2-1.5-4-2-5.5zM4 11v9h7v-6h2v6h7v-9H4z" /></svg>
  ),
  heart: (
    <svg viewBox="0 0 24 24" className="w-10 h-10" fill="currentColor"><path d="M12 21s-8-5.3-8-11a4.6 4.6 0 0 1 8-3.1A4.6 4.6 0 0 1 20 10c0 5.7-8 11-8 11z" /></svg>
  ),
  crown: (
    <svg viewBox="0 0 24 24" className="w-10 h-10" fill="currentColor"><path d="M3 7l4 4 5-6 5 6 4-4v10H3V7zm2 12h14v2H5v-2z" /></svg>
  ),
}

export function ProductArt({ product, size = 'md' }) {
  const icon = ICONS[product.icon] || ICONS.diamond
  return (
    <div className={`bg-gradient-to-br ${product.gradient} flex flex-col items-center justify-center text-white relative overflow-hidden ${size === 'lg' ? 'h-52' : size === 'sq' ? 'aspect-square w-full' : 'h-28'}`}>
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 30% 20%, white 0, transparent 40%), radial-gradient(circle at 75% 80%, white 0, transparent 35%)' }} />
      <span className="relative animate-floaty">{icon}</span>
      <span className="relative font-extrabold text-sm mt-1 drop-shadow">{product.qty}</span>
      <span className="relative text-[11px] opacity-90">{GAMES[product.game]?.nameBn}</span>
    </div>
  )
}

export function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="landing-card overflow-hidden card-hover block">
      <ProductArt product={product} size="sq" />
      <div className="px-2 py-3 text-center border-b-2 border-[#0B4ED8]">
        <p className="font-extrabold text-slate-900 uppercase text-[11px] sm:text-sm tracking-wide leading-tight">{product.name}</p>
        <p className="text-[11px] text-slate-500 mt-0.5">{product.qty}</p>
      </div>
    </Link>
  )
}

const STATUS_STYLE = {
  Pending: 'bg-amber-100 text-amber-800 border-amber-300',
  'Payment Verification': 'bg-blue-100 text-[#0B4ED8] border-blue-300',
  Processing: 'bg-sky-100 text-sky-800 border-sky-300',
  Completed: 'bg-[#16A34A] text-white border-[#16A34A]',
  Rejected: 'bg-rose-100 text-rose-700 border-rose-300',
  Cancelled: 'bg-slate-100 text-slate-600 border-slate-300',
  'Pending Verification': 'bg-amber-100 text-amber-800 border-amber-300',
  Verified: 'bg-[#16A34A] text-white border-[#16A34A]',
}
export function StatusBadge({ status }) {
  return <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full border ${STATUS_STYLE[status] || 'bg-slate-100 text-slate-600'}`}>{status}</span>
}

export function timeAgo(ts) {
  const s = Math.floor((Date.now() - ts) / 1000)
  if (s < 60) return 'এইমাত্র'
  if (s < 3600) return `${Math.floor(s / 60)} মিনিট আগে`
  if (s < 86400) return `${Math.floor(s / 3600)} ঘণ্টা আগে`
  return new Date(ts).toLocaleString('bn-BD', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
}
export function fmtDate(ts) {
  if (!ts) return '—'
  return new Date(ts).toLocaleString('bn-BD', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}
