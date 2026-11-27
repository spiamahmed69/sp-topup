import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getProductById, getProducts, getSettings } from '../lib/store.js'
import { ProductCard, DemoBanner, PageHero, SectionHeader, LatestOrders, StepCard } from '../components/Layout.jsx'
import { fmtBDT, GAMES } from '../data/products.js'
import { validateUID, validateMobile } from '../lib/price.js'

export default function ProductDetail() {
  const { id } = useParams()
  const nav = useNavigate()
  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [allGame, setAllGame] = useState([])
  const [uid, setUid] = useState('')
  const [mobile, setMobile] = useState('')
  const [method, setMethod] = useState('bkash')
  const [err, setErr] = useState('')
  const settings = getSettings()
  const methods = Object.entries(settings.payments).filter(([, v]) => v.enabled)
  useEffect(() => {
    const p = getProductById(id)
    setProduct(p || null)
    if (p) {
      document.title = `${p.name} | SP TopUp`
      const same = getProducts().filter((x) => x.game === p.game)
      setAllGame(same)
      setRelated(same.filter((x) => x.id !== p.id).slice(0, 4))
    }
  }, [id])

  if (!product) {
    return (
      <div>
        <DemoBanner />
        <PageHero badge="প্যাকেজ পাওয়া যায়নি" title="প্যাকেজটি পাওয়া যায়নি" sub="লিংকটি ভুল হতে পারে বা প্যাকেজটি সরিয়ে নেওয়া হয়েছে।" />
        <div className="text-center mt-6"><Link to="/" className="btn-primary inline-flex">হোমে ফিরুন</Link></div>
      </div>
    )
  }
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0
  const game = GAMES[product.game]
  const grid = [product, ...allGame.filter((x) => x.id !== product.id)].slice(0, 9)

  function buyNow(e) {
    e.preventDefault()
    if (!validateUID(uid)) return setErr('সঠিক Player UID দিন (৬–১২ সংখ্যা)।')
    if (!validateMobile(mobile)) return setErr('সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX, ১১ সংখ্যা)।')
    setErr('')
    nav(`/checkout?product=${product.id}&uid=${uid.trim()}&mobile=${mobile.trim()}&method=${method}`)
  }

  return (
    <div>
      <DemoBanner />
      <PageHero
        badge={`${game.nameBn} — ${game.name}`}
        title={product.name}
        sub={`${product.qty} · ${game.name} — ${product.desc}`}
        chips={['শুধু UID দিয়েই ডেলিভারি', '৫–৩০ মিনিটে ডেলিভারি', 'bKash / Nagad']}
      >
        <div className="flex items-center justify-center gap-3 mt-5">
          <span className="text-3xl font-extrabold text-amber-300">{fmtBDT(product.price)}</span>
          {product.oldPrice && <span className="text-lg text-blue-100 line-through">{fmtBDT(product.oldPrice)}</span>}
          {discount > 0 && <span className="bg-rose-600 text-white text-xs font-bold px-2 py-1 rounded-full">-{discount}% ছাড়</span>}
          {product.badge && <span className="bg-amber-400 text-black text-xs font-bold px-2 py-1 rounded-full">{product.badge}</span>}
        </div>
      </PageHero>

      <form onSubmit={buyNow} className="max-w-3xl mx-auto">
        {/* Step 1 — Select Recharge */}
        <StepCard n={1} title="Select Recharge — প্যাকেজ বেছে নিন">
          <div className="grid grid-cols-3 gap-2">
            {grid.map((p) => (
              <button key={p.id} type="button" onClick={() => { if (p.id !== product.id) nav(`/product/${p.id}`) }} className={`pkg-btn ${p.id === product.id ? 'pkg-btn-selected' : ''}`}>
                <span className="pkg-btn-name truncate">{p.name}</span>
                <span className="pkg-btn-price">{fmtBDT(p.price)}</span>
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-500 mt-3">দামটি শুরু-দাম; চূড়ান্ত দাম চেকআউটে সার্ভার থেকে যাচাই করা হয়।</p>
        </StepCard>

        {/* Step 2 — Account Info */}
        <StepCard n={2} title="Account Info — Player তথ্য দিন">
          <div className="space-y-4">
            <div>
              <label className="label" htmlFor="uid">Player Id {product.game === 'pubg' ? '(Character ID)' : ''} *</label>
              <input id="uid" className="input" inputMode="numeric" placeholder={product.game === 'pubg' ? 'যেমন: 5123456789' : 'যেমন: 123456789'} value={uid} onChange={(e) => setUid(e.target.value.replace(/[^0-9]/g, ''))} />
              <p className="text-xs text-slate-500 mt-1">গেমের ভেতরে আপনার প্রোফাইল থেকে UID কপি করুন।</p>
            </div>
            <div>
              <label className="label" htmlFor="mobile">যোগাযোগের মোবাইল নম্বর *</label>
              <input id="mobile" className="input" inputMode="numeric" placeholder="01XXXXXXXXX" value={mobile} onChange={(e) => setMobile(e.target.value.replace(/[^0-9]/g, '').slice(0, 11))} />
              <p className="text-xs text-slate-500 mt-1">অর্ডার সংক্রান্ত আপডেট এই নম্বরে জানানো হবে।</p>
            </div>
          </div>
        </StepCard>

        {/* Step 3 — Select Payment */}
        <StepCard n={3} title="Select Payment — পেমেন্ট পদ্ধতি বেছে নিন">
          {methods.length === 0 && <p className="text-rose-600 text-sm">এই মুহূর্তে কোনো পেমেন্ট পদ্ধতি চালু নেই। সাপোর্টে যোগাযোগ করুন।</p>}
          <div className="grid grid-cols-2 gap-3">
            {methods.map(([key, m]) => (
              <button key={key} type="button" onClick={() => setMethod(key)} className={`rounded-xl border-2 p-4 text-left ${method === key ? 'border-[#2563eb] bg-blue-50' : 'border-slate-200 bg-white'}`}>
                <span className={`text-base sm:text-lg font-extrabold ${key === 'bkash' ? 'text-pink-600' : 'text-orange-500'}`}>{m.label}</span>
                <span className="block text-sm text-slate-500 mt-1">Send Money — {fmtBDT(product.price)}</span>
              </button>
            ))}
          </div>
          <div className="landing-card-solid p-4 mt-4 text-sm text-slate-700">
            অ্যাকাউন্টে <Link to="/login" className="font-bold text-[#0b4ed8] hover:underline">লগইন</Link> করলে অর্ডার হিস্ট্রি দেখতে পারবেন ও আরও দ্রুত কিনতে পারবেন। গেস্ট হিসেবেও কেনা যায় — অ্যাকাউন্ট খোলা বাধ্যতামূলক নয়।
          </div>
        </StepCard>

        {/* Step 4 — Description */}
        <StepCard n={4} title="Description — জেনে রাখুন">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <ul className="text-sm text-slate-600 space-y-2 list-disc pl-5">
              <li>শুধু UID দিয়েই ডেলিভারি — আপনার গেম অ্যাকাউন্টের পাসওয়ার্ড কখনো চাওয়া হয় না।</li>
              <li>পেমেন্ট ভেরিফাই হলে ৫–৩০ মিনিটে ডেলিভারি; ব্যস্ত সময়ে সর্বোচ্চ ২ ঘণ্টা লাগতে পারে।</li>
              <li>ভুল UID দিলে ডেলিভারি ব্যর্থ হতে পারে — UID ভালো করে যাচাই করে দিন।</li>
              <li>bKash/Nagad Send Money-এর পর Transaction ID চেকআউটে জমা দিতে হবে। ভুয়া Transaction ID দিলে অর্ডার বাতিল হবে।</li>
              <li>ডেলিভারি সম্পন্ন হওয়ার পর রিফান্ড দেওয়া হয় না; বিস্তারিত রিফান্ড নীতিতে দেখুন।</li>
            </ul>
          </div>
        </StepCard>

        {err && <p className="text-rose-600 text-sm font-semibold mt-4 text-center">{err}</p>}
        <button type="submit" disabled={!product.inStock} className="btn-primary w-full mt-5 !py-3.5 text-base">
          {product.inStock ? `Buy Now — ${fmtBDT(product.price)}` : 'স্টক শেষ'}
        </button>
        <p className="text-xs text-slate-500 text-center mt-2">গেস্ট হিসেবে কেনা যাবে — অ্যাকাউন্ট খোলা বাধ্যতামূলক নয়।</p>
      </form>

      {related.length > 0 && (
        <section className="mt-10">
          <SectionHeader centre title="সম্পর্কিত প্যাকেজ" sub="এই গেমের আরও জনপ্রিয় প্যাকেজ" />
          <div className="grid grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4 mt-6">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
      <LatestOrders limit={4} />
    </div>
  )
}
