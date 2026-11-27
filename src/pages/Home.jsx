import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getProducts, getSettings, latestOrdersForHome, isDemoMode } from '../lib/store.js'
import { ProductCard, StatusBadge, DemoBanner, timeAgo } from '../components/Layout.jsx'
import { GAMES } from '../data/products.js'

export default function Home() {
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const s = getSettings()
  useEffect(() => { setProducts(getProducts()); setOrders(latestOrdersForHome()); document.title = 'SP TopUp — ফ্রি ফায়ার ডায়মন্ড ও PUBG UC টপ আপ' }, [])

  const ff = products.filter((p) => p.game === 'ff' && p.featured).slice(0, 8)
  const pubg = products.filter((p) => p.game === 'pubg' && p.featured).slice(0, 4)
  const popular = products.filter((p) => p.featured).slice(0, 8)

  return (
    <div>
      <DemoBanner />
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-900/60 via-[#0a0f1e] to-[#0a0f1e] border border-violet-500/20 px-5 py-10 sm:px-10 sm:py-14">
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-violet-600/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-10 w-72 h-72 bg-amber-500/20 rounded-full blur-3xl" />
        <div className="relative max-w-2xl">
          <span className="inline-block bg-violet-600/20 border border-violet-500/40 text-violet-200 text-xs font-bold px-3 py-1 rounded-full">বাংলাদেশের প্রিমিয়াম টপ-আপ সার্ভিস</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight text-white mt-4">{s.heroTitle.split(' ').slice(0, 4).join(' ')} <span className="grad-text">{s.heroTitle.split(' ').slice(4).join(' ')}</span></h1>
          <p className="text-slate-300 mt-4 text-base sm:text-lg">{s.heroSubtitle}</p>
          <div className="flex flex-wrap gap-3 mt-6">
            <Link to="/free-fire" className="btn-primary">ফ্রি ফায়ার টপ আপ করুন</Link>
            <Link to="/pubg" className="btn-ghost">PUBG UC দেখুন</Link>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6 text-sm text-slate-300">
            <span>✓ শুধু UID — পাসওয়ার্ড লাগে না</span>
            <span>✓ ৫–৩০ মিনিটে ডেলিভারি</span>
            <span>✓ bKash / Nagad</span>
            <span>✓ ২৪/৭ সাপোর্ট</span>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
        {[
          ['শুধু UID দরকার', 'আপনার গেম অ্যাকাউন্টের পাসওয়ার্ড কখনো চাওয়া হয় না।'],
          ['দ্রুত ডেলিভারি', 'পেমেন্ট ভেরিফাই হলেই ৫–৩০ মিনিটে ডেলিভারি।'],
          ['নিরাপদ পেমেন্ট', 'bKash ও Nagad Send Money — ম্যানুয়াল ভেরিফিকেশন।'],
          ['২৪/৭ সাপোর্ট', 'যেকোনো সমস্যায় যোগাযোগ পেজ থেকে মেসেজ করুন।'],
        ].map(([t, d]) => (
          <div key={t} className="glass rounded-2xl p-4">
            <p className="font-bold text-white">{t}</p>
            <p className="text-xs text-slate-400 mt-1">{d}</p>
          </div>
        ))}
      </section>

      {/* Game categories */}
      <section className="mt-10">
        <h2 className="text-2xl font-extrabold text-white">গেম ক্যাটাগরি</h2>
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          {Object.values(GAMES).map((g) => (
            <Link key={g.id} to={g.id === 'ff' ? '/free-fire' : '/pubg'} className={`rounded-2xl bg-gradient-to-br ${g.gradient} p-6 card-hover block`}>
              <p className="text-2xl font-extrabold text-white">{g.nameBn}</p>
              <p className="text-white/85 text-sm">{g.name} — {g.tagline}</p>
              <span className="inline-block mt-4 bg-white text-slate-900 text-sm font-bold px-4 py-2 rounded-lg">প্যাকেজ দেখুন →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* FF packages */}
      <Section title="ফ্রি ফায়ার ডায়মন্ড প্যাকেজ" sub="সবচেয়ে জনপ্রিয় ডায়মন্ড ও মেম্বারশিপ প্যাক" link="/free-fire" linkLabel="সব প্যাকেজ দেখুন">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {ff.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </Section>

      {/* PUBG */}
      <Section title="PUBG Mobile UC" sub="UC ও রয়্যাল পাস — Character ID দিয়ে টপ আপ" link="/pubg" linkLabel="সব UC দেখুন">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {pubg.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </Section>

      {/* Popular */}
      <Section title="জনপ্রিয় প্যাকেজ" sub="গ্রাহকদের সবচেয়ে বেশি কেনা প্যাকেজগুলো" link="/free-fire" linkLabel="আরও দেখুন">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {popular.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </Section>

      {/* How to */}
      <section className="mt-10">
        <h2 className="text-2xl font-extrabold text-white">কীভাবে টপ আপ করবেন?</h2>
        <div className="grid sm:grid-cols-3 gap-4 mt-4">
          {[
            ['১', 'প্যাকেজ বেছে নিন', 'পছন্দের ডায়মন্ড বা UC প্যাকেজটি সিলেক্ট করুন।'],
            ['২', 'UID ও পেমেন্ট দিন', 'আপনার Player UID ও মোবাইল নম্বর দিন, bKash/Nagad দিয়ে পেমেন্ট করে Transaction ID জমা দিন।'],
            ['৩', 'ডেলিভারি পান', 'পেমেন্ট ভেরিফাই হলেই ৫–৩০ মিনিটে আপনার অ্যাকাউন্টে ডায়মন্ড/UC পৌঁছে যাবে।'],
          ].map(([n, t, d]) => (
            <div key={n} className="glass rounded-2xl p-5">
              <span className="w-10 h-10 rounded-full grad-btn flex items-center justify-center font-extrabold text-white">{n}</span>
              <p className="font-bold text-white mt-3">{t}</p>
              <p className="text-sm text-slate-400 mt-1">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Latest orders */}
      <section className="mt-10">
        <div className="flex items-baseline justify-between">
          <h2 className="text-2xl font-extrabold text-white">সাম্প্রতিক অর্ডার</h2>
          {isDemoMode() && <span className="text-xs bg-amber-500/15 text-amber-300 border border-amber-500/40 px-2 py-1 rounded-full">নমুনা অর্ডার</span>}
        </div>
        <p className="text-xs text-slate-500 mt-1">সর্বশেষ সম্পন্ন অর্ডারগুলো — {isDemoMode() ? 'ডেমো মোডে নমুনা ডেটা দেখানো হচ্ছে।' : 'আসল অর্ডার থেকে।'}</p>
        <div className="glass rounded-2xl divide-y divide-white/5 mt-4">
          {orders.map((o) => (
            <div key={o.id} className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="min-w-0">
                <p className="font-semibold text-white truncate">{o.name || 'গ্রাহক'} <span className="text-slate-500 font-normal">— {o.productName}</span></p>
                <p className="text-xs text-slate-500">{o.id} · {timeAgo(o.createdAt)}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-bold text-amber-400">{o.amount}৳</p>
                <StatusBadge status={o.status} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Support CTA */}
      <section className="mt-10 rounded-2xl bg-gradient-to-r from-violet-700 to-fuchsia-600 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-extrabold text-white">কোনো সমস্যা বা প্রশ্ন আছে?</h3>
          <p className="text-white/85 text-sm mt-1">আমাদের সাপোর্ট টিম ২৪ ঘণ্টা আপনার পাশে আছে। {s.supportHours}</p>
        </div>
        <Link to="/contact" className="bg-white text-slate-900 font-bold px-5 py-2.5 rounded-xl shrink-0">সাপোর্টে যোগাযোগ করুন</Link>
      </section>
    </div>
  )
}

export function Section({ title, sub, link, linkLabel, children }) {
  return (
    <section className="mt-10">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold text-white">{title}</h2>
          {sub && <p className="text-sm text-slate-400 mt-1">{sub}</p>}
        </div>
        {link && <Link to={link} className="text-sm font-bold text-violet-300 hover:text-violet-200 shrink-0">{linkLabel} →</Link>}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  )
}
