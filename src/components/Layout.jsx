import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useAuth, adminLogout, isAdminLoggedIn } from '../lib/auth.jsx'
import { getSettings, isDemoMode, latestOrdersForHome } from '../lib/store.js'
import { fmtBDT, GAMES } from '../data/products.js'

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 shrink-0">
      <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0b4ed8] to-[#2563eb] flex items-center justify-center font-extrabold text-white text-lg shadow-md shadow-blue-200">SP</span>
      <span className="leading-none">
        <span className="block font-extrabold text-lg tracking-tight text-slate-900">SP <span className="text-[#0b4ed8]">TopUp</span></span>
        <span className="block text-[11px] text-slate-500">প্রিমিয়াম গেমিং টপ-আপ</span>
      </span>
    </Link>
  )
}

const NAV = [
  { to: '/', label: 'হোম' },
  { to: '/free-fire', label: 'UID টপ আপ' },
  { to: '/pubg', label: 'টপ আপ' },
  { to: '/track', label: 'অর্ডার ট্র্যাক' },
  { to: '/contact', label: 'যোগাযোগ' },
]

/* ---------- Header: white + solid blue Notice bar ---------- */

export function NoticeBar() {
  const [closed, setClosed] = useState(false)
  if (closed) return null
  const text = getSettings().offerBanner
  return (
    <div className="bg-[#0b4ed8] text-white">
      <div className="max-w-[1240px] mx-auto px-3 sm:px-4 py-2 flex items-center gap-3">
        <span className="bg-white text-[#0b4ed8] text-xs font-extrabold px-2.5 py-1 rounded shrink-0">Notice</span>
        <div className="overflow-hidden flex-1">
          <div className="whitespace-nowrap animate-marquee inline-block text-sm font-semibold">
            <span className="pr-16">{text}</span><span className="pr-16">{text}</span>
          </div>
        </div>
        <button onClick={() => setClosed(true)} aria-label="বন্ধ করুন" className="text-white/80 hover:text-white font-bold px-1 shrink-0">✕</button>
      </div>
    </div>
  )
}

export function Header() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const nav = useNavigate()
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-[1240px] mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-3">
        <Logo />
        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) => `px-3 py-2 rounded-lg text-sm font-semibold ${isActive ? 'text-[#0b4ed8] bg-blue-50' : 'text-slate-700 hover:text-[#0b4ed8] hover:bg-blue-50'}`}>{n.label}</NavLink>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-2">
          {user ? (
            <>
              <Link to="/my-orders" className="btn-ghost !py-2 !px-3 text-sm">আমার অর্ডার</Link>
              <Link to="/profile" className="btn-ghost !py-2 !px-3 text-sm">{user.name}</Link>
              <button onClick={() => { logout(); nav('/') }} className="text-sm text-slate-500 hover:text-slate-900 px-2">লগআউট</button>
            </>
          ) : (
            <Link to="/login" className="btn-primary !py-2 !px-5 text-sm">Login</Link>
          )}
        </div>
        <button className="md:hidden text-2xl text-slate-900 px-2" onClick={() => setOpen(!open)} aria-label="মেনু">☰</button>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-200 px-4 py-3 space-y-1 bg-white">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-slate-800 font-semibold hover:bg-blue-50">{n.label}</NavLink>
          ))}
          {user ? (
            <>
              <Link to="/my-orders" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-slate-800 font-semibold">আমার অর্ডার</Link>
              <Link to="/profile" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-slate-800 font-semibold">প্রোফাইল ({user.name})</Link>
              <button onClick={() => { logout(); setOpen(false); nav('/') }} className="block px-3 py-2 text-slate-500">লগআউট</button>
            </>
          ) : (
            <Link to="/login" onClick={() => setOpen(false)} className="btn-primary w-full mt-2">Login</Link>
          )}
        </div>
      )}
      <NoticeBar />
    </header>
  )
}

/* ---------- Footer: deep navy ---------- */

