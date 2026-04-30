import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, TrendingUp, Zap } from 'lucide-react'
import Hero from '../components/Hero'
import NewsCard from '../components/NewsCard'
import StatsBar from '../components/StatsBar'
import { articles, categories } from '../data/articles'
import axios from 'axios'

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [newsArticles, setNewsArticles] = useState(articles)
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const activeCategory = searchParams.get('category') || 'All'

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true)
        const { data } = await axios.get('/api/news', { timeout: 3000 })
        if (data && data.length > 0) setNewsArticles(data)
      } catch {
        // Use local dummy data if backend unavailable
      } finally {
        setLoading(false)
      }
    }
    fetchNews()
  }, [])

  const filteredArticles = newsArticles.filter((a) => {
    const matchCategory = activeCategory === 'All' || a.category === activeCategory
    const matchSearch = !searchQuery ||
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchCategory && matchSearch
  })

  const featuredArticle = newsArticles.find((a) => a.featured) || newsArticles[0]
  const gridArticles = filteredArticles.filter((a) => a.id !== featuredArticle?.id)
  const trendingArticles = [...newsArticles].sort((a, b) => b.views - a.views).slice(0, 5)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      {(activeCategory === 'All' && !searchQuery) && (
        <Hero article={featuredArticle} />
      )}

      {/* Stats Bar */}
      <StatsBar />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-4 h-4 text-cyber-cyan" />
              <span className="text-xs font-mono text-cyber-cyan/70 uppercase tracking-widest">Latest Intelligence</span>
            </div>
            <h2 className="text-2xl font-black text-white">
              {activeCategory === 'All' ? 'All Reports' : activeCategory}
            </h2>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search threats, CVEs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-64 bg-cyber-card border border-cyber-border rounded-lg pl-9 pr-4 py-2 text-sm text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-cyber-cyan/50 focus:ring-1 focus:ring-cyber-cyan/20 transition-all"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-1 flex-wrap">
            <SlidersHorizontal className="w-4 h-4 text-slate-500 mr-1" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  if (cat === 'All') {
                    searchParams.delete('category')
                  } else {
                    searchParams.set('category', cat)
                  }
                  setSearchParams(searchParams)
                }}
                className={`text-xs font-mono px-2.5 py-1 rounded border transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-cyber-cyan/20 text-cyber-cyan border-cyber-cyan/50'
                    : 'bg-transparent text-slate-500 border-cyber-border hover:border-cyber-cyan/30 hover:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* News Grid - 3 cols */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="cyber-card animate-pulse">
                    <div className="h-44 bg-cyber-surface" />
                    <div className="p-5 space-y-3">
                      <div className="h-4 bg-cyber-surface rounded w-3/4" />
                      <div className="h-3 bg-cyber-surface rounded" />
                      <div className="h-3 bg-cyber-surface rounded w-5/6" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredArticles.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-4xl mb-4 opacity-30">🔍</div>
                <p className="text-slate-500 font-mono">No threats found matching your criteria</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 animate-fadeIn">
                {(searchQuery || activeCategory !== 'All' ? filteredArticles : gridArticles).map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            )}
          </div>

          {/* Sidebar - 1 col */}
          <div className="space-y-6">
            {/* Trending */}
            <div className="bg-cyber-card border border-cyber-border rounded-lg p-4">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-cyber-border">
                <TrendingUp className="w-4 h-4 text-cyber-cyan" />
                <h3 className="text-sm font-bold text-white">Trending Now</h3>
              </div>
              <div className="space-y-1">
                {trendingArticles.map((article, idx) => (
                  <div key={article.id} className="flex gap-2">
                    <span className="text-xs font-mono font-black text-cyber-cyan/30 pt-3 min-w-[16px]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <NewsCard article={article} variant="compact" />
                  </div>
                ))}
              </div>
            </div>

            {/* Threat Map Placeholder */}
            <div className="bg-cyber-card border border-cyber-border rounded-lg p-4">
              <h3 className="text-sm font-bold text-white mb-3">Live Threat Map</h3>
              <div className="relative h-36 bg-cyber-bg rounded border border-cyber-border overflow-hidden">
                <div className="absolute inset-0 bg-grid opacity-30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl mb-1">🌍</div>
                    <p className="text-xs font-mono text-cyber-cyan/50">47 countries affected</p>
                    <div className="flex items-center justify-center gap-1 mt-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                      <span className="text-[10px] text-red-400">LIVE</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Subscribe */}
            <div className="bg-gradient-to-br from-cyber-cyan/10 to-cyber-purple/10 border border-cyber-cyan/20 rounded-lg p-4">
              <h3 className="text-sm font-bold text-white mb-1">Threat Intelligence Alerts</h3>
              <p className="text-xs text-slate-400 mb-3">Get critical alerts before they go public</p>
              <input
                type="email"
                placeholder="analyst@company.com"
                className="w-full bg-cyber-bg border border-cyber-border rounded px-3 py-1.5 text-xs text-slate-300 placeholder:text-slate-600 mb-2 focus:outline-none focus:border-cyber-cyan/50"
              />
              <button className="w-full bg-cyber-cyan text-cyber-bg text-xs font-bold py-1.5 rounded hover:bg-cyan-400 transition-colors">
                SUBSCRIBE TO ALERTS
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
