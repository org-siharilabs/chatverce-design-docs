export default function ConversationsPage() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Conversations List</h1>
        <p className="text-xl text-gray-600">
          The inbox view for managing all customer conversations. Create clear visual hierarchy 
          for easy scanning and quick actions.
        </p>
      </div>

      {/* Problem Statement */}
      <section className="p-6 bg-red-50 border border-red-200 rounded-xl">
        <h2 className="text-lg font-semibold text-red-800 mb-3">Current Problems</h2>
        <ul className="text-sm text-red-700 space-y-1">
          <li>• Names, phone numbers, timestamps have equal visual weight</li>
          <li>• &quot;NEW&quot; badges are easy to miss</li>
          <li>• No visual distinction between read and unread</li>
          <li>• Filter dropdown is hard to find</li>
          <li>• Scanning for urgent conversations is difficult</li>
        </ul>
      </section>

      {/* Layout Structure */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Layout Structure</h2>
        <div className="bg-gray-900 text-gray-100 p-6 rounded-xl font-mono text-sm">
          <pre>{`┌─────────────────────────────────────┐
│ Chats                            [+]│
├─────────────────────────────────────┤
│ [All] [Unread]                      │
├─────────────────────────────────────┤
│ Filters: [ALL ▼] [Date ▼]          │
├─────────────────────────────────────┤
│ TODAY                               │
│ Conversation Item 1                 │
│ Conversation Item 2                 │
│ YESTERDAY                           │
│ Conversation Item 3                 │
└─────────────────────────────────────┘`}</pre>
        </div>
      </section>

      {/* Preview */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Preview</h2>
        <div className="border rounded-xl overflow-hidden bg-gray-50 p-6">
          <div className="bg-white rounded-lg border overflow-hidden max-w-md">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-xl font-semibold">Chats</h2>
              <button className="w-9 h-9 flex items-center justify-center rounded-md hover:bg-gray-100">
                <span className="text-gray-600 text-xl">+</span>
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 p-3 border-b">
              <button className="px-4 py-2 rounded-md text-sm font-medium text-white" style={{ backgroundColor: '#16a34a' }}>All</button>
              <button className="px-4 py-2 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-100">Unread</button>
            </div>

            {/* Filters */}
            <div className="flex gap-3 p-3 border-b" style={{ backgroundColor: '#f9fafb' }}>
              <span className="text-sm text-gray-500">Filters:</span>
              <select className="text-sm border rounded px-2 py-1">
                <option>ALL</option>
              </select>
              <select className="text-sm border rounded px-2 py-1">
                <option>Date</option>
              </select>
            </div>

            {/* Time Group */}
            <div className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider" style={{ backgroundColor: '#f9fafb' }}>
              Today
            </div>

            {/* Unread Conversation */}
            <div className="flex items-start gap-3 p-4 cursor-pointer" style={{ backgroundColor: '#f0fdf4', borderLeft: '3px solid #16a34a' }}>
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-white text-lg font-semibold shrink-0" style={{ backgroundColor: '#16a34a' }}>D</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">DEVA</span>
                  <span className="px-1.5 py-0.5 text-[10px] font-semibold text-white rounded" style={{ backgroundColor: '#16a34a' }}>NEW</span>
                </div>
                <div className="text-sm text-gray-400">+916269141202</div>
                <div className="text-sm text-gray-600 truncate">Hi, I need help with my order...</div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-xs text-gray-400">2:34 PM</div>
                <div className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs mt-1 ml-auto" style={{ backgroundColor: '#16a34a' }}>2</div>
              </div>
            </div>

            {/* Read Conversation */}
            <div className="flex items-start gap-3 p-4 border-t cursor-pointer hover:bg-gray-50">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-white text-lg font-semibold shrink-0" style={{ backgroundColor: '#3b82f6' }}>V</div>
              <div className="flex-1 min-w-0">
                <span className="font-medium">Vicky Kumar</span>
                <div className="text-sm text-gray-400">+916207471887</div>
                <div className="text-sm text-gray-400 truncate">Thanks for your help!</div>
              </div>
              <div className="text-xs text-gray-400">Yesterday</div>
            </div>
          </div>
        </div>
      </section>

      {/* Conversation Item Specs */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Conversation Item Structure</h2>
        <div className="bg-gray-900 text-gray-100 p-6 rounded-xl font-mono text-sm">
          <pre>{`┌─────────────────────────────────────────────────┐
│ [Avatar] [Content Area]    [Badge] [Time]       │
│                                          [Count]│
└─────────────────────────────────────────────────┘

Avatar: 48px × 48px, color from hash, initials
Name: 15px, weight 600 (unread) / 500 (read)
Phone: 13px, color #9ca3af
Preview: 13px, 1 line, ellipsis truncate
NEW badge: 10px, uppercase, #16a34a bg
Timestamp: 12px, color #9ca3af
Count: 20px circle, #16a34a bg`}</pre>
        </div>
      </section>

      {/* States */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Conversation States</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 rounded-lg" style={{ backgroundColor: '#f0fdf4', borderLeft: '3px solid #16a34a' }}>
            <h3 className="font-semibold mb-2">Unread</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Background: #f0fdf4</li>
              <li>• Left border: 3px #16a34a</li>
              <li>• Name weight: 600</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-white border">
            <h3 className="font-semibold mb-2">Read</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Background: white</li>
              <li>• No left border</li>
              <li>• Name weight: 500</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg" style={{ backgroundColor: '#ecfdf5', borderLeft: '3px solid #16a34a' }}>
            <h3 className="font-semibold mb-2">Selected</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Background: #ecfdf5</li>
              <li>• Left border: 3px #16a34a</li>
              <li>• Slightly darker</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Time Grouping */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Time Grouping</h2>
        <div className="prose max-w-none">
          <ul className="text-gray-600">
            <li><strong>TODAY</strong> — Messages from last 24 hours</li>
            <li><strong>YESTERDAY</strong> — Messages from 24-48 hours ago</li>
            <li><strong>THIS WEEK</strong> — Messages within last 7 days</li>
            <li><strong>OLDER</strong> — Everything else</li>
          </ul>
          <p className="mt-4 text-sm">
            Group headers: 11px, weight 600, color #9ca3af, uppercase, letter-spacing 0.05em, 
            sticky positioning at top when scrolling.
          </p>
        </div>
      </section>

      {/* Sort Order */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Sort Order</h2>
        <div className="p-6 bg-gray-50 rounded-xl">
          <ol className="text-gray-600 space-y-2">
            <li>1. <strong>Unread conversations at top</strong> (sorted by most recent)</li>
            <li>2. <strong>Read conversations below</strong> (sorted by most recent)</li>
            <li>3. Within each group, sort by last message timestamp</li>
          </ol>
        </div>
      </section>

      {/* Empty State */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Empty States</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-8 border rounded-xl text-center">
            <div className="text-4xl mb-4">💬</div>
            <h3 className="font-semibold mb-2">No conversations found</h3>
            <p className="text-sm text-gray-600 mb-4">Try adjusting your filters or start a new conversation.</p>
            <button className="px-4 py-2 rounded-md text-white text-sm font-medium" style={{ backgroundColor: '#16a34a' }}>
              Start Conversation
            </button>
          </div>
          <div className="p-8 border rounded-xl text-center">
            <div className="text-4xl mb-4">🎉</div>
            <h3 className="font-semibold mb-2">All caught up!</h3>
            <p className="text-sm text-gray-600">No unread conversations. Great job!</p>
          </div>
        </div>
      </section>

      {/* Accessibility */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Accessibility</h2>
        <div className="prose max-w-none">
          <ul className="text-gray-600">
            <li>Each conversation item: <code>role=&quot;button&quot;</code>, <code>tabindex=&quot;0&quot;</code></li>
            <li>Keyboard navigation: Arrow keys to move, Enter to select</li>
            <li>Screen reader: Announce &quot;Unread&quot; state and count</li>
            <li>Focus indicators: <code>outline: 2px solid #16a34a</code></li>
          </ul>
        </div>
      </section>

      {/* Performance */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Performance</h2>
        <div className="p-6 bg-gray-50 rounded-xl">
          <ul className="text-gray-600 space-y-2">
            <li>• <strong>Virtual scrolling:</strong> Only render visible + 10 above/below</li>
            <li>• <strong>Lazy load avatars:</strong> Load images as they enter viewport</li>
            <li>• <strong>Debounce search:</strong> 300ms delay on input</li>
            <li>• <strong>CSS transforms:</strong> Use for smooth scrolling animations</li>
          </ul>
        </div>
      </section>
    </div>
  )
}
