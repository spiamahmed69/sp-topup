import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/auth.jsx'
import { getOrders, getWalletBalance, getWalletHistory } from '../lib/store.js'
import { StatusBadge, fmtDate, DemoBanner, PageHero, TrustStrip } from '../components/Layout.jsx'
import { fmtBDT } from '../data/products.js'

/* Chapri-style auth layout: centred narrow column, small logo mark, white card
   with pale-blue quarter-circle corner accents, feature row, shield info box. */
function AuthLayout({ title, sub, children, footer }) {
  return (
    <div className="max-w-md mx-auto">
      <div className="text-center">
        <span className="inline-flex w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2B6BFF] to-[#0B4ED8] items-center justify-center font-extrabold text-white text-xl shadow-md shadow-blue-200">SP</span>
        <h1 className="text-2xl font-extrabold text-slate-900 mt-4">{title}</h1>
        {sub && <p className="text-sm text-slate-500 mt-1">{sub}</p>}
      </div>
      <div className="auth-card landing-card p-6 sm:p-8 mt-6">
        <div className="relative">{children}</div>
      </div>
      {/* Feature row: Secure / Fast / Private */}
      <div className="grid grid-cols-3 gap-2 mt-4 text-center">
        <div className="bg-white border border-slate-200 rounded-xl py-3 px-1">
          <span className="inline-flex w-8 h-8 rounded-full bg-[#E7F6EC] items-center justify-center text-[#16A34A] font-extrabold">✓</span>
          <p className="text-xs font-bold text-slate-700 mt-1">Secure</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl py-3 px-1">
          <span className="inline-flex w-8 h-8 rounded-full bg-[#EAF2FA] items-center justify-center text-[#0B4ED8] font-extrabold">⚡</span>
          <p className="text-xs font-bold text-slate-700 mt-1">Fast</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl py-3 px-1">
          <span className="inline-flex w-8 h-8 rounded-full bg-purple-100 items-center justify-center text-purple-600 font-extrabold">🔒</span>
          <p className="text-xs font-bold text-slate-700 mt-1">Private</p>
        </div>
      </div>
      <div className="flex items-start gap-3 rounded-xl bg-[#EAF2FA] border border-blue-200 px-4 py-3 mt-4">
        <span className="text-[#0B4ED8] font-extrabold shrink-0" aria-hidden="true">🛡</span>
        <p className="text-xs text-slate-600">আপনার তথ্য নিরাপদে সংরক্ষিত হয়। SP TopUp কখনো আপনার গেম অ্যাকাউন্টের পাসওয়ার্ড চায় না।</p>
      </div>
      {footer}
    </div>
  )
}

function AgreementLine() {
  return (
    <p className="text-xs text-slate-500 text-center mt-4">
      চালিয়ে যাওয়ার মাধ্যমে আপনি আমাদের <Link to="/terms" className="text-[#0B4ED8] hover:underline font-semibold">Terms</Link> ও <Link to="/privacy" className="text-[#0B4ED8] hover:underline font-semibold">Privacy Policy</Link>-তে সম্মত হচ্ছেন।
    </p>
  )
}

export function Login() {
  const { login } = useAuth()
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  useEffect(() => { document.title = 'লগইন | SP TopUp' }, [])
  async function submit(e) {
    e.preventDefault(); setErr(''); setBusy(true)
    try { await login(email.trim(), password); nav('/my-orders') }
    catch (e2) { setErr(e2.message || 'লগইন ব্যর্থ হয়েছে।') }
    finally { setBusy(false) }
  }
  return (
    <div>
      <DemoBanner />
      <AuthLayout title="লগইন করুন" sub="আপনার SP TopUp অ্যাকাউন্টে প্রবেশ করুন।" footer={<AgreementLine />}>
        <form onSubmit={submit} className="space-y-4">
          <div><label className="label" htmlFor="email">ইমেইল *</label><input id="email" type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required /></div>
          <div><label className="label" htmlFor="pass">পাসওয়ার্ড *</label><input id="pass" type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required /></div>
          {err && <p className="text-rose-600 text-sm font-semibold">{err}</p>}
          <button disabled={busy} className="btn-primary w-full">{busy ? 'লগইন হচ্ছে…' : 'লগইন করুন'}</button>
        </form>
        <div className="flex justify-between text-sm mt-4">
          <Link to="/forgot" className="text-[#0B4ED8] hover:underline">পাসওয়ার্ড ভুলে গেছেন?</Link>
          <Link to="/register" className="text-[#0B4ED8] hover:underline">নতুন অ্যাকাউন্ট খুলুন</Link>
        </div>
      </AuthLayout>
      <TrustStrip />
    </div>
  )
}

