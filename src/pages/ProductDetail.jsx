import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getProductById, getProducts } from '../lib/store.js'
import { ProductArt, ProductCard, DemoBanner } from '../components/Layout.jsx'
import { fmtBDT, GAMES } from '../data/products.js'
import { validateUID, validateMobile } from '../lib/price.js'

export default function ProductDetail() {
  const { id } = useParams()
  const nav = useNavigate()
  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [uid, setUid] = useState('')
  const [mobile, setMobile] = useState('')
  const [err, setErr] = useState('')
  useEffect(() => {
    const p = getProductById(id)
    setProduct(p || null)
    if (p) {
      document.title = `${p.name} | SP TopUp`
      setRelated(getProducts().filter((x) => x.game === p.game && x.id !== p.id).slice(0, 4))
    }
  }, [id])

  if (!product) {
    return (
      <div className="glass rounded-2xl p-10 text-center">
        <p className="text-xl font-bold text-white">প্যাকেজটি পাওয়া যায়নি</p>
        <p className="text-slate-400 mt-2">লিংকটি ভুল হতে পারে বা প্যাকেজটি সরিয়ে নেওয়া হয়েছে।</p>
        <Link to="/" className="btn-primary mt-5 inline-flex">হোমে ফিরুন</Link>
      </div>
    )
  }
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0
  const game = GAMES[product.game]

  function buyNow(e) {
    e.preventDefault()
    if (!validateUID(uid)) return setErr('সঠিক Player UID দিন (৬–১২ সংখ্যা)।')
    if (!validateMobile(mobile)) return setErr('সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX, ১১ সংখ্যা)।')
    setErr('')
    nav(`/checkout?product=${product.id}&uid=${uid.trim()}&mobile=${mobile.trim()}`)
  }

  return (
    <div>
      <DemoBanner />
      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl overflow-hidden border border-white/10">
          <ProductArt product={product} size="lg" />
          <div className="glass p-4">
            <p className="font-bold text-white">{game.nameBn} — {game.name}</p>
            <p className="text-sm text-slate-400 mt-1">{product.desc}</p>
            <ul className="text-sm text-slate-300 mt-3 space-y-1.5">
              <li>✓ শুধু UID দিয়েই ডেলিভারি — পাসওয়ার্ড লাগে না</li>
              <li>✓ পেমেন্ট ভেরিফাই হলে ৫–৩০ মিনিটে ডেলিভারি</li>
              <li>✓ ভুল UID দিলে ডেলিভারি ব্যর্থ হতে পারে — UID ভালো করে যাচাই করুন</li>
            </ul>
          </div>
        </div>
        <div>
          {product.badge && <span className="bg-amber-500 text-black text-xs font-bold px-2.5 py-1 rounded-full">{product.badge}</span>}
          <h1 className="text-3xl font-extrabold text-white mt-2">{product.name}</h1>
          <p className="text-slate-400">{product.qty} · {game.name}</p>
          <div className="flex items-end gap-3 mt-4">
            <span className="text-3xl font-extrabold text-amber-400">{fmtBDT(product.price)}</span>
            {product.oldPrice && <span className="text-lg text-slate-500 line-through">{fmtBDT(product.oldPrice)}</span>}
            {discount > 0 && <span className="bg-rose-600 text-white text-xs font-bold px-2 py-1 rounded-full">-{discount}% ছাড়</span>}
          </div>
          <p className="text-xs text-slate-500 mt-1">দামটি শুরু-দাম; চূড়ান্ত দাম চেকআউটে সার্ভার থেকে যাচাই করা হয়।</p>

          <form onSubmit={buyNow} className="glass rounded-2xl p-5 mt-5 space-y-4">
            <h2 className="font-bold text-white">Player তথ্য দিন</h2>
            <div>
              <label className="label" htmlFor="uid">Player UID {product.game === 'pubg' ? '(Character ID)' : ''} *</label>
              <input id="uid" className="input" inputMode="numeric" placeholder={product.game === 'pubg' ? 'যেমন: 5123456789' : 'যেমন: 123456789'} value={uid} onChange={(e) => setUid(e.target.value.replace(/[^0-9]/g, ''))} />
              <p className="text-xs text-slate-500 mt-1">গেমের ভেতরে আপনার প্রোফাইল থেকে UID কপি করুন।</p>
            </div>
            <div>
              <label className="label" htmlFor="mobile">যোগাযোগের মোবাইল নম্বর *</label>
              <input id="mobile" className="input" inputMode="numeric" placeholder="01XXXXXXXXX" value={mobile} onChange={(e) => setMobile(e.target.value.replace(/[^0-9]/g, '').slice(0, 11))} />
              <p className="text-xs text-slate-500 mt-1">অর্ডার সংক্রান্ত আপডেট এই নম্বরে জানানো হবে।</p>
            </div>
            {err && <p className="text-rose-400 text-sm font-semibold">{err}</p>}
            <button type="submit" disabled={!product.inStock} className="btn-primary w-full">
              {product.inStock ? `এখনই কিনুন — ${fmtBDT(product.price)}` : 'স্টক শেষ'}
            </button>
            <p className="text-xs text-slate-500 text-center">গেস্ট হিসেবে কেনা যাবে — অ্যাকাউন্ট খোলা বাধ্যতামূলক নয়।</p>
          </form>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="text-2xl font-extrabold text-white">সম্পর্কিত প্যাকেজ</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  )
}
