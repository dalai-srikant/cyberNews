import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Clock, Eye, AlertTriangle, Tag, Share2, BookOpen } from 'lucide-react'
import { formatDistanceToNow, format } from 'date-fns'
import { articles, categoryColors, severityColors } from '../data/articles'
import NewsCard from '../components/NewsCard'

export default function ArticleDetail() {
  const { slug } = useParams()
  const article = articles.find((a) => a.slug === slug)

  if (!article) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 opacity-30">404</div>
          <p className="text-slate-400 font-mono mb-6">Article not found in threat database</p>
          <Link to="/" className="cyber-btn-primary">← Return to Intelligence Feed</Link>
        </div>
      </div>
    )
  }

  const catStyle = categoryColors[article.category] || categoryColors.Research
  const sevStyle = severityColors[article.severity] || severityColors.medium
  const relatedArticles = articles
    .filter((a) => a.id !== article.id && a.category === article.category)
    .slice(0, 3)

  const contentLines = article.content.split('\n').filter(Boolean)

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyber-cyan transition-colors mb-8 font-mono"
        >
          <ArrowLeft className="w-4 h-4" />
          BACK TO FEED
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Article Content */}
          <article className="lg:col-span-3">
            {/* Article Header */}
            <div className="mb-8">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className={`category-badge border ${catStyle.bg} ${catStyle.text} ${catStyle.border}`}>
                  {article.category}
                </span>
                <span className={`category-badge border ${sevStyle.bg} ${sevStyle.text} ${sevStyle.border}`}>
                  <AlertTriangle className="inline w-2.5 h-2.5 mr-1" />
                  {sevStyle.label} SEVERITY
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-4">
                {article.title}
              </h1>

              {/* Excerpt */}
              <p className="text-lg text-slate-300 leading-relaxed border-l-2 border-cyber-cyan pl-4 mb-6">
                {article.excerpt}
              </p>

              {/* Meta bar */}
              <div className="flex flex-wrap items-center gap-4 py-4 border-y border-cyber-border text-sm text-slate-400">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyber-cyan/30 to-cyber-purple/30 border border-cyber-cyan/30 flex items-center justify-center text-sm font-bold text-cyber-cyan">
                    {article.author[0]}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{article.author}</div>
                    <div className="text-xs text-slate-500">{article.authorRole}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 ml-auto flex-wrap">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span className="text-xs">{format(new Date(article.date), 'MMM d, yyyy')}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span className="text-xs">{article.readTime} min read</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    <span className="text-xs">{article.views.toLocaleString()} views</span>
                  </div>
                  <button className="flex items-center gap-1 text-cyber-cyan hover:text-cyan-400 transition-colors">
                    <Share2 className="w-3.5 h-3.5" />
                    <span className="text-xs">Share</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Article Body */}
            <div className="bg-cyber-card border border-cyber-border rounded-xl p-8 mb-8">
              <div className="prose prose-invert max-w-none">
                {contentLines.map((line, idx) => {
                  if (line.startsWith('**') && line.endsWith('**')) {
                    return (
                      <h2 key={idx} className="text-xl font-bold text-cyber-cyan mt-8 mb-3 first:mt-0 flex items-center gap-2">
                        <span className="w-1 h-6 bg-cyber-cyan rounded-full inline-block" />
                        {line.replace(/\*\*/g, '')}
                      </h2>
                    )
                  }
                  if (line.match(/^\d+\.\s/)) {
                    return (
                      <div key={idx} className="flex gap-3 mb-2">
                        <span className="text-cyber-cyan font-mono font-bold text-sm min-w-[24px]">
                          {line.match(/^\d+/)[0]}.
                        </span>
                        <p className="text-slate-300 text-base leading-relaxed">
                          {line.replace(/^\d+\.\s/, '').replace(/\*\*(.*?)\*\*/g, '$1')}
                        </p>
                      </div>
                    )
                  }
                  if (line.startsWith('- ')) {
                    return (
                      <div key={idx} className="flex gap-2 mb-1.5 ml-4">
                        <span className="text-cyber-cyan mt-2 text-xs">▸</span>
                        <p className="text-slate-300 text-base leading-relaxed">{line.replace('- ', '')}</p>
                      </div>
                    )
                  }
                  return (
                    <p key={idx} className="text-slate-300 text-base leading-relaxed mb-4">
                      {line.replace(/\*\*(.*?)\*\*/g, '$1')}
                    </p>
                  )
                })}
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2 mb-8">
              <Tag className="w-4 h-4 text-slate-500" />
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono bg-cyber-card text-slate-400 border border-cyber-border px-2.5 py-1 rounded hover:border-cyber-cyan/50 hover:text-cyber-cyan cursor-pointer transition-all"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Threat Summary Card */}
            <div className={`rounded-lg border p-4 ${sevStyle.bg} ${sevStyle.border}`}>
              <div className={`flex items-center gap-2 mb-3 ${sevStyle.text}`}>
                <AlertTriangle className="w-4 h-4" />
                <span className="text-sm font-bold font-mono">THREAT SUMMARY</span>
              </div>
              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-500">Severity</span>
                  <span className={sevStyle.text}>{sevStyle.label}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Category</span>
                  <span className="text-slate-300">{article.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Read Time</span>
                  <span className="text-slate-300">{article.readTime}m</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Published</span>
                  <span className="text-slate-300">
                    {formatDistanceToNow(new Date(article.date), { addSuffix: true })}
                  </span>
                </div>
              </div>
            </div>

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
              <div className="bg-cyber-card border border-cyber-border rounded-lg p-4">
                <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                  <span className="w-1 h-4 bg-cyber-cyan rounded-full" />
                  Related Threats
                </h3>
                <div className="space-y-1">
                  {relatedArticles.map((a) => (
                    <NewsCard key={a.id} article={a} variant="compact" />
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  )
}
