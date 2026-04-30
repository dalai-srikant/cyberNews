import { Link } from 'react-router-dom'
import { Clock, Eye, AlertTriangle, ArrowRight } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { categoryColors, severityColors } from '../data/articles'

export default function NewsCard({ article, variant = 'default' }) {
  const catStyle = categoryColors[article.category] || categoryColors.Research
  const sevStyle = severityColors[article.severity] || severityColors.medium

  if (variant === 'compact') {
    return (
      <Link
        to={`/article/${article.slug}`}
        className="flex gap-3 p-3 rounded-lg hover:bg-cyber-card/50 transition-all duration-200 group border border-transparent hover:border-cyber-border"
      >
        <div className={`w-1 rounded-full flex-shrink-0 ${catStyle.text.replace('text-', 'bg-')}`} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-1">
            <span className={`text-[10px] font-mono font-bold ${catStyle.text}`}>{article.category}</span>
            <span className="text-slate-700">·</span>
            <span className="text-[10px] text-slate-500">{formatDistanceToNow(new Date(article.date), { addSuffix: true })}</span>
          </div>
          <h4 className="text-sm font-semibold text-slate-200 group-hover:text-cyber-cyan transition-colors line-clamp-2 leading-snug">
            {article.title}
          </h4>
        </div>
      </Link>
    )
  }

  return (
    <Link to={`/article/${article.slug}`} className="block cyber-card group">
      {/* Card Header Accent */}
      <div className={`h-0.5 w-full ${catStyle.text.replace('text-', 'bg-')} opacity-60`} />

      {/* Image Placeholder */}
      <div className="relative h-44 bg-gradient-to-br from-cyber-surface to-cyber-bg overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={`text-6xl opacity-10 font-black ${catStyle.text}`}>
            {article.category === 'Threats' && '⚠'}
            {article.category === 'Vulnerabilities' && '🔓'}
            {article.category === 'Breaches' && '💀'}
            {article.category === 'Research' && '🔬'}
            {article.category === 'Policy' && '⚖'}
          </div>
        </div>
        {/* Corner accent */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <span className={`category-badge border ${sevStyle.bg} ${sevStyle.text} ${sevStyle.border} text-[10px]`}>
            <AlertTriangle className="inline w-2 h-2 mr-0.5" />
            {sevStyle.label}
          </span>
        </div>
        {/* Category badge */}
        <div className="absolute bottom-3 left-3">
          <span className={`category-badge border ${catStyle.bg} ${catStyle.text} ${catStyle.border}`}>
            {article.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-base font-bold text-white group-hover:text-cyber-cyan transition-colors duration-200 leading-snug mb-2 line-clamp-2">
          {article.title}
        </h3>

        <p className="text-sm text-slate-400 leading-relaxed line-clamp-2 mb-4">
          {article.excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {article.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-mono bg-cyber-surface text-slate-500 border border-cyber-border px-1.5 py-0.5 rounded"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-cyber-border/50">
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <div className="flex items-center gap-1">
              <div className="w-5 h-5 rounded-full bg-gradient-to-br from-cyber-cyan/30 to-cyber-purple/30 border border-cyber-cyan/20 flex items-center justify-center text-[8px] font-bold text-cyber-cyan">
                {article.author[0]}
              </div>
              <span>{article.author.split(' ')[0]}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{article.readTime}m</span>
            </div>
            <div className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              <span>{(article.views / 1000).toFixed(1)}k</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs text-cyber-cyan/60 group-hover:text-cyber-cyan transition-colors">
            <span className="font-mono text-[10px]">READ</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  )
}
