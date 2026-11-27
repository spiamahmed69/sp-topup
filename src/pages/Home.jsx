import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getProducts, getSettings } from '../lib/store.js'
import { ProductCard, DemoBanner, PageHero, SectionHeader, CategoryTileGrid, LatestOrders, HowItWorks, TrustStrip, SupportCTA, SupportPills, PremiumSection } from '../components/Layout.jsx'
import { GAMES } from '../data/products.js'

export default function Home() {
  const [products, setProducts] = useState([])
  const s = getSettings()
  useEffect(() => { setProducts(getProducts()); document.title = 'SP TopUp — ফ্রি ফায়ার ডায়মন্ড ও PUBG UC টপ আপ' }, [])

  const ff = products.filter((p) => p.game === 'ff' && p.featured).slice(0, 8)
  const pubg = products.filter((p) => p.game === 'pubg' && p.featured).slice(0, 4)
  const popular = products.filter((p) => p.featured).slice(0, 8)

  return (
    <div>
      <DemoBanner />
      {/* Hero banner — centred headline */}
      <PageHero
        badge="বাংলাদেশের প্রিমিয়াম টপ-আপ সার্ভিস"
        title={<>{s.heroTitle.split(' ').slice(0, 4).join(' ')} <span className="text-amber-300">{s.heroTitle.split(' ').slice(4).join(' ')}</span></>}
        sub={s.heroSubtitle}
        chips={['শুধু UID — পাসওয়ার্ড লাগে না', '৫–৩০ মিনিটে ডেলিভারি', 'bKash / Nagad', '২৪/৭ সাপোর্ট']}
      >
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          <Link to="/free-fire" className="bg-white text-[#0b4ed8] font-bold px-5 py-2.5 rounded-xl">ফ্রি ফায়ার টপ আপ করুন</Link>
          <Link to="/pubg" className="border border-white/60 text-white font-bold px-5 py-2.5 rounded-xl">PUBG UC দেখুন</Link>
        </div>
      </PageHero>

      <SupportPills />
      <PremiumSection />
      <TrustStrip />

      {/* Free Fire categories — 8 tiles, 3 columns */}
      <section className="mt-10">
        <SectionHeader centre title="FREE FIRE TOPUP" sub="UID দিয়ে টপ আপ — ক্যাটাগরি বেছে নিন" link="/free-fire" linkLabel="সব প্যাকেজ দেখুন" />
        <div className="mt-6"><CategoryTileGrid game="ff" /></div>
      </section>

      {/* Game categories */}
      <section className="mt-10">
        <SectionHeader centre title="গেম ক্যাটাগরি" sub="আপনার গেম বেছে নিন" />
        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          {Object.values(GAMES).map((g) => (
            <Link key={g.id} to={g.id === 'ff' ? '/free-fire' : '/pubg'} className={`rounded-xl bg-gradient-to-br ${g.gradient} p-6 card-hover block`}>
              <p className="text-2xl font-extrabold text-white">{g.nameBn}</p>
              <p className="text-white/85 text-sm">{g.name} — {g.tagline}</p>
              <span className="inline-block mt-4 bg-white text-slate-900 text-sm font-bold px-4 py-2 rounded-lg">প্যাকেজ দেখুন →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* FF packages */}
      <Section title="ফ্রি ফায়ার ডায়মন্ড প্যাকেজ" sub="সবচেয়ে জনপ্রিয় ডায়মন্ড ও মেম্বারশিপ প্যাক" link="/free-fire" linkLabel="সব প্যাকেজ দেখুন">
        <div className="grid grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4">
          {ff.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </Section>

      {/* PUBG */}
      <Section title="PUBG Mobile UC" sub="UC ও রয়্যাল পাস — Character ID দিয়ে টপ আপ" link="/pubg" linkLabel="সব UC দেখুন">
        <div className="grid grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4">
          {pubg.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </Section>

      {/* Popular */}
      <Section title="জনপ্রিয় প্যাকেজ" sub="গ্রাহকদের সবচেয়ে বেশি কেনা প্যাকেজগুলো" link="/free-fire" linkLabel="আরও দেখুন">
        <div className="grid grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4">
          {popular.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </Section>

      <HowItWorks />
      <LatestOrders limit={6} />
      <SupportCTA />
    </div>
  )
}

export function Section({ title, sub, link, linkLabel, children }) {
  return (
    <section className="mt-10">
      <SectionHeader centre title={title} sub={sub} link={link} linkLabel={linkLabel} />
      <div className="mt-6">{children}</div>
    </section>
  )
}
