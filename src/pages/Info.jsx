import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getSettings } from '../lib/store.js'
import { DemoBanner, TrustStrip } from '../components/Layout.jsx'

function Page({ title, children }) {
  useEffect(() => { document.title = `${title} | SP TopUp` }, [title])
  return (
    <div>
      <div className="max-w-2xl mx-auto mt-8">
        <div className="landing-card p-8 sm:p-10 text-center">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{title}</h1>
          <div className="text-slate-600 leading-relaxed text-left space-y-4 mt-5">{children}</div>
          <Link to="/" className="btn-primary inline-flex mt-8">Go Home</Link>
        </div>
      </div>
    </div>
  )
}

const FAQS = [
  { q: 'ডেলিভারি পেতে কত সময় লাগে?', a: 'পেমেন্ট ভেরিফাই হলে সাধারণত ৫–৩০ মিনিটে ডেলিভারি হয়। ব্যস্ত সময়ে সর্বোচ্চ ২ ঘণ্টা লাগতে পারে।' },
  { q: 'টপ আপ করতে কী কী তথ্য লাগবে?', a: 'শুধু আপনার Player UID / Character ID আর মোবাইল নম্বর। গেম অ্যাকাউন্টের পাসওয়ার্ড কখনো লাগে না।' },
  { q: 'পেমেন্ট কীভাবে করব?', a: 'bKash বা Nagad Send Money দিয়ে নির্ধারিত নম্বরে টাকা পাঠিয়ে Transaction ID জমা দিন — অ্যাডমিন ম্যানুয়ালি যাচাই করবেন।' },
]