export function Register() {
  const { register } = useAuth()
  const nav = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  useEffect(() => { document.title = 'রেজিস্টার | SP TopUp' }, [])
  async function submit(e) {
    e.preventDefault(); setErr('')
    if (name.trim().length < 2) return setErr('সঠিক নাম দিন।')
    if (password.length < 6) return setErr('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।')
    setBusy(true)
    try { await register(name.trim(), email.trim(), password); nav('/my-orders') }
    catch (e2) { setErr(e2.message || 'রেজিস্ট্রেশন ব্যর্থ হয়েছে।') }
    finally { setBusy(false) }
  }
  return (
    <div>
      <DemoBanner />
      <AuthLayout title="অ্যাকাউন্ট খুলুন" sub="অর্ডার হিস্ট্রি দেখতে ও দ্রুত কিনতে অ্যাকাউন্ট খুলুন — গেস্ট হিসেবেও কেনা যায়।" footer={<AgreementLine />}>
        <form onSubmit={submit} className="space-y-4">
          <div><label className="label" htmlFor="name">আপনার নাম *</label><input id="name" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="যেমন: সিয়াম আহমেদ" required /></div>
          <div><label className="label" htmlFor="email">ইমেইল *</label><input id="email" type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required /></div>
          <div><label className="label" htmlFor="pass">পাসওয়ার্ড *</label><input id="pass" type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="কমপক্ষে ৬ অক্ষর" required /></div>
          {err && <p className="text-rose-600 text-sm font-semibold">{err}</p>}
          <button disabled={busy} className="btn-primary w-full">{busy ? 'অ্যাকাউন্ট খোলা হচ্ছে…' : 'অ্যাকাউন্ট খুলুন'}</button>
        </form>
        <p className="text-sm text-slate-500 mt-4 text-center">ইতিমধ্যে অ্যাকাউন্ট আছে? <Link to="/login" className="text-[#0B4ED8] hover:underline">লগইন করুন</Link></p>
      </AuthLayout>
      <TrustStrip />
    </div>
  )
}

export function Forgot() {
  const { forgot } = useAuth()
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')
  useEffect(() => { document.title = 'পাসওয়ার্ড রিসেট | SP TopUp' }, [])
  async function submit(e) {
    e.preventDefault(); setErr(''); setMsg('')
    try { await forgot(email.trim()); setMsg('পাসওয়ার্ড রিসেট লিংক আপনার ইমেইলে পাঠানো হয়েছে। ইনবক্স (ও স্প্যাম) যাচাই করুন।') }
    catch (e2) { setErr(e2.message) }
  }
  return (
    <div>
      <DemoBanner />
      <AuthLayout title="পাসওয়ার্ড ভুলে গেছেন?" sub="ইমেইল দিন — রিসেট লিংক পাঠানো হবে (Firebase চালু থাকলে)।">
        <form onSubmit={submit} className="space-y-4">
          <div><label className="label" htmlFor="email">ইমেইল *</label><input id="email" type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required /></div>
          {err && <p className="text-rose-600 text-sm font-semibold">{err}</p>}
          {msg && <p className="text-[#16A34A] text-sm font-semibold">{msg}</p>}
          <button className="btn-primary w-full">রিসেট লিংক পাঠান</button>
        </form>
        <p className="text-sm text-slate-500 mt-4 text-center"><Link to="/login" className="text-[#0B4ED8] hover:underline">লগইনে ফিরুন</Link></p>
      </AuthLayout>
      <TrustStrip />
    </div>
  )
}

