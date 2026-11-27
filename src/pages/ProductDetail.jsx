import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getProductById, getProducts, getSettings, getWalletBalance, deductFromWallet, saveOrder, makeOrderId } from '../lib/store.js'
import { ProductCard, DemoBanner, SectionHeader, StepCard } from '../components/Layout.jsx'
import { useAuth } from '../lib/auth.jsx'
import { fmtBDT, GAMES } from '../data/products.js'
import { validateUID, validateMobile } from '../lib/price.js'

export default function ProductDetail() {
  const { id } = useParams()
  const nav = useNavigate()
  const { user } = useAuth()
  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [allGame, setAllGame] = useState([])
  const [uid, setUid] = useState('')
  const [mobile, setMobile] = useState('')
  const [method, setMethod] = useState('bkash')
  const [payTab, setPayTab] = useState('instant')
  const [err, setErr] = useState('')
  const [balanceTick, setBalanceTick] = useState(0)
  const balance = user ? getWalletBalance(user.email) : 0
  void balanceTick
  const settings = getSettings()
  const methods = Object.entries(settings.payments).filter(([, v]) => v.enabled)
  useEffect(() => {
    const p = getProductById(id)
    setProduct(p || null)
    if (p) {
      document.title = `${p.name} | SP TopUp`
      const same = getProducts().filter((x) => x.game === p.game)
      setAllGame(same)
      setRelated(same.filter((x) => x.id !== p.id).slice(0, 6))
    }
  }, [id])

  if (!product) {
    return (
      <div>
        <DemoBanner />
        <div className="max-w-xl mx-auto mt-10">
          <div className="landing-card p-8 sm:p-10 text-center">
            <p className="text-6xl font-extrabold text-[#0B4ED8]">404</p>
            <h1 className="text-2xl font-extrabold text-slate-900 mt-4">প্যাকেজটি পাওয়া যায়নি</h1>
            <p className="text-sm text-slate-500 mt-2">লিংকটি ভুল হতে পারে বা প্যাকেজটি সরিয়ে নেওয়া হয়েছে।</p>
            <Link to="/" className="btn-primary inline-flex mt-6">Go Home</Link>
          </div>
        </div>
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
    if (payTab === 'wallet') {
      if (!user) return setErr('ওয়ালেট দিয়ে কিনতে লগইন করুন।')
      if (balance < product.price) return setErr(`ওয়ালেট ব্যালেন্স যথেষ্ট নয় — আরও ${fmtBDT(product.price - balance)} দরকার। Add Money থেকে ব্যালেন্স যোগ করুন।`)
      if (!deductFromWallet(user.email, product.price)) return setErr('ওয়ালেট থেকে টাকা কাটা যায়নি। আবার চেষ্টা করুন।')
      const order = {
        id: makeOrderId(),
        productId: product.id,
        productName: product.name,
        game: game.name,
        gameBn: game.nameBn,
        qty: product.qty,
        amount: product.price,
        uid: uid.trim(),
        server: 'BD',
        mobile: mobile.trim(),
        paymentMethod: 'wallet',
        paymentNumber: '',
        trxId: '',
        sender: '',
        paymentStatus: 'Verified',
        status: 'Processing',
        customerEmail: user.email,
        customerName: user.name || '',
        notes: 'ডেমো ওয়ালেট দিয়ে পেমেন্ট করা হয়েছে।',
        createdAt: Date.now(),
        updatedAt: Date.now(),
      }
      saveOrder(order)
      nav(`/order-success/${order.id}`)
      return
    }
    nav(`/checkout?product=${product.id}&uid=${uid.trim()}&mobile=${mobile.trim()}&method=${method}`)
  }

  return (
    <div>
      <DemoBanner />
      <Link to={game.id === 'ff' ? '/free-fire' : '/pubg'} className="inline-block text-sm font-bold text-[#0B4ED8] hover:underline mb-4">← {game.nameBn} প্যাকেজে ফিরুন</Link>

      {/* Top banner strip: wide rounded image, square icon left, bold white uppercase title, white delivery pill */}
      <div className={`rounded-2xl bg-gradient-to-r ${product.gradient} p-5 sm:p-6 flex items-center gap-4 shadow-md`}>
        <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white/20 border border-white/40 flex flex-col items-center justify-center text-white shrink-0">
          <span className="font-extrabold text-xs sm:text-sm leading-tight text-center px-1">{product.qty}</span>
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="text-xl sm:text-2xl font-extrabold text-white uppercase tracking-wide">{product.name}</h1>
          <p className="text-sm text-white/85 mt-0.5">{product.qty} · {game.nameBn} ({game.name})</p>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 bg-white text-slate-900 text-xs font-bold px-3 py-2 rounded-full shrink-0">
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#0B4ED8]" fill="currentColor" aria-hidden="true"><path d="M12 2 4 5v6c0 5.2 3.4 9.4 8 11 4.6-1.6 8-5.8 8-11V5l-8-3zm-1.2 14.6-3.2-3.2 1.4-1.4 1.8 1.8 4.2-4.2 1.4 1.4-5.6 5.6z" /></svg>
          ৫–৩০ মিনিটে ডেলিভারি
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-4">
        <span className="text-2xl font-extrabold text-[#F97316]">{fmtBDT(product.price)}</span>
        {product.oldPrice && <span className="text-base text-slate-400 line-through">{fmtBDT(product.oldPrice)}</span>}
        {discount > 0 && <span className="bg-rose-600 text-white text-xs font-bold px-2 py-1 rounded-full">-{discount}% ছাড়</span>}
        {product.badge && <span className="bg-amber-400 text-black text-xs font-bold px-2 py-1 rounded-full">{product.badge}</span>}
      </div>

      <form onSubmit={buyNow} className="max-w-3xl mx-auto">
        {/* Step 1 — Select Recharge */}
        <StepCard n={1} title="Select Recharge — প্যাকেজ বেছে নিন">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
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
        <StepCard n={2} title="Account Info — Player তথ্য">
          <div className="space-y-4">
            <div>
              <label className="label" htmlFor="uid">Player Id {product.game === 'pubg' ? '(Character ID)' : ''} *</label>
              <input id="uid" className="input" inputMode="numeric" placeholder={product.game === 'pubg' ? 'যেমন: 5123456789' : 'যেমন: 123456789'} value={uid} onChange={(e) => setUid(e.target.value.replace(/[^0-9]/g, ''))} />
              <p className="text-xs text-slate-500 mt-1">গেমের ভেতরে আপনার প্রোফাইল থেকে UID কপি করুন।</p>
            </div>
            <div>
              <label className="label" htmlFor="mobile">যোগাযোগের মোবাইল নম্বর *</label>
              <input id="mobile" className="input" inputMode="numeric" placeholder="01XXXXXXXXX" value={mobile} onChange={(e) => setMobile(e.target.value.replace(/[^0-9]/g, '').slice(0, 11))} />
            </div>
          </div>
        </StepCard>

        {/* Step 3 — Select Payment */}
        <StepCard n={3} title="Select Payment — পেমেন্ট পদ্ধতি">
          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={() => setPayTab('wallet')} className={`rounded-xl border-2 p-4 text-left ${payTab === 'wallet' ? 'border-[#0B4ED8] bg-[#EEF4FA]' : 'border-slate-200 bg-white'}`}>
              <span className="text-base font-extrabold text-slate-900">Wallet</span>
              <span className="block text-xs text-slate-500 mt-1">ডেমো ওয়ালেট ব্যালেন্স দিয়ে পেমেন্ট</span>
              {user ? (
                <span className="block mt-2 text-sm font-extrabold text-[#F97316]">ব্যালেন্স: {fmtBDT(balance)}</span>
              ) : (
                <span className="inline-block mt-2 text-[11px] font-bold bg-blue-100 text-[#0B4ED8] px-2 py-0.5 rounded-full">লগইন করে দেখুন</span>
              )}
            </button>
            <button type="button" onClick={() => setPayTab('instant')} className={`rounded-xl border-2 p-4 text-left ${payTab === 'instant' ? 'border-[#0B4ED8] bg-[#EEF4FA]' : 'border-slate-200 bg-white'}`}>
              <span className="text-base font-extrabold text-slate-900">Instant Pay</span>
              <span className="block text-xs text-slate-500 mt-1">bKash / Nagad Send Money</span>
              <span className="flex gap-1.5 mt-2">
                <span className="text-[11px] font-extrabold bg-pink-100 text-pink-600 px-2 py-0.5 rounded-full">bKash</span>
                <span className="text-[11px] font-extrabold bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full">Nagad</span>
              </span>
            </button>
          </div>
          {payTab === 'wallet' && (
            <div className="rounded-xl border border-blue-100 bg-[#EEF4FA] px-4 py-3 mt-4">
              <div className="flex justify-between items-center gap-3 text-sm">
                <span className="text-slate-600">ডেমো ওয়ালেট ব্যালেন্স</span>
                <span className="flex items-center gap-2">
                  <b className="text-[#F97316] text-base">{user ? fmtBDT(balance) : '—'}</b>
                  <button type="button" onClick={() => setBalanceTick((t) => t + 1)} className="w-7 h-7 rounded-full bg-white border border-slate-200 text-[#0B4ED8] font-bold" title="ব্যালেন্স রিফ্রেশ করুন">↻</button>
                </span>
              </div>
              <div className="flex justify-between text-sm mt-1"><span className="text-slate-600">এই প্যাকেজের দাম</span><b className="text-slate-900">{fmtBDT(product.price)}</b></div>
              {!user && <p className="text-sm text-slate-700 mt-2">ওয়ালেট ব্যবহার করতে <Link to="/login" className="text-[#0B4ED8] font-bold hover:underline">লগইন করুন</Link>।</p>}
              {user && balance >= product.price && <p className="text-sm text-[#16A34A] font-semibold mt-2">✓ ওয়ালেট থেকে {fmtBDT(product.price)} কাটা হবে — আর কোনো পেমেন্ট লাগবে না।</p>}
              {user && balance < product.price && (
                <div className="rounded-xl bg-orange-50 border border-orange-200 px-3 py-2.5 mt-2">
                  <p className="text-sm text-orange-800 font-semibold">ব্যালেন্স যথেষ্ট নয় — আরও {fmtBDT(product.price - balance)} দরকার।</p>
                  <Link to="/add-money" className="text-sm text-[#0B4ED8] font-bold hover:underline">Add Money করুন →</Link>
                </div>
              )}
            </div>
          )}
          {payTab === 'instant' && (
            <div className="mt-4">
              <p className="text-xs font-bold tracking-wide text-slate-500 mb-2">INSTANT PAY — পদ্ধতি বেছে নিন</p>
              {methods.length === 0 && <p className="text-rose-600 text-sm">এই মুহূর্তে কোনো পেমেন্ট পদ্ধতি চালু নেই। সাপোর্টে যোগাযোগ করুন।</p>}
              <div className="grid grid-cols-2 gap-3">
                {methods.map(([key, m]) => (
                  <button key={key} type="button" onClick={() => setMethod(key)} className={`rounded-xl border-2 p-3 text-left ${method === key ? 'border-[#0B4ED8] bg-[#EEF4FA]' : 'border-slate-200 bg-white'}`}>
                    <span className={`text-sm sm:text-base font-extrabold ${key === 'bkash' ? 'text-pink-600' : 'text-orange-500'}`}>{m.label}</span>
                    <span className="block text-xs text-slate-500 mt-0.5">Send Money — {fmtBDT(product.price)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          {!user && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#EAF2FA] border border-blue-200 px-4 py-3 mt-4">
              <p className="text-sm text-slate-700">অর্ডার করতে লগইন করুন — তাহলে অর্ডার হিস্ট্রি দেখতে পারবেন।</p>
              <Link to="/login" className="bg-[#0B4ED8] hover:bg-[#1447E6] text-white text-sm font-bold px-4 py-2 rounded-lg">Login</Link>
            </div>
          )}
          <div className="rounded-xl bg-[#EEF4FA] border border-blue-100 px-4 py-3 mt-4">
            <div className="flex justify-between text-sm"><span className="text-slate-600">ORDER TOTAL</span><span className="font-extrabold text-[#F97316]">{fmtBDT(product.price)}</span></div>
            <p className="text-xs text-slate-500 mt-1">{product.name} — {product.qty}</p>
          </div>
          {err && <p className="text-rose-600 text-sm font-semibold mt-3">{err}</p>}
          <button type="submit" disabled={!product.inStock} className="btn-primary w-full !py-3.5 text-base mt-4">
            {!product.inStock ? 'স্টক শেষ' : payTab === 'wallet' ? `Buy Now — ওয়ালেট থেকে ${fmtBDT(product.price)}` : `Buy Now — ${fmtBDT(product.price)}`}
          </button>
          <p className="text-xs text-slate-500 text-center mt-2">গেস্ট হিসেবে কেনা যাবে — অ্যাকাউন্ট খোলা বাধ্যতামূলক নয়।</p>
        </StepCard>

        {/* Step 4 — Description */}
        <StepCard n={4} title="Description — জেনে রাখুন">
          <ul className="text-sm text-slate-600 space-y-2 list-disc pl-5">
            <li>শুধু UID দিয়েই ডেলিভারি — আপনার গেম অ্যাকাউন্টের পাসওয়ার্ড কখনো চাওয়া হয় না।</li>
            <li>পেমেন্ট ভেরিফাই হলে ৫–৩০ মিনিটে ডেলিভারি; ব্যস্ত সময়ে সর্বোচ্চ ২ ঘণ্টা লাগতে পারে।</li>
            <li>ভুল UID দিলে ডেলিভারি ব্যর্থ হতে পারে — UID ভালো করে যাচাই করে দিন।</li>
            <li>bKash/Nagad Send Money-এর পর Transaction ID চেকআউটে জমা দিতে হবে। ভুয়া Transaction ID দিলে অর্ডার বাতিল হবে।</li>
            <li>ডেলিভারি সম্পন্ন হওয়ার পর রিফান্ড দেওয়া হয় না; বিস্তারিত রিফান্ড নীতিতে দেখুন।</li>
          </ul>
        </StepCard>
      </form>

      {related.length > 0 && (
        <section className="mt-10">
          <SectionHeader title="সম্পর্কিত প্যাকেজ" sub="এই গেমের আরও জনপ্রিয় প্যাকেজ" />
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-4 mt-6">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  )
}
