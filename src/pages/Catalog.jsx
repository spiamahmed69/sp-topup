import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getProducts } from '../lib/store.js'
import { ProductCard, DemoBanner } from '../components/Layout.jsx'
import { FF_CATEGORIES, PUBG_CATEGORIES } from '../data/products.js'

function CatalogPage({ game, title, sub, categories }) {
  const [products, setProducts] = useState([])
  const [params, setParams] = useSearchParams()
  const [cat, setCat] = useState(params.get('cat') || 'all')
  useEffect(() => { setProducts(getProducts()); document.title = `${title} | SP TopUp` }, [title])
  useEffect(() => { setCat(params.get('cat') || 'all') }, [params])
  const list = useMemo(() => products.filter((p) =>
    p.game === game && (cat === 'all' || p.category === cat)
  ), [products, game, cat])
  function pickCat(id) {
    setCat(id)
    if (id === 'all') setParams({}, { replace: true })
    else setParams({ cat: id }, { replace: true })
  }
  return (
    <div>
      <DemoBanner />
      {/* Left-aligned bold uppercase heading */}
      <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-slate-900">{title}</h1>
      <p className="text-sm text-slate-500 mt-2">{sub}</p>

      {/* Category pills */}
      <div className="flex flex-wrap gap-2 mt-5">
        <button onClick={() => pickCat('all')} className={`tab-pill ${cat === 'all' ? 'grad-btn text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>সবগুলো</button>
        {categories.map((c) => (
          <button key={c.id} onClick={() => pickCat(c.id)} className={`tab-pill ${cat === c.id ? 'grad-btn text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>{c.nameBn}</button>
        ))}
      </div>

      <p className="text-sm text-slate-500 mt-5">{list.length}টি প্যাকেজ পাওয়া গেছে</p>
      {list.length === 0 ? (
        <div className="landing-card p-10 text-center text-slate-500 mt-4">এই ক্যাটাগরিতে কোনো প্যাকেজ পাওয়া যায়নি।</div>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-4 mt-4">
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
      <p className="text-xs text-slate-500 mt-6">দামগুলো শুরু-দাম; প্যাকেজে ক্লিক করলে দাম দেখা যাবে। অ্যাডমিন প্যানেল থেকে যেকোনো সময় দাম পরিবর্তন করা যায়। ডেলিভারির জন্য শুধু UID/Character ID দরকার — পাসওয়ার্ড কখনো চাওয়া হয় না।</p>
    </div>
  )
}

export function FreeFirePage() {
  return <CatalogPage game="ff" title="Free Fire Topup" sub="ডায়মন্ড, উইকলি/মান্থলি মেম্বারশিপ, লেভেল আপ পাস ও লাইক সার্ভিস — BD সার্ভার, UID দিয়ে টপ আপ।" categories={FF_CATEGORIES} />
}
export function PubgPage() {
  return <CatalogPage game="pubg" title="PUBG Topup" sub="UC প্যাকেজ ও রয়্যাল পাস — Character ID দিয়ে টপ আপ।" categories={PUBG_CATEGORIES} />
}

export function AllProductsPage() {
  const [products, setProducts] = useState([])
  useEffect(() => { setProducts(getProducts()); document.title = 'সব টপ আপ | SP TopUp' }, [])
  return (
    <div>
      <DemoBanner />
      <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-slate-900">All Topup</h1>
      <p className="text-sm text-slate-500 mt-2">Free Fire ডায়মন্ড ও PUBG Mobile UC — সব প্যাকেজ এক জায়গায়। প্যাকেজে ক্লিক করলে দাম ও বিস্তারিত দেখা যাবে।</p>
      <p className="text-sm text-slate-500 mt-5">{products.length}টি প্যাকেজ পাওয়া গেছে</p>
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-4 mt-4">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}
