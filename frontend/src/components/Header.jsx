import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Shield, Terminal, Menu, X, Radio, Bell, LogIn, LogOut, User, ChevronDown } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Threats', path: '/?category=Threats' },
  { label: 'Vulnerabilities', path: '/?category=Vulnerabilities' },
  { label: 'Breaches', path: '/?category=Breaches' },
  { label: 'Research', path: '/?category=Research' },
  { label: 'Policy', path: '/?category=Policy' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [time, setTime] = useState(new Date())
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const userMenuRef = useRef(null)
  const location = useLocation()
  const { user, logout } = useAuth()

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-cyber-bg/95 backdrop-blur-md border-b border-cyber-border shadow-lg shadow-black/50'
        : 'bg-transparent'
    }`}>
      {/* Top Alert Bar */}
      <div className="bg-red-900/80 border-b border-red-700/50 px-4 py-1">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Radio className="w-3 h-3 text-red-400 animate-pulse" />
            <span className="text-xs font-mono text-red-300">
              THREAT LEVEL: <span className="text-red-400 font-bold">ELEVATED</span>
              <span className="mx-2 text-red-600">|</span>
              Active threats detected in 14 sectors
            </span>
          </div>
          <span className="text-xs font-mono text-red-400/70">
            {time.toUTCString().replace('GMT', 'UTC')}
          </span>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-9 h-9 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center group-hover:bg-cyber-cyan/20 transition-colors">
                <Shield className="w-5 h-5 text-cyber-cyan" />
              </div>
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-cyber-bg animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-xl font-black tracking-tight text-white">Cyber</span>
                <span className="text-xl font-black tracking-tight text-cyber-cyan text-glow-cyan">News</span>
              </div>
              <div className="flex items-center gap-1 -mt-1">
                <Terminal className="w-2.5 h-2.5 text-cyber-cyan/60" />
                <span className="text-[9px] font-mono text-cyber-cyan/60 tracking-widest uppercase">Intelligence Feed</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path || location.search.includes(link.label)
              return (
                <Link
                  key={link.label}
                  to={link.path}
                  className={`nav-link px-3 py-2 rounded text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-cyber-cyan bg-cyber-cyan/10'
                      : 'text-slate-400 hover:text-cyber-cyan hover:bg-cyber-cyan/5'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2">
            <button className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-cyber-cyan border border-cyber-cyan/30 px-3 py-1.5 rounded hover:bg-cyber-cyan/10 transition-colors">
              <Bell className="w-3 h-3" />
              ALERTS
            </button>

            {user ? (
              /* Logged-in user pill */
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 bg-cyber-card border border-cyber-border hover:border-cyber-cyan/40 rounded-lg px-3 py-1.5 transition-all"
                >
                  <div className="w-6 h-6 rounded-full bg-cyber-cyan/20 border border-cyber-cyan/40 flex items-center justify-center text-[11px] font-bold text-cyber-cyan">
                    {user.avatarInitial}
                  </div>
                  <div className="hidden sm:block text-left">
                    <div className="text-xs font-semibold text-slate-200 leading-none">{user.name}</div>
                    <div className="text-[10px] font-mono text-slate-500 leading-none mt-0.5 uppercase">{user.role}</div>
                  </div>
                  <ChevronDown className={`w-3 h-3 text-slate-500 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown */}
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-cyber-card border border-cyber-border rounded-lg shadow-xl shadow-black/50 py-1 z-50">
                    <div className="px-3 py-2 border-b border-cyber-border">
                      <div className="text-xs font-semibold text-slate-200 truncate">{user.email}</div>
                      <div className="text-[10px] font-mono text-cyber-cyan/70 uppercase mt-0.5">{user.role} access</div>
                    </div>
                    <button
                      onClick={() => { logout(); setUserMenuOpen(false) }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-400 hover:text-red-400 hover:bg-red-400/5 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="font-mono text-xs">DISCONNECT</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Login button */
              <Link
                to="/login"
                className="flex items-center gap-1.5 text-xs font-mono text-cyber-cyan border border-cyber-cyan/30 px-3 py-1.5 rounded hover:bg-cyber-cyan/10 transition-colors"
              >
                <LogIn className="w-3 h-3" />
                <span className="hidden sm:inline">LOGIN</span>
              </Link>
            )}

            <button
              className="md:hidden p-2 text-slate-400 hover:text-cyber-cyan transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-cyber-surface border-t border-cyber-border">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                className="block px-3 py-2 rounded text-sm font-medium text-slate-400 hover:text-cyber-cyan hover:bg-cyber-cyan/10 transition-all"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
