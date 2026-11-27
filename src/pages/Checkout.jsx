import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { getProductById, getSettings, saveOrder, makeOrderId } from '../lib/store.js'
import { verifyPrice, validateUID, validateMobile, validateTrxId } from '../lib/price.js'
import { fmtBDT, GAMES } from '../data/products.js'
import { useAuth } from '../lib/auth.jsx'
import { DemoBanner } from '../components/Layout.jsx'

const STEPS = ['তথ্য', 'পেমেন্ট', 'ট্রানজাকশন']

export default function Checkout() {
  const [params] = useSearchParams()
  const nav = useNavigate()
  const { user } = useAuth()
  const productId = params.get('product')
  const [product, setProduct] = useState(null)
  const [priceError, setPriceError] = useState('')
  const [step, setStep] = useState(1)
  const [uid, setUid] = useState(params.get('uid') || '')
  const [mobile, setMobile] = useState(params.get('mobile') || '')
  const [server, setServer] = useState('BD')
  const [method, setMethod] = useState('bkash')
  const [trxId, setTrxId] = useState('')
  const [sender, setSender] = useState('')
  const [err, setErr] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const settings = getSettings()
  const methods = useMemo(() => Object.entries(settings.payments).filter(([, v]) => v.enabled), [settings])

  useEffect(() => {
    // দাম সবসময় সার্ভার-সাইড ডেটা থেকে — URL/ফর্মের দাম কখনো নয়।
    const check = verifyPrice(productId, params.get('price'))
    if (!check.ok) { setPriceError(check.error); return }
    setProduct(check.product)
    document.title = `চেকআউট — ${check.product.name} | SP TopUp`
  }, [productId, params])

  useEffect(() => { if (methods.length && !methods.find(([k]) => k === method)) setMethod(methods[0][0]) }, [methods, method])

  if (priceError) {
    return (
      <div className="glass rounded-2xl p-10 text-center">
        <p className="text-xl font-bold text-white">চেকআউট করা যাচ্ছে না</p>
        <p className="text-slate-400 mt-2">{priceError}</p>
        <Link to="/" className="btn-primary mt-5 inline-flex">প্যাকেজ বেছে নিন</Link>
      </div>
    )
  }
  if (!product) return <div className="text-slate-400 py-16 text-center">লোড হচ্ছে…</div>

  const pay = settings.payments[method]
  const game = GAMES[product.game]

  function goStep2(e) {
    e.preventDefault()
    if (!validateUID(uid)) return setErr('সঠিক Player UID দিন (৬–১২ সংখ্যা)।')
    if (!validateMobile(mobile)) return setErr('সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)।')
    setErr(''); setStep(2)
  }

  function submitOrder(e) {
    e.preventDefault()
    if (submitting) return // ডাবল সাবমিট প্রতিরোধ
    if (!validateTrxId(trxId)) return setErr('সঠিক Transaction ID দিন (কমপক্ষে ৮ অক্ষর)।')
    if (!validateMobile(sender)) return setErr('পেমেন্ট পাঠানো নম্বরটি সঠিকভাবে দিন (01XXXXXXXXX)।')
    // শেষ মুহূর্তে আবার দাম যাচাই — ফ্রন্টএন্ডের দাম নয়, ডেটার দামই চূড়ান্ত।
    const check = verifyPrice(product.id)
    if (!check.ok) return setErr(check.error)
    setSubmitting(true)
    const order = {
      id: makeOrderId(),
      productId: product.id,
      productName: product.name,
      game: game.name,
      gameBn: game.nameBn,
      qty: product.qty,
      amount: check.price, // ডেটাবেজের দাম
      uid: uid.trim(),
      server,
      mobile: mobile.trim(),
      paymentMethod: method,
      paymentNumber: pay.number,
      trxId: trxId.trim(),
      sender: sender.trim(),
      paymentStatus: 'Pending Verification',
      status: 'Payment Verification',
      customerEmail: user?.email || '',
      customerName: user?.name || '',
      notes: '',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }
    saveOrder(order)
    nav(`/order-success/${order.id}`)
  }

  return (
    <div className="max-w-3xl mx-auto">
      <DemoBanner />
      <h1 className="text-3xl font-extrabold text-white">চেকআউট</h1>
      <div className="flex gap-2 mt-5">
        {STEPS.map((s, i) => (
          <div key={s} className={`flex-1 text-center text-sm font-bold py-2.5 rounded-xl border ${step >= i + 1 ? 'bg-violet-600/20 border-violet-500/50 text-violet-200' : 'glass text-slate-500'}`}>
            ধাপ {i + 1}: {s}
          </div>
        ))}
      </div>

      {/* Order summary — সবসময় দেখানো হয় */}
      <div className="glass rounded-2xl p-5 mt-5">
        <h2 className="font-bold text-white">অর্ডার সারাংশ</h2>
        <div className="flex justify-between mt-3 text-sm"><span className="text-slate-400">গেম</span><span className="font-semibold text-white">{game.nameBn} ({game.name})</span></div>
        <div className="flex justify-between mt-1.5 text-sm"><span className="text-slate-400">প্যাকেজ</span><span className="font-semibold text-white">{product.name} — {product.qty}</span></div>
        <div className="flex justify-between mt-1.5 text-sm"><span className="text-slate-400">Player UID</span><span className="font-semibold text-white">{uid || '—'}</span></div>
        <div className="flex justify-between mt-1.5 text-sm"><span className="text-slate-400">মোবাইল</span><span className="font-semibold text-white">{mobile || '—'}</span></div>
        <div className="border-t border-white/10 mt-3 pt-3 flex justify-between"><span className="font-bold text-white">মোট দিতে হবে</span><span className="text-xl font-extrabold text-amber-400">{fmtBDT(product.price)}</span></div>
      </div>

      {step === 1 && (
        <form onSubmit={goStep2} className="glass rounded-2xl p-5 mt-4 space-y-4">
          <h2 className="font-bold text-white">ধাপ ১ — Player তথ্য</h2>
          <div>
            <label className="label" htmlFor="uid">Player UID {product.game === 'pubg' ? '(Character ID)' : ''} *</label>
            <input id="uid" className="input" inputMode="numeric" value={uid} onChange={(e) => setUid(e.target.value.replace(/[^0-9]/g, ''))} placeholder="যেমন: 123456789" />
          </div>
          <div>
            <label className="label" htmlFor="server">সার্ভার / রিজিয়ন</label>
            <select id="server" className="input" value={server} onChange={(e) => setServer(e.target.value)}>
              <option value="BD">বাংলাদেশ (BD)</option>
              <option value="Global">গ্লোবাল</option>
              <option value="Indonesia">ইন্দোনেশিয়া</option>
            </select>
          </div>
          <div>
            <label className="label" htmlFor="mobile">যোগাযোগের মোবাইল নম্বর *</label>
            <input id="mobile" className="input" inputMode="numeric" value={mobile} onChange={(e) => setMobile(e.target.value.replace(/[^0-9]/g, '').slice(0, 11))} placeholder="01XXXXXXXXX" />
          </div>
          {err && <p className="text-rose-400 text-sm font-semibold">{err}</p>}
          <button className="btn-primary w-full">পরবর্তী — পেমেন্ট পদ্ধতি</button>
        </form>
      )}

      {step === 2 && (
        <div className="glass rounded-2xl p-5 mt-4 space-y-4">
          <h2 className="font-bold text-white">ধাপ ২ — পেমেন্ট পদ্ধতি বেছে নিন</h2>
          {methods.length === 0 && <p className="text-rose-400 text-sm">এই মুহূর্তে কোনো পেমেন্ট পদ্ধতি চালু নেই। সাপোর্টে যোগাযোগ করুন।</p>}
          <div className="grid sm:grid-cols-2 gap-3">
            {methods.map(([key, m]) => (
              <button key={key} type="button" onClick={() => setMethod(key)} className={`rounded-xl border-2 p-4 text-left ${method === key ? 'border-violet-500 bg-violet-600/15' : 'border-white/10 bg-white/[.03]'}`}>
                <span className={`text-lg font-extrabold ${key === 'bkash' ? 'text-pink-400' : 'text-orange-400'}`}>{m.label}</span>
                <span className="block text-sm text-slate-400 mt-1">Send Money — {fmtBDT(product.price)}</span>
              </button>
            ))}
          </div>
          {pay && (
            <div className="rounded-xl bg-white/[.04] border border-white/10 p-4">
              <p className="font-bold text-white">{pay.label} — পেমেন্ট নির্দেশনা</p>
              <p className="text-sm text-slate-300 mt-2">{pay.instructions}</p>
              <div className="flex items-center justify-between gap-3 mt-3 bg-[#111a33] rounded-xl px-4 py-3">
                <div>
                  <p className="text-xs text-slate-500">Send Money নম্বর</p>
                  <p className="text-xl font-extrabold text-white tracking-wide">{pay.number}</p>
                </div>
                <button type="button" onClick={() => navigator.clipboard?.writeText(pay.number)} className="btn-ghost !py-2 !px-3 text-sm">কপি করুন</button>
              </div>
              <p className="text-sm text-amber-300 mt-3 font-semibold">পরিমাণ: {fmtBDT(product.price)} — ঠিক এই পরিমাণই পাঠান। কম/বেশি পাঠালে ভেরিফিকেশন ব্যর্থ হতে পারে।</p>
            </div>
          )}
          <div className="flex gap-3">
            <button onClick={() => setStep(1)} className="btn-ghost flex-1">← ফিরে যান</button>
            <button onClick={() => setStep(3)} className="btn-primary flex-1">পেমেন্ট করেছি — পরবর্তী →</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <form onSubmit={submitOrder} className="glass rounded-2xl p-5 mt-4 space-y-4">
          <h2 className="font-bold text-white">ধাপ ৩ — Transaction ID জমা দিন</h2>
          <p className="text-sm text-slate-400">টাকা পাঠানোর পর {pay?.label} থেকে পাওয়া Transaction ID ও যে নম্বর থেকে পাঠিয়েছেন সেটি দিন। অ্যাডমিন ম্যানুয়ালি যাচাই করবেন — Transaction ID দিলেই অটোমেটিক সফল ধরা হয় না।</p>
          <div>
            <label className="label" htmlFor="trx">Transaction ID *</label>
            <input id="trx" className="input" value={trxId} onChange={(e) => setTrxId(e.target.value.trim())} placeholder="যেমন: 9HX7K2M4PQ" />
          </div>
          <div>
            <label className="label" htmlFor="sender">যে নম্বর থেকে টাকা পাঠিয়েছেন *</label>
            <input id="sender" className="input" inputMode="numeric" value={sender} onChange={(e) => setSender(e.target.value.replace(/[^0-9]/g, '').slice(0, 11))} placeholder="01XXXXXXXXX" />
          </div>
          {err && <p className="text-rose-400 text-sm font-semibold">{err}</p>}
          <div className="flex gap-3">
            <button type="button" onClick={() => setStep(2)} className="btn-ghost flex-1">← ফিরে যান</button>
            <button type="submit" disabled={submitting} className="btn-primary flex-1">{submitting ? 'জমা হচ্ছে…' : `অর্ডার নিশ্চিত করুন — ${fmtBDT(product.price)}`}</button>
          </div>
        </form>
      )}
      <p className="text-xs text-slate-500 mt-4 text-center">অর্ডার সাবমিট করলে আপনি পেমেন্ট ভেরিফিকেশন ধাপে যাবেন। ভুয়া Transaction ID দিলে অর্ডার বাতিল হবে।</p>
    </div>
  )
}