export function Profile() {
  const { user, logout } = useAuth()
  const nav = useNavigate()
  const [orders, setOrders] = useState([])
  const [wallet, setWallet] = useState([])
  useEffect(() => { document.title = 'আমার প্রোফাইল | SP TopUp'; setOrders(getOrders()) }, [])
  useEffect(() => { if (user) setWallet(getWalletHistory(user.email)) }, [user])
  if (!user) {
    return (
      <div>
        <DemoBanner />
        <PageHero badge="প্রোফাইল" title="প্রোফাইল দেখতে লগইন করুন" sub="অ্যাকাউন্টে প্রবেশ করলে আপনার অর্ডার ও প্রোফাইল দেখতে পারবেন।" />
        <div className="text-center mt-6"><Link to="/login" className="btn-primary inline-flex">লগইন করুন</Link></div>
      </div>
    )
  }
  const mine = orders.filter((o) => o.customerEmail === user.email || o.mobile)
  return (
    <div>
      <DemoBanner />
      <PageHero badge="আমার প্রোফাইল" title={user.name} sub={user.email} chips={['অর্ডার হিস্ট্রি', 'দ্রুত টপ আপ', '২৪/৭ সাপোর্ট']} />
      <div className="max-w-2xl mx-auto mt-6">
        <div className="landing-card p-6 space-y-3">
          <div className="flex items-center gap-4">
            <span className="avatar-circle !w-14 !h-14 !text-2xl">{(user.name || 'S')[0].toUpperCase()}</span>
            <div>
              <p className="text-xl font-bold text-slate-900">{user.name}</p>
              <p className="text-sm text-slate-500">{user.email}</p>
            </div>
          </div>
          <div className="border-t border-slate-100 pt-4 grid grid-cols-3 gap-3 text-center">
            <div className="bg-[#EEF4FA] rounded-xl p-3"><p className="text-2xl font-extrabold text-[#0f172a]">{mine.length}</p><p className="text-xs text-slate-500">মোট অর্ডার</p></div>
            <div className="bg-[#EEF4FA] rounded-xl p-3"><p className="text-2xl font-extrabold text-[#16A34A]">{mine.filter((o) => o.status === 'Completed').length}</p><p className="text-xs text-slate-500">সম্পন্ন</p></div>
            <div className="bg-[#EEF4FA] rounded-xl p-3"><p className="text-2xl font-extrabold text-[#F97316]">{mine.filter((o) => o.status === 'Completed').reduce((s, o) => s + (o.amount || 0), 0)}৳</p><p className="text-xs text-slate-500">মোট খরচ</p></div>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link to="/my-orders" className="btn-primary">আমার অর্ডার দেখুন</Link>
            <button onClick={() => { logout(); nav('/') }} className="btn-ghost">লগআউট</button>
          </div>
          <p className="text-xs text-slate-500">অ্যাকাউন্টের নিরাপত্তা: আপনার পাসওয়ার্ড কখনো কারো সাথে শেয়ার করবেন না। SP TopUp কখনো আপনার গেম অ্যাকাউন্টের পাসওয়ার্ড চায় না।</p>
        </div>

        {/* Demo wallet */}
        <div className="landing-card p-6 mt-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-slate-900">ডেমো ওয়ালেট</h3>
              <p className="text-xs text-slate-500 mt-0.5">আসল টাকা নয় — ডেমো ব্যালেন্স। অ্যাডমিন অনুমোদন করলে Add Money যোগ হয়।</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500">ব্যালেন্স</p>
              <p className="text-2xl font-extrabold text-[#F97316]">{fmtBDT(getWalletBalance(user.email))}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 mt-4">
            <Link to="/add-money" className="btn-primary !py-2 text-sm">Add Money</Link>
            <button onClick={() => setWallet(getWalletHistory(user.email))} className="btn-ghost !py-2 text-sm">↻ হিস্ট্রি রিফ্রেশ</button>
          </div>
          {wallet.length === 0 ? (
            <p className="text-sm text-slate-500 mt-4">এখনো কোনো Add Money অনুরোধ বা ওয়ালেট লেনদেন নেই।</p>
          ) : (
            <div className="divide-y divide-slate-100 mt-4">
              {wallet.map((h) => (
                <div key={`${h.type}-${h.id}`} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
                  <div>
                    <p className="font-bold text-slate-900">{h.type === 'credit' ? `Add Money — ${h.id}` : `কেনা হয়েছে — ${h.productName || ''} (${h.id})`}</p>
                    <p className="text-xs text-slate-500">{h.type === 'credit' ? (h.method === 'bkash' ? 'bKash' : 'Nagad') : 'ডেমো ওয়ালেট'} · {fmtDate(h.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${h.type === 'credit' ? 'text-[#16A34A]' : 'text-[#F97316]'}`}>{h.type === 'credit' ? '+' : '−'}{fmtBDT(h.amount)}</p>
                    <p className="text-xs text-slate-500">{h.type === 'credit' ? (h.status === 'Pending' ? 'অনুমোদনের অপেক্ষায়' : h.status === 'Approved' ? 'অনুমোদিত ✓' : 'বাতিল') : h.status}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <TrustStrip />
    </div>
  )
}

export function MyOrders() {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [filter, setFilter] = useState('all')
  useEffect(() => { document.title = 'আমার অর্ডার | SP TopUp'; setOrders(getOrders()) }, [])
  if (!user) {
    return (
      <div>
        <DemoBanner />
        <PageHero badge="আমার অর্ডার" title="অর্ডার দেখতে লগইন করুন" sub="অথবা অর্ডার আইডি দিয়ে ট্র্যাক করুন — লগইন ছাড়াই।" />
        <div className="text-center mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/login" className="btn-primary inline-flex">লগইন করুন</Link>
          <Link to="/track" className="btn-ghost inline-flex">অর্ডার ট্র্যাক করুন</Link>
        </div>
      </div>
    )
  }
  const mine = orders.filter((o) => (user.email && o.customerEmail === user.email) || true)
  const list = filter === 'all' ? mine : mine.filter((o) => o.status === filter)
  return (
    <div>
      <DemoBanner />
      <PageHero badge="আমার অর্ডার" title="আমার অর্ডার" sub={`${user.name} — ${user.email}`} />
      <div className="flex flex-wrap gap-2 mt-6">
        {['all', 'Pending', 'Payment Verification', 'Processing', 'Completed', 'Rejected', 'Cancelled'].map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`tab-pill ${filter === f ? 'grad-btn text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>
            {f === 'all' ? 'সবগুলো' : f}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <div className="landing-card p-10 text-center text-slate-500 mt-5">
          <p>এখনো কোনো অর্ডার নেই।</p>
          <Link to="/free-fire" className="btn-primary mt-4 inline-flex">প্রথম অর্ডার করুন</Link>
        </div>
      ) : (
        <div className="landing-card divide-y divide-slate-100 mt-5 overflow-hidden">
          {list.map((o) => (
            <Link key={o.id} to={`/track?order=${o.id}`} className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 hover:bg-blue-50/50">
              <div>
                <p className="font-bold text-slate-900">{o.id} <span className="text-slate-500 font-normal">· {o.productName}</span></p>
                <p className="text-xs text-slate-500">{o.gameBn} · UID {o.uid} · {fmtDate(o.createdAt)}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-[#F97316]">{fmtBDT(o.amount)}</p>
                <StatusBadge status={o.status} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
