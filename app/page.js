'use client'
import { useState } from 'react'
export default function Home() {
  const [query, setQuery] = useState('')
  const [ville, setVille] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const rechercher = async () => {
    if (!query) return
    setLoading(true)
    setResults([])
    const searchQuery = ville ? query + ' ' + ville : query
    const res = await fetch('/api/search?query=' + encodeURIComponent(searchQuery))
    const data = await res.json()
    setResults(data.places || [])
    setLoading(false)
  }
  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-3">LeadHunt</h1>
        <p className="text-gray-400 text-lg mb-8">Trouve n'importe quelle entreprise en France.</p>
        <div className="flex gap-3 mb-4">
          <input className="flex-1 bg-gray-800 rounded-xl px-4 py-3 outline-none" placeholder="restaurants, coiffeurs..." value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === 'Enter' && rechercher()} />
          <input className="w-48 bg-gray-800 rounded-xl px-4 py-3 outline-none" placeholder="Ville" value={ville} onChange={e => setVille(e.target.value)} onKeyDown={e => e.key === 'Enter' && rechercher()} />
          <button onClick={rechercher} className="bg-blue-600 px-6 py-3 rounded-xl font-medium">{loading ? '...' : 'Rechercher'}</button>
        </div>
        <div className="flex flex-col gap-4">
          {results.map((place, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-5">
              <div className="flex justify-between mb-2">
                <h2 className="text-xl font-semibold">{place.displayName?.text}</h2>
                {place.rating && <span className="bg-yellow-500 text-black px-2 py-1 rounded text-sm font-bold">{place.rating}</span>}
              </div>
              <p className="text-gray-400 text-sm mb-2">{place.formattedAddress}</p>
              <div className="flex flex-wrap gap-3 text-sm">
                {place.nationalPhoneNumber && <span className="text-blue-400">{place.nationalPhoneNumber}</span>}
                {place.websiteUri && <a href={place.websiteUri} target="_blank" rel="noreferrer" className="text-green-400">Site web</a>}
                {place.siren && <span className="text-gray-400">SIREN: {place.siren}</span>}
                {place.dirigeant && <span className="text-purple-400">Dir: {place.dirigeant}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