export function Footer() {
  const s = getSettings()
  return (
    <footer className="bg-[#0a2260] text-white mt-16">
      <div className="max-w-[1240px] mx-auto px-4 py-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 text-center sm:text-left">
        <div>
          <div className="flex items-center gap-2 justify-center sm:justify-start">
            <span className="w-10 h-10 rounded-xl bg-white flex items-center justify-center font-extrabold text-[#0b4ed8] text-lg">SP</span>
            <span className="font-extrabold text-lg">SP <span className="text-sky-300">TopUp</span></span>
          </div>
          <p className="text-sm text-blue-100/80 mt-3">{s.tagline}। Free Fire ডায়মন্ড ও PUBG UC — শুধু UID দিয়ে, বিকাশ ও নগদে নিরাপদ পেমেন্ট।</p>
          <p className="text-xs text-blue-100/60 mt-3">খোলার সময়: Mo–Su 00:00–23:59</p>
        </div>
        <div>
          <h4 className="font-bold mb-1">কাস্টমার সাপোর্ট</h4>
          <span className="block w-10 h-[3px] bg-[#2563eb] rounded mx-auto sm:mx-0 mb-3" />
          <ul className="space-y-2 text-sm text-blue-100/80">
            <li><Link className="hover:text-white" to="/contact">যোগাযোগ ও সাপোর্ট</Link></li>
            <li><Link className="hover:text-white" to="/track">অর্ডার ট্র্যাক করুন</Link></li>
            <li><Link className="hover:text-white" to="/free-fire">ফ্রি ফায়ার টপ আপ</Link></li>
            <li><Link className="hover:text-white" to="/pubg">PUBG UC</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-1">তথ্য</h4>
          <span className="block w-10 h-[3px] bg-[#2563eb] rounded mx-auto sm:mx-0 mb-3" />
          <ul className="space-y-2 text-sm text-blue-100/80">
            <li><Link className="hover:text-white" to="/terms">শর্তাবলী</Link></li>
            <li><Link className="hover:text-white" to="/privacy">গোপনীয়তা নীতি</Link></li>
            <li><Link className="hover:text-white" to="/refund">রিফান্ড নীতি</Link></li>
            <li><Link className="hover:text-white" to="/admin">অ্যাডমিন</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-1">যোগাযোগ থাকুন</h4>
          <span className="block w-10 h-[3px] bg-[#2563eb] rounded mx-auto sm:mx-0 mb-3" />
          <p className="text-sm text-blue-100/80">ইমেইল: {s.supportEmail}</p>
          <p className="text-sm text-blue-100/80 mt-1">ফোন: {s.supportPhone}</p>
          <p className="text-sm text-blue-100/80 mt-3">পেমেন্ট: <span className="text-pink-300 font-semibold">bKash</span> ও <span className="text-orange-300 font-semibold">Nagad</span></p>
          <p className="text-xs text-blue-100/60 mt-3">{s.deliveryNote}</p>
          {isAdminLoggedIn() && <button onClick={() => { adminLogout(); window.location.href = '/' }} className="text-xs text-blue-200 underline mt-3">অ্যাডমিন লগআউট</button>}
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-blue-100/60 px-4">
        © {new Date().getFullYear()} SP TopUp — সর্বস্বত্ব সংরক্ষিত। SP TopUp Garena বা PUBG-এর অফিসিয়াল পার্টনার নয়; Free Fire ও PUBG Mobile সংশ্লিষ্ট কোম্পানির ট্রেডমার্ক।
      </div>
    </footer>
  )
}

