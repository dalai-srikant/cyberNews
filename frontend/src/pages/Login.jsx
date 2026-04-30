import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Shield, Lock, Mail, Eye, EyeOff, Terminal, AlertTriangle, ArrowRight, CheckCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const DEMO_ACCOUNTS = [
  { label: 'Admin', email: 'admin@cybernews.io', password: 'admin123', role: 'admin', color: 'text-cyber-cyan' },
  { label: 'Analyst', email: 'analyst@cybernews.io', password: 'analyst123', role: 'analyst', color: 'text-purple-400' },
]

export default function Login() {
  const { login, user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [typedText, setTypedText] = useState('')

  const terminalText = 'INITIALIZING SECURE AUTHENTICATION PROTOCOL...'

  // Redirect if already logged in
  useEffect(() => {
    if (user) navigate(from, { replace: true })
  }, [user, navigate, from])

  // Terminal typing effect
  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      if (i < terminalText.length) {
        setTypedText(terminalText.slice(0, i + 1))
        i++
      } else {
        clearInterval(timer)
      }
    }, 40)
    return () => clearInterval(timer)
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      setSuccess(true)
      setTimeout(() => navigate(from, { replace: true }), 800)
    } catch (err) {
      setError(err.response?.data?.error || 'Authentication failed. Check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  const fillDemo = (account) => {
    setEmail(account.email)
    setPassword(account.password)
    setError('')
  }

  return (
    <div className="min-h-screen bg-cyber-bg flex items-center justify-center relative overflow-hidden px-4">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid opacity-30" />

      {/* Ambient glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-cyber-cyan/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />

      {/* Decorative corner brackets */}
      <div className="absolute top-8 left-8 w-12 h-12 border-t-2 border-l-2 border-cyber-cyan/30" />
      <div className="absolute top-8 right-8 w-12 h-12 border-t-2 border-r-2 border-cyber-cyan/30" />
      <div className="absolute bottom-8 left-8 w-12 h-12 border-b-2 border-l-2 border-cyber-cyan/30" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-b-2 border-r-2 border-cyber-cyan/30" />

      <div className="relative w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3 mb-6 group">
            <div className="w-10 h-10 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center group-hover:bg-cyber-cyan/20 transition-colors">
              <Shield className="w-5 h-5 text-cyber-cyan" />
            </div>
            <div className="text-left">
              <div>
                <span className="text-xl font-black text-white">Cyber</span>
                <span className="text-xl font-black text-cyber-cyan">News</span>
              </div>
              <div className="text-[9px] font-mono text-cyber-cyan/50 tracking-widest uppercase -mt-1">Intelligence Feed</div>
            </div>
          </Link>

          {/* Terminal line */}
          <div className="bg-cyber-surface border border-cyber-border rounded px-3 py-2 mb-4 text-left">
            <div className="flex items-center gap-2">
              <Terminal className="w-3 h-3 text-cyber-cyan/50 flex-shrink-0" />
              <span className="text-xs font-mono text-cyber-cyan/70">
                {typedText}
                <span className="cursor-blink" />
              </span>
            </div>
          </div>

          <h1 className="text-2xl font-black text-white">Secure Access Portal</h1>
          <p className="text-sm text-slate-500 mt-1">Authenticate to access threat intelligence</p>
        </div>

        {/* Card */}
        <div className="bg-cyber-card border border-cyber-border rounded-2xl p-8 shadow-2xl shadow-black/50">
          {/* Lock icon */}
          <div className="flex justify-center mb-6">
            <div className={`relative w-16 h-16 rounded-2xl border flex items-center justify-center transition-all duration-500 ${
              success
                ? 'bg-green-400/10 border-green-400/50'
                : 'bg-cyber-surface border-cyber-cyan/30'
            }`}>
              {success
                ? <CheckCircle className="w-8 h-8 text-green-400" />
                : <Lock className={`w-8 h-8 transition-colors ${loading ? 'text-cyber-cyan animate-pulse' : 'text-cyber-cyan/70'}`} />
              }
              {/* Pulse ring */}
              {loading && (
                <div className="absolute inset-0 rounded-2xl border border-cyber-cyan/30 animate-ping" />
              )}
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 mb-5">
              <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0" />
              <p className="text-sm text-red-400 font-mono">{error}</p>
            </div>
          )}

          {/* Success */}
          {success && (
            <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-lg px-4 py-3 mb-5">
              <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
              <p className="text-sm text-green-400 font-mono">ACCESS GRANTED — Redirecting...</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-xs font-mono font-semibold text-cyber-cyan/70 uppercase tracking-widest mb-2">
                Identity
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError('') }}
                  placeholder="operator@agency.gov"
                  required
                  disabled={loading || success}
                  className="w-full bg-cyber-surface border border-cyber-border rounded-lg pl-10 pr-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 font-mono focus:outline-none focus:border-cyber-cyan/60 focus:ring-1 focus:ring-cyber-cyan/20 transition-all disabled:opacity-50"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-mono font-semibold text-cyber-cyan/70 uppercase tracking-widest mb-2">
                Passphrase
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError('') }}
                  placeholder="••••••••••••"
                  required
                  disabled={loading || success}
                  className="w-full bg-cyber-surface border border-cyber-border rounded-lg pl-10 pr-10 py-3 text-sm text-slate-200 placeholder:text-slate-600 font-mono focus:outline-none focus:border-cyber-cyan/60 focus:ring-1 focus:ring-cyber-cyan/20 transition-all disabled:opacity-50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || success}
              className="w-full relative flex items-center justify-center gap-2 bg-cyber-cyan text-cyber-bg font-bold py-3 rounded-lg hover:bg-cyan-400 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed group overflow-hidden"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-cyber-bg/30 border-t-cyber-bg rounded-full animate-spin" />
                  <span className="font-mono text-sm">AUTHENTICATING...</span>
                </>
              ) : success ? (
                <>
                  <CheckCircle className="w-4 h-4" />
                  <span className="font-mono text-sm">ACCESS GRANTED</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span className="font-mono text-sm tracking-wider">AUTHENTICATE</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-cyber-border" />
            <span className="text-[10px] font-mono text-slate-600 uppercase tracking-widest">Demo Access</span>
            <div className="flex-1 h-px bg-cyber-border" />
          </div>

          {/* Demo credentials */}
          <div className="grid grid-cols-2 gap-2">
            {DEMO_ACCOUNTS.map((account) => (
              <button
                key={account.role}
                type="button"
                onClick={() => fillDemo(account)}
                disabled={loading || success}
                className="group flex flex-col items-start gap-1 bg-cyber-surface hover:bg-cyber-border/40 border border-cyber-border hover:border-cyber-cyan/30 rounded-lg p-3 transition-all disabled:opacity-50 text-left"
              >
                <div className="flex items-center gap-1.5 w-full">
                  <span className={`text-xs font-mono font-bold ${account.color}`}>{account.label}</span>
                  <ArrowRight className="w-3 h-3 text-slate-600 group-hover:text-slate-400 ml-auto transition-colors" />
                </div>
                <span className="text-[10px] font-mono text-slate-500 truncate w-full">{account.email}</span>
                <span className="text-[10px] font-mono text-slate-600">{account.password}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <Link to="/" className="text-xs font-mono text-slate-600 hover:text-cyber-cyan transition-colors">
            ← Return to Public Feed
          </Link>
          <p className="text-[10px] font-mono text-slate-700 mt-2">
            All access attempts are logged and monitored
          </p>
        </div>
      </div>
    </div>
  )
}
