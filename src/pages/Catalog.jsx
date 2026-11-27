import { useEffect, useMemo, useState } from 'react'
import { getProducts } from '../lib/store.js'
import { ProductCard, DemoBanner } from '../components/Layout.jsx'
import { FF_CATEGORIES, PUBG_CATEGORIES } from '../data/products.js'

function CatalogPage({ game, title, sub, categories }) {
  const [products, setProducts] = useState([])
  const [cat, setCat] = useState('all')
  const [q, setQ] = useState('')
  useEffect(() => { setProducts(getProducts()); document.title = `${title} | SP TopUp` }, [title])
  const list = useMemo(() => products.filter((p) =>
    p.game === game && (cat === 'all' || p.category === cat) &&
    (q === '' || p.name.toLowerCase().includes(q.toLowerCase()) || p.qty.includes(q))
  ), [products, game, cat, q])
  return (
    <div>
      <DemoBanner />
      <h1 className="text-3xl font-extrabold text-white">{title}</h1>
      <p className="text-slate-400 mt-1">{sub}</p>
      <input className="input mt-5 max-w-md" placeholder="প্যাকেজ খুঁজুন… (যেমন: 115, Weekly, 660 UC)" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="flex flex-wrap gap-2 mt-4">
        <button onClick={() => setCat('all')} className={`px-4 py-2 rounded-full text-sm font-bold ${cat === 'all' ? 'grad-btn text-white' : 'glass text-slate-300'}`}>সবগুলো</button>
        {categories.map((c) => (
          <button key={c.id} onClick={() => setCat(c.id)} className={`px-4 py-2 rounded-full text-sm font-bold ${cat === c.id ? 'grad-btn text-white' : 'glass text-slate-300'}`}>{c.nameBn}</button>
        ))}
      </div>
      {list.length === 0 ? (
        <div className="glass rounded-2xl p-10 text-center text-slate-400 mt-6">এই ক্যাটাগরিতে কোনো প্যাকেজ পাওয়া যায়নি।</div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6">
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
      <p className="text-xs text-slate-500 mt-6">দামগুলো শুরু-দাম; অ্যাডমিন প্যানেল থেকে যেকোনো সময় পরিবর্তন করা যায়। ডেলিভারির জন্য শুধু UID/Character ID দরকার — পাসওয়ার্ড কখনো চাওয়া হয় না।</p>
    </div>
  )
}

export function FreeFirePage() {
  return <CatalogPage game="ff" title="ফ্রি ফায়ার টপ আপ" sub="ডায়মন্ড, উইকলি/মান্থলি মেম্বারশিপ, লেভেল আপ পাস ও লাইক সার্ভিস — BD সার্ভার, UID দিয়ে টপ আপ।" categories={FF_CATEGORIES} />
}
export function PubgPage() {
  return <CatalogPage game="pubg" title="PUBG Mobile UC" sub="UC প্যাকেজ ও রয়্যাল পাস — Character ID দিয়ে টপ আপ।" categories={PUBG_CATEGORIES} />
}
