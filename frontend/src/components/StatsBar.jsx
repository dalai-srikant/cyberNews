import { TrendingUp, AlertOctagon, Database, Globe } from 'lucide-react'

const stats = [
  { icon: AlertOctagon, label: 'Active Threats', value: '2,847', change: '+12%', color: 'text-red-400' },
  { icon: Database, label: 'CVEs Today', value: '34', change: '+8', color: 'text-orange-400' },
  { icon: TrendingUp, label: 'Incidents/24h', value: '1,293', change: '+5%', color: 'text-yellow-400' },
  { icon: Globe, label: 'Countries Affected', value: '47', change: '+3', color: 'text-cyan-400' },
]

export default function StatsBar() {
  return (
    <div className="bg-cyber-surface border-y border-cyber-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(({ icon: Icon, label, value, change, color }) => (
            <div key={label} className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-lg bg-cyber-card border border-cyber-border flex items-center justify-center ${color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs text-slate-500 font-mono">{label}</div>
                <div className="flex items-baseline gap-1.5">
                  <span className={`text-lg font-black ${color}`}>{value}</span>
                  <span className="text-[10px] text-slate-600">{change}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
