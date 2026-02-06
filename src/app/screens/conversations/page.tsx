import { Search, Filter, MoreHorizontal } from 'lucide-react'

export default function ConversationsPage() {
  const mockConversations = [
    { name: 'Sarah Chen', message: 'Can you help me with my order?', time: '2m', channel: 'whatsapp', status: 'open' },
    { name: 'Mike Johnson', message: 'Thanks for the quick response!', time: '15m', channel: 'instagram', status: 'resolved' },
    { name: 'Emma Wilson', message: 'I need to change my delivery address', time: '1h', channel: 'telegram', status: 'pending' },
  ]

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Conversations</h1>
        <p className="text-xl text-gray-600">
          The inbox view for managing all customer conversations across channels.
        </p>
      </div>

      {/* Preview */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Preview</h2>
        <div className="border rounded-xl overflow-hidden bg-gray-50 p-6">
          <div className="bg-white rounded-lg border overflow-hidden">
            {/* Toolbar */}
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center gap-4">
                <h2 className="font-semibold">All Conversations</h2>
                <div className="flex gap-2">
                  <button className="px-3 py-1 text-sm bg-primary text-white rounded-full">All</button>
                  <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-full">Open</button>
                  <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-full">Pending</button>
                  <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-full">Resolved</button>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Search conversations..."
                    className="pl-9 pr-4 py-2 border rounded-lg text-sm w-64"
                  />
                </div>
                <button className="p-2 border rounded-lg hover:bg-gray-50">
                  <Filter size={16} />
                </button>
              </div>
            </div>

            {/* Conversation List */}
            <div className="divide-y">
              {mockConversations.map((conv, i) => (
                <div key={i} className="flex items-center gap-4 p-4 hover:bg-gray-50 cursor-pointer">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-medium">
                    {conv.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{conv.name}</span>
                      <span className={`px-2 py-0.5 text-xs rounded-full ${
                        conv.status === 'open' ? 'bg-emerald-100 text-emerald-700' :
                        conv.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {conv.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 truncate">{conv.message}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-gray-400">{conv.time}</span>
                    <div className="text-xs text-gray-500 capitalize">{conv.channel}</div>
                  </div>
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <MoreHorizontal size={16} className="text-gray-400" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Layout Structure */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Layout Structure</h2>
        <div className="prose max-w-none">
          <ul>
            <li><strong>Toolbar</strong> — Status tabs, search bar, filter button, bulk actions</li>
            <li><strong>Conversation List</strong> — Avatar, name, preview, time, channel, status badge</li>
            <li><strong>Right Panel</strong> — Contact details (when item selected)</li>
            <li><strong>Pagination</strong> — Load more or infinite scroll</li>
          </ul>
        </div>
      </section>

      {/* Filtering */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Filter Options</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">Status</h3>
            <p className="text-sm text-gray-600">Open, Pending, Resolved, All</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">Channel</h3>
            <p className="text-sm text-gray-600">WhatsApp, Instagram, Telegram, All</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">Assignee</h3>
            <p className="text-sm text-gray-600">Me, Team member, Unassigned, AI Agent</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">Date Range</h3>
            <p className="text-sm text-gray-600">Today, This week, This month, Custom</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">Tags</h3>
            <p className="text-sm text-gray-600">Support, Sales, Urgent, VIP, etc.</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">Search</h3>
            <p className="text-sm text-gray-600">Name, phone, email, message content</p>
          </div>
        </div>
      </section>

      {/* Interactions */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Interactions</h2>
        <div className="prose max-w-none">
          <ul>
            <li><strong>Click row</strong> — Opens conversation in chat view</li>
            <li><strong>Right-click</strong> — Context menu (assign, tag, archive)</li>
            <li><strong>Checkbox select</strong> — Bulk actions (assign, close, tag)</li>
            <li><strong>Drag</strong> — Reorder pinned conversations (future)</li>
            <li><strong>Swipe (mobile)</strong> — Quick actions (archive, resolve)</li>
          </ul>
        </div>
      </section>

      {/* Empty States */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Empty States</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-8 border rounded-xl text-center">
            <div className="text-4xl mb-4">📭</div>
            <h3 className="font-semibold mb-2">No conversations yet</h3>
            <p className="text-sm text-gray-600">Connect a channel to start receiving messages.</p>
            <button className="btn-primary mt-4 text-sm">Connect Channel</button>
          </div>
          <div className="p-8 border rounded-xl text-center">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="font-semibold mb-2">No results found</h3>
            <p className="text-sm text-gray-600">Try adjusting your filters or search terms.</p>
            <button className="btn-secondary mt-4 text-sm">Clear Filters</button>
          </div>
        </div>
      </section>
    </div>
  )
}