export function FloatingSupport() {
  return (
    <Link to="/contact" className="fixed bottom-5 right-5 z-50 flex flex-col items-center gap-1 group" aria-label="সাপোর্ট">
      <span className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center text-2xl font-bold shadow-lg shadow-red-600/40 group-hover:bg-red-500">?</span>
      <span className="text-[11px] font-bold text-slate-700 bg-white border border-slate-200 rounded-full px-2 py-0.5 shadow">Support</span>
    </Link>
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

export function PageHero({ badge, title, sub, chips = [], gold = false, children }) {
  return (
    <section className={`landing-hero ${gold ? 'landing-hero-gold' : ''}`}>
      <div className="relative">
        {badge && <span className="eyebrow">{badge}</span>}
        <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight text-white mt-3">{title}</h1>
        {sub && <p className="text-blue-50 mt-3 text-base sm:text-lg max-w-2xl mx-auto">{sub}</p>}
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
        {link && <Link to={link} className="inline-block mt-2 text-sm font-bold text-[#0b4ed8] hover:underline">{linkLabel} →</Link>}
      </div>
    )
  }
  return (
    <div className="flex items-end justify-between gap-3">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">{title}</h2>
        {sub && <p className="text-sm text-slate-500 mt-1">{sub}</p>}
      </div>
      {link && <Link to={link} className="text-sm font-bold text-[#0b4ed8] hover:underline shrink-0">{linkLabel} →</Link>}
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
            <span className="w-10 h-10 rounded-full bg-[#0b4ed8] flex items-center justify-center font-extrabold text-white">{n}</span>
            <p className="font-bold text-slate-900 mt-3">{t}</p>
            <p className="text-sm text-slate-500 mt-1">{d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function SupportPills() {
  return (
    <section className="grid grid-cols-3 gap-2 sm:gap-3 mt-6">
      {[
        ['WhatsApp সাপোর্ট', '/contact'],
        ['Telegram চ্যানেল', '/contact'],
        ['সাপোর্ট গ্রুপ', '/contact'],
      ].map(([label, to]) => (
        <Link key={label} to={to} className="bg-[#0b4ed8] hover:bg-[#2563eb] text-white text-center text-xs sm:text-sm font-bold rounded-xl px-2 py-3 shadow-sm">{label}</Link>
      ))}
    </section>
  )
}

export function PremiumSection() {
  return (
    <section className="mt-10">
      <SectionHeader centre title="PREMIUM CUSTOMER" sub="প্রিমিয়াম গ্রাহকদের জন্য অগ্রাধিকার সুবিধা" />
      <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 mt-6 max-w-3xl mx-auto">
        {[
          { to: '/free-fire', grad: 'from-amber-500 to-orange-600', icon: 'crown', title: 'অগ্রাধিকার ডেলিভারি', sub: 'প্রিমিয়াম অর্ডার আগে ডেলিভারি হয়' },
          { to: '/contact', grad: 'from-[#0b4ed8] to-[#2563eb]', icon: 'gift', title: '২৪/৭ প্রিমিয়াম সাপোর্ট', sub: 'যেকোনো সমস্যায় দ্রুত উত্তর' },
        ].map((c) => (
          <Link key={c.title} to={c.to} className="landing-card overflow-hidden card-hover block">
            <div className={`tile-art bg-gradient-to-br ${c.grad}`}>
              <span className="relative animate-floaty">{ICONS[c.icon]}</span>
            </div>
            <div className="px-3 py-3 text-center border-b-2 border-[#2563eb]">
              <p className="font-extrabold text-slate-900 uppercase text-sm tracking-wide">{c.title}</p>
              <p className="text-xs text-slate-500 mt-0.5">{c.sub}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export function SupportCTA() {
  const s = getSettings()
  return (
    <section className="mt-10 rounded-xl bg-[#0b4ed8] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
      <div>
        <h3 className="text-xl font-extrabold text-white">কোনো সমস্যা বা প্রশ্ন আছে?</h3>
        <p className="text-blue-100 text-sm mt-1">আমাদের সাপোর্ট টিম ২৪ ঘণ্টা আপনার পাশে আছে। {s.supportHours}</p>
      </div>
      <Link to="/contact" className="bg-white text-[#0b4ed8] font-bold px-5 py-2.5 rounded-xl shrink-0">সাপোর্টে যোগাযোগ করুন</Link>
    </section>
  )
}

export function Avatar({ name }) {
  const ch = (name || 'গ্রাহক').trim().charAt(0).toUpperCase()
  return <span className="avatar-circle" aria-hidden="true">{ch}</span>
}

export function LatestOrders({ limit = 6, title = 'সাম্প্রতিক অর্ডার' }) {
  const [orders, setOrders] = useState([])
  useEffect(() => { setOrders(latestOrdersForHome()) }, [])
  const list = orders.slice(0, limit)
  return (
    <section className="mt-10">
      <div className="section-centre">
        <h2>{title}</h2>
        <p className="text-xs text-slate-500 mt-2">সর্বশেষ আপডেট: এইমাত্র · সাম্প্রতিক {list.length}টি অর্ডার দেখানো হচ্ছে{isDemoMode() ? ' — ডেমো মোডে নমুনা ডেটা দেখানো হচ্ছে।' : ' — আসল অর্ডার থেকে।'}</p>
      </div>
      {isDemoMode() && <p className="text-center mt-2"><span className="text-xs bg-amber-100 text-amber-800 border border-amber-300 px-2 py-1 rounded-full font-bold">নমুনা অর্ডার</span></p>}
      <div className="landing-card divide-y divide-slate-100 mt-5 overflow-hidden">
        {list.length === 0 && <p className="p-6 text-slate-500 text-sm text-center">এখনো কোনো অর্ডার নেই।</p>}
        {list.map((o) => (
          <div key={o.id} className="flex items-center gap-3 px-4 py-3">
            <Avatar name={o.name} />
            <div className="min-w-0 flex-1">
              <p className="font-bold text-slate-900 truncate">{o.name || 'গ্রাহক'} <span className="text-slate-500 font-normal">— {o.productName}</span></p>
              <p className="text-xs text-slate-500">{o.id} · {timeAgo(o.createdAt)}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="font-extrabold text-[#f97316]">{o.amount}৳</p>
              <StatusBadge status={o.status} />
            </div>
          </div>
        ))}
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
  'level-up': { gradient: 'from-emerald-500 to-teal-600', icon: 'level' },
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
      <div className="px-2 py-2.5 text-center border-b-2 border-[#2563eb]">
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
    <div className="grid grid-cols-3 gap-2 sm:gap-4">
      {tiles.map((t) => {
        const meta = CATEGORY_META[t.cat] || { gradient: 'from-[#0b4ed8] to-[#2563eb]', icon: 'diamond' }
        const to = t.cat === 'all' ? base : `${base}?cat=${t.cat}`
        return <CategoryTile key={t.title} to={to} title={t.title} sub={t.sub} gradient={meta.gradient} icon={meta.icon} />
      })}
    </div>
  )
}

/* ---------- Product art / cards ---------- */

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
    <div className="landing-card overflow-hidden card-hover flex flex-col">
      <Link to={`/product/${product.id}`} className="block relative">
        <ProductArt product={product} />
        {product.badge && <span className="absolute top-2 left-2 bg-amber-500 text-black text-[11px] font-bold px-2 py-0.5 rounded-full">{product.badge}</span>}
        {discount > 0 && <span className="absolute top-2 right-2 bg-rose-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-full">-{discount}%</span>}
        {!product.inStock && <span className="absolute inset-0 bg-black/60 flex items-center justify-center font-bold text-white">স্টক শেষ</span>}
      </Link>
      <div className="p-3 sm:p-4 flex flex-col flex-1">
        <Link to={`/product/${product.id}`} className="font-bold text-slate-900 hover:text-[#0b4ed8] leading-snug text-sm sm:text-base">{product.name}</Link>
        <p className="hidden sm:block text-xs text-slate-500 mt-1 line-clamp-2 flex-1">{product.desc}</p>
        <div className="flex items-end gap-2 mt-2 sm:mt-3">
          <span className="text-base sm:text-lg font-extrabold text-[#f97316]">{fmtBDT(product.price)}</span>
          {product.oldPrice && <span className="hidden sm:inline text-sm text-slate-400 line-through">{fmtBDT(product.oldPrice)}</span>}
        </div>
        <Link to={`/product/${product.id}`} className="btn-primary w-full mt-3 !py-2 text-sm">
          {product.inStock ? 'এখনই কিনুন' : 'স্টক শেষ'}
        </Link>
      </div>
    </div>
  )
}

const STATUS_STYLE = {
  Pending: 'bg-amber-100 text-amber-800 border-amber-300',
  'Payment Verification': 'bg-sky-100 text-sky-800 border-sky-300',
  Processing: 'bg-blue-100 text-blue-800 border-blue-300',
  Completed: 'bg-emerald-100 text-emerald-700 border-emerald-300',
  Rejected: 'bg-rose-100 text-rose-700 border-rose-300',
  Cancelled: 'bg-slate-100 text-slate-600 border-slate-300',
  'Pending Verification': 'bg-amber-100 text-amber-800 border-amber-300',
  Verified: 'bg-emerald-100 text-emerald-700 border-emerald-300',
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