export function Contact() {
  const s = getSettings()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [msg, setMsg] = useState('')
  const [sent, setSent] = useState(false)
  useEffect(() => { document.title = 'যোগাযোগ ও সাপোর্ট | SP TopUp' }, [])
  function submit(e) {
    e.preventDefault()
    if (!name.trim() || !msg.trim()) return
    const list = JSON.parse(localStorage.getItem('sptopup_messages') || '[]')
    list.unshift({ name: name.trim(), email: email.trim(), subject: subject.trim(), message: msg.trim(), createdAt: Date.now() })
    localStorage.setItem('sptopup_messages', JSON.stringify(list))
    setSent(true)
  }
  return (
    <div>
      <DemoBanner />
      {/* Centred H1 + grey subtitle */}
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">যোগাযোগ করুন</h1>
        <p className="text-slate-500 mt-2 max-w-xl mx-auto">অর্ডার সংক্রান্ত যেকোনো সমস্যায় মেসেজ করুন — সাপোর্ট টিম {s.supportHours} উত্তর দেয়।</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-5 mt-8 items-start">
        {/* Left column */}
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-3">
            <Link to="/contact" className="landing-card card-hover p-4 text-center block">
              <span className="inline-flex w-11 h-11 rounded-full bg-[#229ED9] text-white items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M21.9 3.3 2.9 10.6c-1.3.5-1.3 1.3-.2 1.6l4.9 1.5 1.9 5.9c.2.7.1.9.8.9l2.7-.3 4.5 3.3c.6.3 1 .1 1.2-.5l3.5-15.4c.3-1.2-.5-1.8-1.3-1.3zM8.6 13.3l10.7-6.7c.5-.3.9-.1.6.2l-9.1 8.2-.4 3.8-1.8-5.5z" /></svg>
              </span>
              <p className="font-bold text-slate-900 text-sm mt-2">Telegram</p>
              <p className="text-xs text-slate-500">দ্রুত সাপোর্ট</p>
            </Link>
            <Link to="/contact" className="landing-card card-hover p-4 text-center block">
              <span className="inline-flex w-11 h-11 rounded-full bg-[#25D366] text-white items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.1 14.9l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 0 1 12 4zm-3.2 5.2c-.3 0-.7.1-.9.4-.3.4-.7 1-.7 2s.5 1.9 1.3 2.9c.9 1.1 2 2.1 3.4 2.7 1 .5 1.8.6 2.4.4.6-.2 1-.9 1.2-1.6.1-.4 0-.7-.2-.9l-.5-.4c-.2-.2-.5-.3-.8-.1l-.7.5c-.3.2-.6.2-.9 0-.5-.3-1.6-1.3-2-1.8-.3-.4-.2-.7 0-.9l.5-.7c.2-.3.1-.6 0-.8l-.8-1.2c-.2-.3-.5-.5-.8-.5z" /></svg>
              </span>
              <p className="font-bold text-slate-900 text-sm mt-2">WhatsApp</p>
              <p className="text-xs text-slate-500">২৪/৭ সাপোর্ট</p>
            </Link>
          </div>
          <div className="landing-card p-5">
            <h2 className="font-extrabold text-slate-900 text-lg">Get In Touch</h2>
            <div className="space-y-3 mt-4 text-sm">
              <p className="flex items-center gap-3"><span className="w-9 h-9 rounded-full bg-[#EAF2FA] text-[#0B4ED8] flex items-center justify-center font-extrabold shrink-0">@</span><span className="text-slate-600">{s.supportEmail}</span></p>
              <p className="flex items-center gap-3"><span className="w-9 h-9 rounded-full bg-[#EAF2FA] text-[#0B4ED8] flex items-center justify-center font-extrabold shrink-0">☏</span><span className="text-slate-600">{s.supportPhone}</span></p>
              <p className="flex items-center gap-3"><span className="w-9 h-9 rounded-full bg-[#EAF2FA] text-[#0B4ED8] flex items-center justify-center font-extrabold shrink-0">◷</span><span className="text-slate-600">{s.supportHours}</span></p>
              <p className="flex items-center gap-3"><span className="w-9 h-9 rounded-full bg-[#EAF2FA] text-[#0B4ED8] flex items-center justify-center font-extrabold shrink-0">⌖</span><span className="text-slate-600">বাংলাদেশ — অনলাইন সার্ভিস</span></p>
            </div>
          </div>
          <div className="landing-card p-5">
            <h2 className="font-extrabold text-slate-900 text-lg">Follow Us</h2>
            <div className="flex gap-3 mt-4">
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook" className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center font-extrabold">f</a>
              <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube" className="w-10 h-10 rounded-full bg-[#FF0000] text-white flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M23 7.2s-.2-1.6-.9-2.3c-.9-.9-1.9-.9-2.3-1C16.6 3.6 12 3.6 12 3.6s-4.6 0-7.8.3c-.4.1-1.4.1-2.3 1-.7.7-.9 2.3-.9 2.3S.8 9.1.8 11v1.8c0 1.9.2 3.8.2 3.8s.2 1.6.9 2.3c.9.9 2 .9 2.5 1 1.8.2 7.6.3 7.6.3s4.6 0 7.8-.4c.4-.1 1.4-.1 2.3-1 .7-.7.9-2.3.9-2.3s.2-1.9.2-3.8V11c0-1.9-.2-3.8-.2-3.8zM9.8 15.1V8.4l6.2 3.4-6.2 3.3z" /></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Right column: form + immediate-help box */}
        <div className="space-y-5">
          {sent ? (
            <div className="landing-card p-8 text-center">
              <p className="text-xl font-bold text-[#16A34A]">মেসেজ পাঠানো হয়েছে ✓</p>
              <p className="text-slate-500 mt-2">আমাদের সাপোর্ট টিম শীঘ্রই আপনার সাথে যোগাযোগ করবে। অর্ডার আইডি থাকলে ট্র্যাক পেজেও অবস্থা দেখতে পারেন।</p>
              <Link to="/track" className="btn-primary mt-5 inline-flex">অর্ডার ট্র্যাক করুন</Link>
            </div>
          ) : (
            <form onSubmit={submit} className="landing-card p-5 sm:p-6 space-y-4">
              <h2 className="font-extrabold text-slate-900 text-lg">Send us a Message</h2>
              <div><label className="label" htmlFor="cname">নাম *</label><input id="cname" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="আপনার নাম" required /></div>
              <div><label className="label" htmlFor="cemail">ইমেইল *</label><input id="cemail" type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required /></div>
              <div><label className="label" htmlFor="csubject">বিষয়</label><input id="csubject" className="input" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="যেমন: অর্ডার ডেলিভারি হয়নি" /></div>
              <div><label className="label" htmlFor="cmsg">বার্তা *</label><textarea id="cmsg" rows={4} className="input" value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="আপনার সমস্যাটি বিস্তারিত লিখুন…" required /></div>
              <button className="pill-cta w-full">Send Message</button>
            </form>
          )}
          <div className="rounded-xl bg-[#EAF2FA] border border-blue-200 p-5">
            <h3 className="font-extrabold text-slate-900">Need Immediate Help?</h3>
            <p className="text-sm text-slate-600 mt-1">অর্ডার আটকে গেলে অর্ডার আইডি দিয়ে ট্র্যাক করুন, অথবা Telegram/WhatsApp-এ মেসেজ দিন — সাপোর্ট টিম {s.supportHours} উত্তর দেয়।</p>
            <Link to="/track" className="btn-primary inline-flex mt-3 !py-2 text-sm">অর্ডার ট্র্যাক করুন</Link>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <section className="mt-12">
        <div className="section-centre"><h2>Frequently Asked Questions</h2></div>
        <div className="grid sm:grid-cols-3 gap-4 mt-6">
          {FAQS.map((f) => (
            <div key={f.q} className="landing-card p-5">
              <p className="font-bold text-slate-900">{f.q}</p>
              <p className="text-sm text-slate-500 mt-2">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
      <TrustStrip />
    </div>
  )
}

export function Terms() {
  return (
    <Page title="শর্তাবলী">
      <p>১. SP TopUp একটি গেমিং টপ-আপ প্ল্যাটফর্ম। আমরা Free Fire ডায়মন্ড ও PUBG Mobile UC তৃতীয় পক্ষের মাধ্যমে আপনার গেম অ্যাকাউন্টে পৌঁছে দিই।</p>
      <p>২. অর্ডার করার সময় সঠিক Player UID / Character ID দেওয়া গ্রাহকের দায়িত্ব। ভুল UID-এর কারণে ভুল অ্যাকাউন্টে ডেলিভারি হলে SP TopUp দায়ী থাকবে না।</p>
      <p>৩. পেমেন্ট bKash/Nagad Send Money-এর মাধ্যমে করতে হবে। পেমেন্টের পর Transaction ID সঠিকভাবে জমা দিতে হবে। ভুয়া Transaction ID দিলে অর্ডার বাতিল হবে।</p>
      <p>৪. পেমেন্ট ভেরিফাই হওয়ার পর সাধারণত ৫–৩০ মিনিটের মধ্যে ডেলিভারি হয়। ব্যস্ত সময়ে সর্বোচ্চ ২ ঘণ্টা লাগতে পারে।</p>
      <p>৫. দাম যেকোনো সময় পরিবর্তন হতে পারে। অর্ডার সাবমিটের সময়ের দামই চূড়ান্ত।</p>
      <p>৬. SP TopUp Garena বা PUBG-এর অফিসিয়াল পার্টনার নয়। গেম কোম্পানির নীতিমালা পরিবর্তনের কারণে ডেলিভারি বিলম্বিত হলে গ্রাহককে জানানো হবে।</p>
      <p>৭. এই শর্তাবলী যেকোনো সময় পরিবর্তন করা হতে পারে।</p>
    </Page>
  )
}

export function Privacy() {
  return (
    <Page title="গোপনীয়তা নীতি">
      <p>১. আমরা শুধু অর্ডার সম্পন্ন করার জন্য প্রয়োজনীয় তথ্য সংগ্রহ করি: Player UID, মোবাইল নম্বর, Transaction ID ও (অ্যাকাউন্ট খুললে) নাম-ইমেইল।</p>
      <p>২. আপনার গেম অ্যাকাউন্টের পাসওয়ার্ড আমরা কখনো চাই না এবং সংগ্রহ করি না। কেউ SP TopUp-এর নামে পাসওয়ার্ড চাইলে সেটি প্রতারণা — সাথে সাথে জানান।</p>
      <p>৩. আপনার তথ্য তৃতীয় পক্ষের কাছে বিক্রি বা ভাড়া দেওয়া হয় না। অর্ডার ডেলিভারি ও সাপোর্টের কাজ ছাড়া তথ্য ব্যবহার করা হয় না।</p>
      <p>৪. পেমেন্ট তথ্য (bKash/Nagad Transaction ID) শুধু পেমেন্ট যাচাইয়ের কাজে ব্যবহৃত হয়।</p>
      <p>৫. আপনার তথ্য মুছে ফেলতে চাইলে সাপোর্টে যোগাযোগ করুন।</p>
    </Page>
  )
}

export function Refund() {
  return (
    <Page title="রিফান্ড নীতি">
      <p>১. ডেলিভারি সম্পন্ন হওয়ার পর (ডায়মন্ড/UC আপনার অ্যাকাউন্টে পৌঁছে গেলে) রিফান্ড দেওয়া হয় না।</p>
      <p>২. পেমেন্ট ভেরিফাই না হলে বা অর্ডার বাতিল হলে, পেমেন্ট করা টাকা একই নম্বরে ফেরত দেওয়া হবে — সাধারণত ২৪–৭২ ঘণ্টার মধ্যে।</p>
      <p>৩. ভুল UID দেওয়ার কারণে ডেলিভারি ভুল অ্যাকাউন্টে গেলে রিফান্ড দেওয়া সম্ভব নয়।</p>
      <p>৪. ডেলিভারি ২ ঘণ্টার বেশি বিলম্বিত হলে গ্রাহক রিফান্ড বা পুনরায় ডেলিভারি — যেকোনো একটি বেছে নিতে পারবেন।</p>
      <p>৫. রিফান্ডের জন্য অর্ডার আইডি ও Transaction ID সহ সাপোর্টে যোগাযোগ করুন।</p>
    </Page>
  )
}

export function NotFound() {
  useEffect(() => { document.title = 'পেজ পাওয়া যায়নি | SP TopUp' }, [])
  return (
    <div>
      <div className="max-w-xl mx-auto mt-10">
        <div className="landing-card p-8 sm:p-10 text-center">
          <p className="text-6xl font-extrabold text-[#0B4ED8]">404</p>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-4">এই পেজটি পাওয়া যায়নি</h1>
          <p className="text-sm text-slate-500 mt-2">লিংকটি ভুল হতে পারে বা পেজটি সরিয়ে নেওয়া হয়েছে।</p>
          <Link to="/" className="btn-primary inline-flex mt-6">Go Home</Link>
        </div>
      </div>
    </div>
  )
}
