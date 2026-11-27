import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth, adminLogout, isAdminLoggedIn } from '../lib/auth.jsx'
import { getSettings, isDemoMode } from '../lib/store.js'
import { fmtBDT, GAMES } from '../data/products.js'

export function Logo({ size = 'md' }) {
  return (
    <Link to="/" className="flex items-center gap-2 shrink-0">
      <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-500 flex items-center justify-center font-extrabold text-white text-lg shadow-lg shadow-violet-900/50">SP</span>
      <span className="leading-none">
        <span className="block font-extrabold text-lg tracking-tight text-white">SP <span className="grad-text">TopUp</span></span>
        <span className="block text-[11px] text-slate-400">প্রিমিয়াম গেমিং টপ-আপ</span>
      </span>
    </Link>
  )
}

const NAV = [
  { to: '/', label: 'হোম' },
  { to: '/free-fire', label: 'ফ্রি ফায়ার' },
  { to: '/pubg', label: 'PUBG' },
  { to: '/track', label: 'অর্ডার ট্র্যাক' },
  { to: '/contact', label: 'যোগাযোগ' },
]

export function Header() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const nav = useNavigate()
  return (
    <header className="sticky top-0 z-50 bg-[#0a0f1e]/90 backdrop-blur border-b border-white/10">
      <div className="bg-gradient-to-r from-violet-700 via-fuchsia-600 to-amber-500 text-white text-center text-xs sm:text-sm font-semibold py-1.5 px-3">
        {getSettings().offerBanner}
      </div>
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
        <Logo />
        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) => `px-3 py-2 rounded-lg text-sm font-semibold ${isActive ? 'text-white bg-white/10' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}>{n.label}</NavLink>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-2">
          {user ? (
            <>
              <Link to="/my-orders" className="btn-ghost !py-2 !px-3 text-sm">আমার অর্ডার</Link>
              <Link to="/profile" className="btn-ghost !py-2 !px-3 text-sm">{user.name}</Link>
              <button onClick={() => { logout(); nav('/') }} className="text-sm text-slate-400 hover:text-white px-2">লগআউট</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost !py-2 !px-3 text-sm">লগইন</Link>
              <Link to="/register" className="btn-primary !py-2 !px-4 text-sm">রেজিস্টার</Link>
            </>
          )}
        </div>
        <button className="md:hidden text-2xl text-white px-2" onClick={() => setOpen(!open)} aria-label="মেনু">☰</button>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/10 px-4 py-3 space-y-1 bg-[#0a0f1e]">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-slate-200 font-semibold hover:bg-white/5">{n.label}</NavLink>
          ))}
          {user ? (
            <>
              <Link to="/my-orders" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-slate-200 font-semibold">আমার অর্ডার</Link>
              <Link to="/profile" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-slate-200 font-semibold">প্রোফাইল ({user.name})</Link>
              <button onClick={() => { logout(); setOpen(false); nav('/') }} className="block px-3 py-2 text-slate-400">লগআউট</button>
            </>
          ) : (
            <div className="flex gap-2 pt-2">
              <Link to="/login" onClick={() => setOpen(false)} className="btn-ghost flex-1">লগইন</Link>
              <Link to="/register" onClick={() => setOpen(false)} className="btn-primary flex-1">রেজিস্টার</Link>
            </div>
          )}
        </div>
      )}
    </header>
  )
}

export function Footer() {
  const s = getSettings()
  return (
    <footer className="border-t border-white/10 bg-[#070b16] mt-16">
      <div className="max-w-7xl mx-auto px-4 py-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="text-sm text-slate-400 mt-3">{s.tagline}। Free Fire ডায়মন্ড ও PUBG UC — শুধু UID দিয়ে, বিকাশ ও নগদে নিরাপদ পেমেন্ট।</p>
          <p className="text-xs text-slate-500 mt-3">সাপোর্ট সময়: {s.supportHours}</p>
        </div>
        <div>
          <h4 className="font-bold text-white mb-3">দ্রুত লিংক</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link className="hover:text-white" to="/free-fire">ফ্রি ফায়ার টপ আপ</Link></li>
            <li><Link className="hover:text-white" to="/pubg">PUBG UC</Link></li>
            <li><Link className="hover:text-white" to="/track">অর্ডার ট্র্যাক করুন</Link></li>
            <li><Link className="hover:text-white" to="/contact">যোগাযোগ ও সাপোর্ট</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white mb-3">নীতিমালা</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link className="hover:text-white" to="/terms">শর্তাবলী</Link></li>
            <li><Link className="hover:text-white" to="/privacy">গোপনীয়তা নীতি</Link></li>
            <li><Link className="hover:text-white" to="/refund">রিফান্ড নীতি</Link></li>
            <li><Link className="hover:text-white" to="/admin">অ্যাডমিন</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white mb-3">যোগাযোগ</h4>
          <p className="text-sm text-slate-400">ইমেইল: {s.supportEmail}</p>
          <p className="text-sm text-slate-400 mt-1">ফোন: {s.supportPhone}</p>
          <p className="text-sm text-slate-400 mt-3">পেমেন্ট: <span className="text-pink-400 font-semibold">bKash</span> ও <span className="text-orange-400 font-semibold">Nagad</span></p>
          {isAdminLoggedIn() && <button onClick={() => { adminLogout(); window.location.href = '/' }} className="text-xs text-slate-500 underline mt-3">অ্যাডমিন লগআউট</button>}
        </div>
      </div>
      <div className="border-t border-white/5 py-4 text-center text-xs text-slate-500 px-4">
        © {new Date().getFullYear()} SP TopUp — সর্বস্বত্ব সংরক্ষিত। SP TopUp Garena বা PUBG-এর অফিসিয়াল পার্টনার নয়; Free Fire ও PUBG Mobile সংশ্লিষ্ট কোম্পানির ট্রেডমার্ক।
      </div>
    </footer>
  )
}

export function DemoBanner() {
  if (!isDemoMode()) return null
  return (
    <div className="bg-amber-500/15 border border-amber-500/40 text-amber-200 text-xs sm:text-sm rounded-xl px-4 py-2.5 mb-4">
      ডেমো মোড: Firebase এখনো কনফিগার করা হয়নি — অর্ডার ও অ্যাকাউন্ট এই ব্রাউজারের localStorage-এ সংরক্ষিত হচ্ছে। আসল ডেটার জন্য README-এর Firebase সেটআপ ধাপ দেখুন।
    </div>
  )
}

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
    <div className={`bg-gradient-to-br ${product.gradient} flex flex-col items-center justify-center text-white relative overflow-hidden ${size === 'lg' ? 'h-52' : 'h-28'}`}>
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 30% 20%, white 0, transparent 40%), radial-gradient(circle at 75% 80%, white 0, transparent 35%)' }} />
      <span className="relative animate-floaty">{icon}</span>
      <span className="relative font-extrabold text-sm mt-1 drop-shadow">{product.qty}</span>
      <span className="relative text-[11px] opacity-90">{GAMES[product.game]?.nameBn}</span>
    </div>
  )
}

export function ProductCard({ product }) {
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0
  return (
    <div className="glass rounded-2xl overflow-hidden card-hover flex flex-col">
      <Link to={`/product/${product.id}`} className="block relative">
        <ProductArt product={product} />
        {product.badge && <span className="absolute top-2 left-2 bg-amber-500 text-black text-[11px] font-bold px-2 py-0.5 rounded-full">{product.badge}</span>}
        {discount > 0 && <span className="absolute top-2 right-2 bg-rose-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-full">-{discount}%</span>}
        {!product.inStock && <span className="absolute inset-0 bg-black/60 flex items-center justify-center font-bold">স্টক শেষ</span>}
      </Link>
      <div className="p-3 sm:p-4 flex flex-col flex-1">
        <Link to={`/product/${product.id}`} className="font-bold text-white hover:text-violet-300 leading-snug">{product.name}</Link>
        <p className="text-xs text-slate-400 mt-1 line-clamp-2 flex-1">{product.desc}</p>
        <div className="flex items-end gap-2 mt-3">
          <span className="text-lg font-extrabold text-amber-400">{fmtBDT(product.price)}</span>
          {product.oldPrice && <span className="text-sm text-slate-500 line-through">{fmtBDT(product.oldPrice)}</span>}
        </div>
        <Link to={`/product/${product.id}`} className="btn-primary w-full mt-3 !py-2 text-sm">
          {product.inStock ? 'এখনই কিনুন' : 'স্টক শেষ'}
        </Link>
      </div>
    </div>
  )
}

const STATUS_STYLE = {
  Pending: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  'Payment Verification': 'bg-sky-500/15 text-sky-300 border-sky-500/40',
  Processing: 'bg-violet-500/15 text-violet-300 border-violet-500/40',
  Completed: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  Rejected: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
  Cancelled: 'bg-slate-500/15 text-slate-300 border-slate-500/40',
  'Pending Verification': 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  Verified: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
}
export function StatusBadge({ status }) {
  return <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full border ${STATUS_STYLE[status] || 'bg-slate-500/15 text-slate-300'}`}>{status}</span>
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
