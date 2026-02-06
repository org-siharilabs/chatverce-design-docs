import { Plus, Play, Pause, BarChart3, Users, Clock, CheckCircle } from 'lucide-react'

export default function CampaignsPage() {
  const mockCampaigns = [
    { name: 'Summer Sale Announcement', status: 'active', sent: 2450, delivered: 2380, read: 1820, channel: 'whatsapp' },
    { name: 'New Feature Launch', status: 'scheduled', sent: 0, delivered: 0, read: 0, channel: 'whatsapp' },
    { name: 'Monthly Newsletter', status: 'completed', sent: 5200, delivered: 5100, read: 3200, channel: 'whatsapp' },
  ]

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Campaigns</h1>
        <p className="text-xl text-gray-600">
          Create, schedule, and track broadcast campaigns across WhatsApp and other channels.
        </p>
      </div>

      {/* Preview */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Preview</h2>
        <div className="border rounded-xl overflow-hidden bg-gray-50 p-6">
          <div className="bg-white rounded-lg border overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center gap-4">
                <h2 className="font-semibold">Campaigns</h2>
                <div className="flex gap-2">
                  <button className="px-3 py-1 text-sm bg-primary text-white rounded-full">All</button>
                  <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-full">Active</button>
                  <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-full">Scheduled</button>
                  <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-full">Completed</button>
                </div>
              </div>
              <button className="btn-primary flex items-center gap-2 text-sm">
                <Plus size={16} /> Create Campaign
              </button>
            </div>

            {/* Campaign List */}
            <div className="divide-y">
              {mockCampaigns.map((campaign, i) => (
                <div key={i} className="p-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className={`w-2 h-2 rounded-full ${
                        campaign.status === 'active' ? 'bg-emerald-500' :
                        campaign.status === 'scheduled' ? 'bg-amber-500' :
                        'bg-gray-400'
                      }`} />
                      <h3 className="font-medium">{campaign.name}</h3>
                      <span className="px-2 py-0.5 text-xs bg-gray-100 rounded-full capitalize">{campaign.status}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {campaign.status === 'active' && (
                        <button className="p-1.5 hover:bg-gray-100 rounded">
                          <Pause size={16} className="text-gray-500" />
                        </button>
                      )}
                      {campaign.status === 'scheduled' && (
                        <button className="p-1.5 hover:bg-gray-100 rounded">
                          <Play size={16} className="text-gray-500" />
                        </button>
                      )}
                      <button className="p-1.5 hover:bg-gray-100 rounded">
                        <BarChart3 size={16} className="text-gray-500" />
                      </button>
                    </div>
                  </div>
                  <div className="flex gap-6 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Users size={14} /> {campaign.sent.toLocaleString()} sent
                    </span>
                    <span className="flex items-center gap-1">
                      <CheckCircle size={14} /> {campaign.delivered.toLocaleString()} delivered
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} /> {campaign.read.toLocaleString()} read
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Campaign Builder Flow */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Campaign Builder Flow</h2>
        <div className="flex gap-4">
          {['1. Audience', '2. Content', '3. Schedule', '4. Review'].map((step, i) => (
            <div key={step} className="flex-1 p-4 border rounded-lg text-center">
              <div className={`w-8 h-8 rounded-full mx-auto mb-2 flex items-center justify-center ${
                i === 0 ? 'bg-primary text-white' : 'bg-gray-100 text-gray-500'
              }`}>
                {i + 1}
              </div>
              <p className="text-sm font-medium">{step.split('. ')[1]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Builder Sections */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Builder Sections</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">1. Audience Selection</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• All contacts or filtered segment</li>
              <li>• Tag-based selection</li>
              <li>• Custom field filters</li>
              <li>• Upload CSV of phone numbers</li>
              <li>• Exclude opted-out contacts</li>
            </ul>
          </div>
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">2. Content</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Select approved template</li>
              <li>• Rich text with variables</li>
              <li>• Media attachments (image, video, document)</li>
              <li>• Quick reply buttons</li>
              <li>• Preview on device mockup</li>
            </ul>
          </div>
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">3. Schedule</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Send now or schedule</li>
              <li>• Timezone handling</li>
              <li>• Send in batches (rate limiting)</li>
              <li>• Optimal time suggestion</li>
            </ul>
          </div>
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">4. Review & Send</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Summary of all settings</li>
              <li>• Test send to self</li>
              <li>• Estimated cost (if applicable)</li>
              <li>• Confirm and launch</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Analytics */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Campaign Analytics</h2>
        <div className="prose max-w-none">
          <ul>
            <li><strong>Delivery Rate</strong> — Successfully delivered / total sent</li>
            <li><strong>Read Rate</strong> — Messages read / delivered</li>
            <li><strong>Response Rate</strong> — Replies received / delivered</li>
            <li><strong>Click Rate</strong> — Button clicks / delivered (if applicable)</li>
            <li><strong>Opt-out Rate</strong> — Unsubscribes triggered by campaign</li>
            <li><strong>Timeline</strong> — Real-time progress of campaign delivery</li>
          </ul>
        </div>
      </section>
    </div>
  )
}
