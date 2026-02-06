export default function ChatViewPage() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Chat View</h1>
        <p className="text-xl text-gray-600">
          The individual conversation interface where real-time messaging happens.
        </p>
      </div>

      {/* Problem Statement */}
      <section className="p-6 bg-red-50 border border-red-200 rounded-xl">
        <h2 className="text-lg font-semibold text-red-800 mb-3">Current Problems</h2>
        <ul className="text-sm text-red-700 space-y-1">
          <li>• Promotional banner blocks entire conversation area</li>
          <li>• &quot;Conversation expired&quot; banner obscures message input</li>
          <li>• Cannot see message history</li>
          <li>• Cannot determine conversation context</li>
        </ul>
      </section>

      {/* Layout Structure */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Layout Structure</h2>
        <div className="bg-gray-900 text-gray-100 p-6 rounded-xl font-mono text-sm">
          <pre>{`┌─────────────────────────────────────────────────────────────┐
│ Conversation Header (64px height)                           │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│ Message History Area                                         │
│ (flex-grow, scrollable)                                      │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│ Message Input Area (auto height, min 80px)                  │
└─────────────────────────────────────────────────────────────┘`}</pre>
        </div>
      </section>

      {/* Preview */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Preview</h2>
        <div className="border rounded-xl overflow-hidden bg-gray-50 p-6">
          <div className="bg-white rounded-lg border overflow-hidden max-w-2xl mx-auto">
            {/* Chat Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold" style={{ backgroundColor: '#16a34a' }}>
                  V
                </div>
                <div>
                  <div className="font-semibold">Vicky</div>
                  <div className="text-xs text-gray-500">+916207471887</div>
                  <div className="flex items-center gap-1 text-xs text-green-600">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                    Active now
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-500">Assign to:</span>
                <select className="border rounded-md px-2 py-1 text-sm">
                  <option>Select user</option>
                </select>
              </div>
            </div>

            {/* Messages */}
            <div className="h-64 p-4 space-y-3 overflow-y-auto" style={{ backgroundColor: '#f9fafb' }}>
              {/* Incoming */}
              <div className="flex gap-2 max-w-[70%]">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs shrink-0" style={{ backgroundColor: '#16a34a' }}>V</div>
                <div className="bg-white rounded-xl rounded-tl-sm p-3 shadow-sm">
                  <p className="text-sm">Hi, I want to know about your pricing plans.</p>
                  <span className="text-xs text-gray-400 mt-1 block">2:34 PM</span>
                </div>
              </div>

              {/* Outgoing */}
              <div className="flex gap-2 max-w-[70%] ml-auto flex-row-reverse">
                <div className="rounded-xl rounded-tr-sm p-3 text-white" style={{ backgroundColor: '#16a34a' }}>
                  <p className="text-sm">Hello! Our pricing starts at ₹2,999/month for the Pro plan. Would you like me to share more details?</p>
                  <span className="text-xs mt-1 block text-right opacity-80">2:35 PM ✓✓</span>
                </div>
              </div>

              {/* System message */}
              <div className="flex justify-center">
                <div className="px-4 py-2 rounded-lg text-xs" style={{ backgroundColor: '#fef3c7', color: '#92400e' }}>
                  Conversation window expires in 22 hours
                </div>
              </div>
            </div>

            {/* Input Area */}
            <div className="p-4 border-t">
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500">📎</button>
                <input 
                  type="text" 
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none"
                />
                <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500">😊</button>
                <button className="p-2 rounded-lg text-white" style={{ backgroundColor: '#16a34a' }}>
                  <span>➤</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Header Specs */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Conversation Header (64px)</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">Left Section</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li><strong>Avatar:</strong> 40px × 40px, #16a34a background, 50% radius</li>
              <li><strong>Name:</strong> 16px, weight 600, color #0a0a0a</li>
              <li><strong>Phone:</strong> 13px, weight 400, color #6b7280</li>
              <li><strong>Status:</strong> 12px, #16a34a with 6px green dot</li>
            </ul>
          </div>
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">Right Section</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li><strong>Label:</strong> 13px, color #6b7280</li>
              <li><strong>Dropdown:</strong> min-width 160px, height 36px</li>
              <li><strong>Border:</strong> 1px solid #d1d5db, radius 6px</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Message Bubbles */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Message Bubbles</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">Incoming (Customer)</h3>
            <pre className="text-xs bg-gray-100 p-3 rounded overflow-x-auto">
{`max-width: 70%
align-self: flex-start
background: white
padding: 12px 16px
border-radius: 12px
border-bottom-left-radius: 4px
box-shadow: 0 1px 2px rgba(0,0,0,0.05)

Text: 14px, line-height 1.5, color #0a0a0a
Timestamp: 11px, color #9ca3af`}</pre>
          </div>
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">Outgoing (Agent)</h3>
            <pre className="text-xs bg-gray-100 p-3 rounded overflow-x-auto">
{`max-width: 70%
align-self: flex-end
background: #16a34a
padding: 12px 16px
border-radius: 12px
border-bottom-right-radius: 4px

Text: 14px, line-height 1.5, color white
Timestamp: 11px, color rgba(255,255,255,0.8)`}</pre>
          </div>
        </div>
      </section>

      {/* Expired State */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Expired Conversation State</h2>
        <div className="p-6 rounded-xl" style={{ backgroundColor: '#fef3c7', border: '1px solid #fde68a' }}>
          <div className="flex items-start gap-3">
            <span className="text-xl">⚠️</span>
            <div>
              <h3 className="font-semibold" style={{ color: '#92400e' }}>This conversation expired 2 hours ago</h3>
              <p className="text-sm mt-2" style={{ color: '#78350f' }}>
                WhatsApp allows responses within 24 hours of the last customer message. You can:
              </p>
              <div className="flex gap-3 mt-4">
                <button className="px-4 py-2 rounded-md text-white text-sm font-medium" style={{ backgroundColor: '#16a34a' }}>
                  Send Template Message
                </button>
                <button className="px-4 py-2 rounded-md border text-sm font-medium" style={{ borderColor: '#d1d5db', color: '#374151' }}>
                  Wait for Customer Reply
                </button>
              </div>
            </div>
          </div>
        </div>
        <p className="text-sm text-gray-500 mt-4">
          Show this state when conversation timestamp exceeds 24 hours from last customer message.
        </p>
      </section>

      {/* Behavior Rules */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Behavior Rules</h2>
        <div className="prose max-w-none">
          <ol className="text-gray-600">
            <li><strong>On page load:</strong> Load last 50 messages, scroll to bottom</li>
            <li><strong>New message arrives:</strong> Append to bottom, auto-scroll if within 100px of bottom</li>
            <li><strong>User scrolls up:</strong> Disable auto-scroll, show &quot;New messages ↓&quot; badge</li>
            <li><strong>Send button:</strong> Disabled (grey) until text length &gt; 0</li>
            <li><strong>Expired state:</strong> Check conversation timestamp vs current time</li>
            <li><strong>Template button:</strong> Open template selector modal</li>
          </ol>
        </div>
      </section>

      {/* Removed Elements */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Elements to Remove</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-6 bg-red-50 border border-red-200 rounded-xl">
            <h3 className="font-semibold text-red-800 mb-3">❌ Delete These</h3>
            <ul className="text-sm text-red-700 space-y-1">
              <li>• All promotional banners</li>
              <li>• Full-screen &quot;Conversation expired&quot; overlay</li>
              <li>• ChatVerce branding in chat area</li>
              <li>• Any &quot;Free Trial&quot; or upsell messaging</li>
            </ul>
          </div>
          <div className="p-6 bg-green-50 border border-green-200 rounded-xl">
            <h3 className="font-semibold text-green-800 mb-3">✅ Move Elsewhere</h3>
            <ul className="text-sm text-green-700 space-y-1">
              <li>• AI Agents promotion → Dashboard empty state</li>
              <li>• Free trial messaging → Settings or top-bar</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
