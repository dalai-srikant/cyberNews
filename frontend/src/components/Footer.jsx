import { Shield, Terminal, Github, Twitter, Rss } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-cyber-surface border-t border-cyber-border mt-20">
      {/* Top border glow */}
      <div className="h-px bg-gradient-to-r from-transparent via-cyber-cyan/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center">
                <Shield className="w-4 h-4 text-cyber-cyan" />
              </div>
              <div>
                <span className="text-lg font-black text-white">Cyber</span>
                <span className="text-lg font-black text-cyber-cyan">News</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Your trusted source for real-time cybersecurity intelligence, threat analysis, vulnerability reports, and security research.
            </p>
            <div className="flex items-center gap-1 mt-3">
              <Terminal className="w-3 h-3 text-cyber-cyan/50" />
              <span className="text-xs font-mono text-cyber-cyan/50">v2.4.1 | Updated hourly | 99.9% uptime</span>
            </div>
          </div>

          {/* Coverage */}
          <div>
            <h4 className="text-xs font-mono font-bold text-cyber-cyan/80 uppercase tracking-widest mb-4">Coverage</h4>
            <ul className="space-y-2">
              {['Threat Intelligence', 'Vulnerability Research', 'Data Breaches', 'Security Policy', 'APT Tracking', 'Malware Analysis'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-slate-400 hover:text-cyber-cyan transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-mono font-bold text-cyber-cyan/80 uppercase tracking-widest mb-4">Resources</h4>
            <ul className="space-y-2">
              {['CVE Database', 'MITRE ATT&CK', 'Threat Map', 'Security Advisories', 'RSS Feed', 'API Access'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-slate-400 hover:text-cyber-cyan transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-cyber-border/50 gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <span className="font-mono">©2024 CyberNews Intelligence</span>
            <span>·</span>
            <a href="#" className="hover:text-cyber-cyan transition-colors">Privacy</a>
            <span>·</span>
            <a href="#" className="hover:text-cyber-cyan transition-colors">Terms</a>
            <span>·</span>
            <a href="#" className="hover:text-cyber-cyan transition-colors">Contact</a>
          </div>
          <div className="flex items-center gap-3">
            {[
              { Icon: Github, label: 'GitHub' },
              { Icon: Twitter, label: 'Twitter' },
              { Icon: Rss, label: 'RSS' },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                className="w-8 h-8 rounded border border-cyber-border text-slate-500 hover:text-cyber-cyan hover:border-cyber-cyan/50 flex items-center justify-center transition-all"
                aria-label={label}
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
