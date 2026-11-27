import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getProducts, getSettings } from '../lib/store.js'
import { DemoBanner, PageHero, SectionHeader, ProductCard, LatestOrders, SupportPills, PremiumSection, SupportCTA } from '../components/Layout.jsx'

export default function Home() {
  const [products, setProducts] = useState([])
  const s = getSettings()
  useEffect(() => { setProducts(getProducts()); document.title = 'SP TopUp — ফ্রি ফায়ার ডায়মন্ড ও PUBG UC টপ আপ' }, [])

  const ff = products.filter((p) => p.game === 'ff').slice(0, 8)
  const pubg = products.filter((p) => p.game === 'pubg').slice(0, 8)

  return (
    <div>
      <DemoBanner />
      {/* 1. Large hero banner — SP's own blue gradient art */}
      <PageHero
        large
        badge="বাংলাদেশের প্রিমিয়াম টপ-আপ সার্ভিস"
        title={<>{s.heroTitle.split(' ').slice(0, 4).join(' ')} <span className="text-blue-200">{s.heroTitle.split(' ').slice(4).join(' ')}</span></>}
        sub={s.heroSubtitle}
        chips={['শুধু UID — পাসওয়ার্ড লাগে না', '৫–৩০ মিনিটে ডেলিভারি', 'bKash / Nagad', '২৪/৭ সাপোর্ট']}
      >
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          <Link to="/free-fire" className="pill-cta">ফ্রি ফায়ার টপ আপ করুন</Link>
          <Link to="/pubg" className="bg-white text-[#0B4ED8] font-bold px-5 py-3 rounded-full shadow">PUBG UC দেখুন</Link>
        </div>
      </PageHero>

      {/* 2. Three pill gradient support buttons */}
      <SupportPills />

      {/* 3. Premium Customer — 2 large square cards */}
      <PremiumSection />

      {/* 4. Free Fire Topup — square image cards, 4 per row */}
      <section className="mt-10">
        <SectionHeader centre title="Free Fire Topup" sub="ডায়মন্ড, উইকলি/মান্থলি মেম্বারশিপ ও লাইক সার্ভিস — BD সার্ভার, UID দিয়ে টপ আপ" link="/free-fire" linkLabel="সব প্যাকেজ দেখুন" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 mt-6">
          {ff.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* 5. PUBG Topup — same card style */}
      <section className="mt-10">
        <SectionHeader centre title="PUBG Topup" sub="UC প্যাকেজ ও রয়্যাল পাস — Character ID দিয়ে টপ আপ" link="/pubg" linkLabel="সব প্যাকেজ দেখুন" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 mt-6">
          {pubg.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* 6. Wide Telegram-join banner */}
      <SupportCTA />

      {/* 7. Latest Orders */}
      <LatestOrders limit={10} />
    </div>
  )
}

export function Section({ title, sub, link, linkLabel, children }) {
  return (
    <section className="mt-10">
      <SectionHeader title={title} sub={sub} link={link} linkLabel={linkLabel} />
      <div className="mt-6">{children}</div>
    </section>
  )
}
