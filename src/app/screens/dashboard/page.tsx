import { BarChart3, Users, MessageSquare, TrendingUp, ArrowUp, ArrowDown } from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Dashboard</h1>
        <p className="text-xl text-gray-600">
          The central command center for Chatverce. Real-time metrics, quick actions, and performance overview.
        </p>
      </div>

      {/* Preview */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Preview</h2>
        <div className="border rounded-xl overflow-hidden bg-gray-50 p-6">
          {/* Mock Dashboard */}
          <div className="bg-white rounded-lg border p-6 space-y-6">
            {/* Stats Row */}
            <div className="grid grid-cols-4 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-500">Total Conversations</span>
                  <MessageSquare size={16} className="text-gray-400" />
                </div>
                <div className="text-2xl font-bold">12,847</div>
                <div className="text-xs text-emerald-600 flex items-center gap-1">
                  <ArrowUp size={12} /> 12% from last week
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-500">Active Users</span>
                  <Users size={16} className="text-gray-400" />
                </div>
                <div className="text-2xl font-bold">3,241</div>
                <div className="text-xs text-emerald-600 flex items-center gap-1">
                  <ArrowUp size={12} /> 8% from last week
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-500">Response Rate</span>
                  <TrendingUp size={16} className="text-gray-400" />
                </div>
                <div className="text-2xl font-bold">94.2%</div>
                <div className="text-xs text-red-600 flex items-center gap-1">
                  <ArrowDown size={12} /> 2% from last week
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-500">Avg Response Time</span>
                  <BarChart3 size={16} className="text-gray-400" />
                </div>
                <div className="text-2xl font-bold">2.4m</div>
                <div className="text-xs text-emerald-600 flex items-center gap-1">
                  <ArrowUp size={12} /> 15% faster
                </div>
              </div>
            </div>

            {/* Chart Placeholder */}
            <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
              Conversation Volume Chart
            </div>
          </div>
        </div>
      </section>

      {/* Layout Spec */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Layout Structure</h2>
        <div className="prose max-w-none">
          <ul>
            <li><strong>Header</strong> — Page title, date range selector, refresh button</li>
            <li><strong>Stats Row</strong> — 4 key metrics in card grid</li>
            <li><strong>Charts Section</strong> — Conversation volume (line chart), response time (bar chart)</li>
            <li><strong>Recent Activity</strong> — Last 10 conversations, quick access</li>
            <li><strong>AI Performance</strong> — Agent resolution rate, escalations</li>
          </ul>
        </div>
      </section>

      {/* Components */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Component Inventory</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">StatCard</h3>
            <p className="text-sm text-gray-600">Displays metric with label, value, trend indicator, and icon.</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">LineChart</h3>
            <p className="text-sm text-gray-600">Time-series visualization for conversation volume.</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">BarChart</h3>
            <p className="text-sm text-gray-600">Comparison chart for channels, agents, response times.</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">ActivityFeed</h3>
            <p className="text-sm text-gray-600">Real-time list of recent conversations and events.</p>
          </div>
        </div>
      </section>

      {/* Interactions */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Interactions</h2>
        <div className="prose max-w-none">
          <ul>
            <li><strong>Date Range</strong> — Dropdown with presets (Today, 7d, 30d, Custom)</li>
            <li><strong>Stat Cards</strong> — Click to drill down into detailed view</li>
            <li><strong>Charts</strong> — Hover for tooltips, click points for details</li>
            <li><strong>Auto-refresh</strong> — Optional 30s/1m/5m refresh toggle</li>
          </ul>
        </div>
      </section>

      {/* Responsive */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Responsive Behavior</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">Breakpoint</th>
                <th className="text-left py-3 px-4">Stats Grid</th>
                <th className="text-left py-3 px-4">Charts</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-3 px-4 font-mono">mobile</td>
                <td className="py-3 px-4">1 column, scroll</td>
                <td className="py-3 px-4">Stacked, simplified</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4 font-mono">md</td>
                <td className="py-3 px-4">2 columns</td>
                <td className="py-3 px-4">Stacked</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-mono">lg+</td>
                <td className="py-3 px-4">4 columns</td>
                <td className="py-3 px-4">Side by side</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
