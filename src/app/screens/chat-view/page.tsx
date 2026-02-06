import { Send, Paperclip, Smile, Phone, Video, MoreVertical } from 'lucide-react'

export default function ChatViewPage() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Chat View</h1>
        <p className="text-xl text-gray-600">
          The individual conversation interface. Where real-time messaging happens.
        </p>
      </div>

      {/* Preview */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Preview</h2>
        <div className="border rounded-xl overflow-hidden bg-gray-50 p-6">
          <div className="bg-white rounded-lg border overflow-hidden max-w-2xl mx-auto">
            {/* Chat Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white font-medium">
                  SC
                </div>
                <div>
                  <h3 className="font-semibold">Sarah Chen</h3>
                  <p className="text-xs text-gray-500">via WhatsApp • Online</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <Phone size={18} className="text-gray-500" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <Video size={18} className="text-gray-500" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <MoreVertical size={18} className="text-gray-500" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="h-80 p-4 space-y-4 bg-gray-50 overflow-y-auto">
              {/* Incoming */}
              <div className="flex gap-2 max-w-[80%]">
                <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white text-xs shrink-0">
                  SC
                </div>
                <div className="bg-white rounded-2xl rounded-tl-sm p-3 shadow-sm">
                  <p className="text-sm">Hi! Can you help me with my order? I placed it yesterday but haven&apos;t received a confirmation.</p>
                  <span className="text-xs text-gray-400 mt-1 block">10:23 AM</span>
                </div>
              </div>

              {/* Outgoing */}
              <div className="flex gap-2 max-w-[80%] ml-auto flex-row-reverse">
                <div className="bg-primary text-white rounded-2xl rounded-tr-sm p-3">
                  <p className="text-sm">Hi Sarah! I&apos;d be happy to help. Let me look up your order. Can you share your order number or the email you used?</p>
                  <span className="text-xs text-primary-light mt-1 block text-right">10:24 AM ✓✓</span>
                </div>
              </div>

              {/* Incoming */}
              <div className="flex gap-2 max-w-[80%]">
                <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white text-xs shrink-0">
                  SC
                </div>
                <div className="bg-white rounded-2xl rounded-tl-sm p-3 shadow-sm">
                  <p className="text-sm">It&apos;s ORD-2024-7834. Email is sarah@example.com</p>
                  <span className="text-xs text-gray-400 mt-1 block">10:25 AM</span>
                </div>
              </div>

              {/* Typing indicator */}
              <div className="flex gap-2 max-w-[80%] ml-auto flex-row-reverse">
                <div className="bg-gray-200 rounded-2xl rounded-tr-sm p-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.1s]" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Input Area */}
            <div className="p-4 border-t">
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <Paperclip size={20} className="text-gray-500" />
                </button>
                <input 
                  type="text" 
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <Smile size={20} className="text-gray-500" />
                </button>
                <button className="p-2 bg-primary text-white rounded-lg hover:bg-primary/90">
                  <Send size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Layout Structure */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Layout Structure</h2>
        <div className="prose max-w-none">
          <ul>
            <li><strong>Header</strong> — Contact info, channel badge, action buttons (call, video, menu)</li>
            <li><strong>Message Area</strong> — Scrollable thread, grouped by date</li>
            <li><strong>Input Area</strong> — Text field, attach, emoji, send button</li>
            <li><strong>Right Sidebar</strong> — Contact details, order history, notes (collapsible)</li>
          </ul>
        </div>
      </section>

      {/* Message Types */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Message Types</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">Text</h3>
            <p className="text-sm text-gray-600">Plain text with emoji support, link previews</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">Image</h3>
            <p className="text-sm text-gray-600">Thumbnail with lightbox on click</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">File</h3>
            <p className="text-sm text-gray-600">File card with name, size, download button</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">Audio</h3>
            <p className="text-sm text-gray-600">Waveform player, playback speed control</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">Location</h3>
            <p className="text-sm text-gray-600">Map preview with address</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">Template</h3>
            <p className="text-sm text-gray-600">WhatsApp template message card</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Features</h2>
        <div className="prose max-w-none">
          <ul>
            <li><strong>Quick Replies</strong> — Saved responses dropdown</li>
            <li><strong>AI Suggestions</strong> — Smart reply suggestions based on context</li>
            <li><strong>Internal Notes</strong> — Team-only messages (yellow background)</li>
            <li><strong>Read Receipts</strong> — Single check (sent), double check (delivered), blue (read)</li>
            <li><strong>Typing Indicator</strong> — Shows when customer is typing</li>
            <li><strong>Transfer</strong> — Hand off to another agent or AI</li>
          </ul>
        </div>
      </section>

      {/* Keyboard Shortcuts */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Keyboard Shortcuts</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm">Send message</span>
            <kbd className="px-2 py-1 bg-white border rounded text-xs">Enter</kbd>
          </div>
          <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm">New line</span>
            <kbd className="px-2 py-1 bg-white border rounded text-xs">Shift + Enter</kbd>
          </div>
          <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm">Quick replies</span>
            <kbd className="px-2 py-1 bg-white border rounded text-xs">/</kbd>
          </div>
          <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm">Emoji picker</span>
            <kbd className="px-2 py-1 bg-white border rounded text-xs">:</kbd>
          </div>
          <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm">Close conversation</span>
            <kbd className="px-2 py-1 bg-white border rounded text-xs">Esc</kbd>
          </div>
          <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm">Add internal note</span>
            <kbd className="px-2 py-1 bg-white border rounded text-xs">Cmd + Shift + N</kbd>
          </div>
        </div>
      </section>
    </div>
  )
}
