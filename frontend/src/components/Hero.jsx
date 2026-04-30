import { Link } from 'react-router-dom'
import { ArrowRight, AlertTriangle, Clock, Eye } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { categoryColors, severityColors } from '../data/articles'

export default function Hero({ article }) {
  if (!article) return null

  const catStyle = categoryColors[article.category] || categoryColors.Research
  const sevStyle = severityColors[article.severity] || severityColors.medium

  return (
    <div className="relative min-h-[560px] flex items-end overflow-hidden bg-cyber-surface">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid opacity-40" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-cyber-bg via-cyber-bg/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-cyber-bg/60 via-transparent to-transparent" />

      {/* Decorative Circuit Lines */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 600 500" className="w-full h-full" fill="none">
          <path d="M0 100 H200 V200 H400 V100 H600" stroke="#00d4ff" strokeWidth="1" />
          <path d="M0 250 H150 V350 H350 V250 H600" stroke="#8b5cf6" strokeWidth="1" />
          <path d="M0 400 H100 V300 H300 V400 H600" stroke="#00d4ff" strokeWidth="0.5" />
          <circle cx="200" cy="100" r="4" fill="#00d4ff" />
          <circle cx="400" cy="200" r="4" fill="#00d4ff" />
          <circle cx="150" cy="250" r="4" fill="#8b5cf6" />
          <circle cx="350" cy="350" r="4" fill="#8b5cf6" />
          <circle cx="100" cy="400" r="3" fill="#00d4ff" />
          <circle cx="300" cy="300" r="3" fill="#00d4ff" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-32 w-full">
        <div className="max-w-3xl">
          {/* Labels */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-xs font-mono bg-red-500 text-white px-2 py-0.5 rounded animate-pulse-slow">
              ⚡ BREAKING
            </span>
            <span className={`category-badge border ${catStyle.bg} ${catStyle.text} ${catStyle.border}`}>
              {article.category}
            </span>
            <span className={`category-badge border ${sevStyle.bg} ${sevStyle.text} ${sevStyle.border}`}>
              <AlertTriangle className="inline w-2.5 h-2.5 mr-1" />
              {sevStyle.label}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-4">
            {article.title}
          </h1>

          {/* Excerpt */}
          <p className="text-lg text-slate-300 leading-relaxed mb-6 max-w-2xl">
            {article.excerpt}
          </p>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 mb-8">
            <div className="flex items-center gap-1.5">
              <div className="w-6 h-6 rounded-full bg-cyber-cyan/20 border border-cyber-cyan/30 flex items-center justify-center text-xs font-bold text-cyber-cyan">
                {article.author[0]}
              </div>
              <span>{article.author}</span>
              <span className="text-slate-600">·</span>
              <span className="text-slate-500">{article.authorRole}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{formatDistanceToNow(new Date(article.date), { addSuffix: true })}</span>
            </div>
            <div className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              <span>{article.views.toLocaleString()} views</span>
            </div>
            <span>{article.readTime} min read</span>
          </div>

          {/* CTA */}
          <Link
            to={`/article/${article.slug}`}
            className="inline-flex items-center gap-2 bg-cyber-cyan text-cyber-bg font-bold px-6 py-3 rounded-lg hover:bg-cyan-400 transition-all duration-200 group"
          >
            Read Full Report
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Bottom Scan Line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-cyan/50 to-transparent" />
    </div>
  )
}
