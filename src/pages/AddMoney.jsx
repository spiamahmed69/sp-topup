import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../lib/auth.jsx'
import { getSettings, getWalletBalance, addTopUpRequest, getTopUpRequestsByEmail } from '../lib/store.js'
import { validateMobile, validateTrxId } from '../lib/price.js'
import { fmtBDT } from '../data/products.js'
import { DemoBanner, PageHero, StepCard, fmtDate } from '../components/Layout.jsx'

const PRESETS = [100, 200, 500, 1000, 2000]

function isPlaceholder(num) {
  return !num || /X/.test(num) || num.replace(/[^0-9]/g, '').length < 11
}

const REQ_STYLE = {
  Pending: 'bg-amber-100 text-amber-800 border-amber-200',
  Approved: 'bg-[#E7F6EC] text-[#16A34A] border-green-200',
  Rejected: 'bg-rose-100 text-rose-700 border-rose-200',
}

export default function AddMoney() {
  const { user } = useAuth()
  const [amount, setAmount] = useState(500)
  const [custom, setCustom] = useState('')
  const [method, setMethod] = useState('bkash')
  const [sender, setSender] = useState('')
  const [trxId, setTrxId] = useState('')
  const [err, setErr] = useState('')
  const [done, setDone] = useState(null)
  const [mine, setMine] = useState([])
  const settings = getSettings()
  const methods = Object.entries(settings.payments).filter(([, v]) => v.enabled)
  const balance = user ? getWalletBalance(user.email) : 0
  const pay = settings.payments[method]

  useEffect(() => {
    document.title = 'Add Money — ডেমো ওয়ালেট | SP TopUp'
    if (user) setMine(getTopUpRequestsByEmail(user.email))
    if (methods.length && !methods.find(([k]) => k === method)) setMethod(methods[0][0])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user])

  if (!user) {
    return (
      <div>
        <DemoBanner />
        <PageHero badge="ডেমো ওয়ালেট" title="Add Money করতে লগইন করুন" sub="ওয়ালেট ব্যালেন্স আপনার অ্যাকাউন্টের সাথে যুক্ত থাকে — তাই প্রথমে লগইন করুন।" />
        <div className="text-center mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/login" className="btn-primary inline-flex">লগইন করুন</Link>
          <Link to="/register" className="btn-ghost inline-flex">নতুন অ্যাকাউন্ট খুলুন</Link>
        </div>
      </div>
    )
  }

  const finalAmount = custom !== '' ? Number(custom) : amount

  function submit(e) {
    e.preventDefault()
    if (!finalAmount || finalAmount < 10) return setErr('কমপক্ষে ১০৳ Add Money করুন।')
    if (!validateMobile(sender)) return setErr('টাকা পাঠানো নম্বরটি সঠিকভাবে দিন (01XXXXXXXXX, ১১ সংখ্যা)।')
    if (!validateTrxId(trxId)) return setErr('সঠিক Transaction ID দিন (কমপক্ষে ৮ অক্ষর)।')
    setErr('')
    const req = addTopUpRequest({
      amount: finalAmount, method, senderMobile: sender.trim(),
      trxId: trxId.trim(), email: user.email, name: user.name || '',
    })
    setMine(getTopUpRequestsByEmail(user.email))
    setDone(req)
  }

  return (
    <div>
      <DemoBanner />
      <PageHero
        badge="ডেমো ওয়ালেট"
        title="Add Money"
        sub="bKash / Nagad-এ টাকা পাঠিয়ে Transaction ID জমা দিন — অ্যাডমিন অনুমোদন করলে ব্যালেন্স যোগ হবে। ডেমো ওয়ালেট — আসল টাকা নয়।"
        chips={[`বর্তমান ব্যালেন্স: ${fmtBDT(balance)}`, 'অ্যাডমিন অনুমোদন প্রয়োজন', 'ডেমো — আসল টাকা নয়']}
      />
      <div className="max-w-3xl mx-auto">
        {done ? (
          <div className="landing-card p-8 sm:p-10 text-center mt-6">
            <span className="inline-flex w-14 h-14 rounded-full bg-[#E7F6EC] items-center justify-center text-[#16A34A] text-2xl font-extrabold">✓</span>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-4">অনুরোধ জমা হয়েছে!</h2>
            <p className="text-sm text-slate-500 mt-2">অ্যাডমিন অনুমোদন করলে আপনার ডেমো ওয়ালেটে ব্যালেন্স যোগ হবে।</p>
            <div className="rounded-xl bg-[#EEF4FA] border border-blue-100 px-4 py-4 mt-5 text-left max-w-sm mx-auto space-y-1.5 text-sm">
              <p className="flex justify-between"><span className="text-slate-500">রিকোয়েস্ট আইডি</span><b className="text-slate-900">{done.id}</b></p>
              <p className="flex justify-between"><span className="text-slate-500">পরিমাণ</span><b className="text-[#F97316]">{fmtBDT(done.amount)}</b></p>
              <p className="flex justify-between"><span className="text-slate-500">পদ্ধতি</span><b className="text-slate-900">{method === 'bkash' ? 'bKash' : 'Nagad'}</b></p>
              <p className="flex justify-between"><span className="text-slate-500">স্ট্যাটাস</span><b className="text-amber-700">অনুমোদনের অপেক্ষায়</b></p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 mt-6">
              <Link to="/profile" className="btn-primary">প্রোফাইলে দেখুন</Link>
              <button onClick={() => { setDone(null); setSender(''); setTrxId('') }} className="btn-ghost">আরেকটি Add Money</button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit}>
            {/* Step 1 — Amount */}
            <StepCard n={1} title="Amount — কত টাকা যোগ করবেন">
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {PRESETS.map((p) => (
                  <button key={p} type="button" onClick={() => { setAmount(p); setCustom('') }} className={`pkg-btn !justify-center ${custom === '' && amount === p ? 'pkg-btn-selected' : ''}`}>
                    <span className="pkg-btn-price">{fmtBDT(p)}</span>
                  </button>
                ))}
              </div>
              <div className="mt-3">
                <label className="label" htmlFor="customAmt">অন্য পরিমাণ (৳)</label>
                <input id="customAmt" className="input" type="number" min="10" placeholder="যেমন: 750" value={custom} onChange={(e) => setCustom(e.target.value.replace(/[^0-9]/g, ''))} />
              </div>
              <p className="text-xs text-slate-500 mt-2">সর্বনিম্ন ১০৳। ঠিক এই পরিমাণই bKash/Nagad-এ পাঠাতে হবে।</p>
            </StepCard>

            {/* Step 2 — Payment method */}
            <StepCard n={2} title="Payment Method — কোথায় টাকা পাঠাবেন">
              {methods.length === 0 && <p className="text-rose-600 text-sm">এই মুহূর্তে কোনো পেমেন্ট পদ্ধতি চালু নেই। সাপোর্টে যোগাযোগ করুন।</p>}
              <div className="grid grid-cols-2 gap-3">
                {methods.map(([key, m]) => (
                  <button key={key} type="button" onClick={() => setMethod(key)} className={`rounded-xl border-2 p-4 text-left ${method === key ? 'border-[#0B4ED8] bg-[#EEF4FA]' : 'border-slate-200 bg-white'}`}>
                    <span className={`text-base font-extrabold ${key === 'bkash' ? 'text-pink-600' : 'text-orange-500'}`}>{m.label}</span>
                    <span className="block text-sm text-slate-900 font-bold mt-1">{m.number}</span>
                    {isPlaceholder(m.number) && <span className="inline-block mt-1.5 text-[11px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">নমুনা নম্বর — আসল নম্বর এখনো বসানো হয়নি</span>}
                  </button>
                ))}
              </div>
              {pay && (
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 mt-3">
                  <p className="text-sm text-slate-600">{pay.instructions}</p>
                  <p className="text-sm text-amber-700 mt-2 font-semibold">পরিমাণ: {fmtBDT(finalAmount || 0)} — ঠিক এই পরিমাণই পাঠান। কম/বেশি পাঠালে অনুমোদন ব্যর্থ হতে পারে।</p>
                </div>
              )}
            </StepCard>

            {/* Step 3 — Sender + TrxID */}
            <StepCard n={3} title="Transaction ID — পেমেন্টের তথ্য">
              <div className="space-y-4">
                <div>
                  <label className="label" htmlFor="sender">যে নম্বর থেকে টাকা পাঠিয়েছেন *</label>
                  <input id="sender" className="input" inputMode="numeric" placeholder="01XXXXXXXXX" value={sender} onChange={(e) => setSender(e.target.value.replace(/[^0-9]/g, '').slice(0, 11))} />
                </div>
                <div>
                  <label className="label" htmlFor="trx">Transaction ID *</label>
                  <input id="trx" className="input" placeholder="যেমন: 9HX7K2M4PQ" value={trxId} onChange={(e) => setTrxId(e.target.value.trim())} />
                  <p className="text-xs text-slate-500 mt-1">bKash/Nagad থেকে পাওয়া Transaction ID দিন — অ্যাডমিন ম্যানুয়ালি যাচাই করবেন।</p>
                </div>
              </div>
              {err && <p className="text-rose-600 text-sm font-semibold mt-3">{err}</p>}
              <button type="submit" className="btn-primary w-full !py-3.5 text-base mt-4">Add Money অনুরোধ জমা দিন — {fmtBDT(finalAmount || 0)}</button>
              <p className="text-xs text-slate-500 text-center mt-2">ডেমো ওয়ালেট — আসল টাকা নয়। অ্যাডমিন অনুমোদন ছাড়া ব্যালেন্স যোগ হয় না।</p>
            </StepCard>
          </form>
        )}

        {/* My top-up requests */}
        {mine.length > 0 && (
          <section className="mt-8">
            <h2 className="text-lg font-extrabold text-slate-900 uppercase tracking-wide">আমার Add Money অনুরোধ</h2>
            <div className="landing-card divide-y divide-slate-100 mt-3 overflow-hidden">
              {mine.map((r) => (
                <div key={r.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                  <div>
                    <p className="font-bold text-slate-900">{r.id} <span className="text-slate-500 font-normal">· {r.method === 'bkash' ? 'bKash' : 'Nagad'} · TrxID {r.trxId}</span></p>
                    <p className="text-xs text-slate-500">{fmtDate(r.createdAt)} · পাঠানো নম্বর {r.senderMobile}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#F97316]">{fmtBDT(r.amount)}</p>
                    <span className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded-full border ${REQ_STYLE[r.status] || REQ_STYLE.Pending}`}>{r.status === 'Pending' ? 'অনুমোদনের অপেক্ষায়' : r.status === 'Approved' ? 'অনুমোদিত ✓' : 'বাতিল'}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
