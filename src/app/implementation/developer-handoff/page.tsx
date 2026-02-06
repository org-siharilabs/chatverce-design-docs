export default function DeveloperHandoffPage() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Developer Handoff</h1>
        <p className="text-xl text-gray-600">
          Detailed specifications for implementing each component and screen.
        </p>
      </div>

      {/* Figma Access */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Design Files</h2>
        <div className="p-6 bg-gray-50 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Figma Project</h3>
              <p className="text-sm text-gray-500">Full design specs, components, and prototypes</p>
            </div>
            <a href="#" className="btn-primary text-sm">Open in Figma →</a>
          </div>
        </div>
      </section>

      {/* Component Specs */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Component Specifications</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left p-4 font-medium">Component</th>
                <th className="text-left p-4 font-medium">Props</th>
                <th className="text-left p-4 font-medium">Variants</th>
                <th className="text-left p-4 font-medium">Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-4 font-mono">Button</td>
                <td className="p-4 text-gray-600">variant, size, disabled, loading</td>
                <td className="p-4 text-gray-600">primary, secondary, ghost, danger</td>
                <td className="p-4 text-gray-600">Use for all clickable actions</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 font-mono">Input</td>
                <td className="p-4 text-gray-600">type, placeholder, error, disabled</td>
                <td className="p-4 text-gray-600">default, error, success</td>
                <td className="p-4 text-gray-600">Include label + helper text</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 font-mono">Card</td>
                <td className="p-4 text-gray-600">padding, shadow, interactive</td>
                <td className="p-4 text-gray-600">default, elevated, clickable</td>
                <td className="p-4 text-gray-600">Use for content containers</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 font-mono">Avatar</td>
                <td className="p-4 text-gray-600">size, src, fallback, status</td>
                <td className="p-4 text-gray-600">xs, sm, md, lg, xl</td>
                <td className="p-4 text-gray-600">Fallback to initials if no image</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 font-mono">Badge</td>
                <td className="p-4 text-gray-600">variant, size</td>
                <td className="p-4 text-gray-600">default, primary, success, warning, error</td>
                <td className="p-4 text-gray-600">Status indicators and tags</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 font-mono">Modal</td>
                <td className="p-4 text-gray-600">open, onClose, size, title</td>
                <td className="p-4 text-gray-600">sm, md, lg, full</td>
                <td className="p-4 text-gray-600">Use portal, trap focus</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* API Contracts */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">API Contracts</h2>
        <div className="space-y-4">
          <div className="p-4 border rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-medium rounded">GET</span>
              <code className="text-sm">/api/conversations</code>
            </div>
            <p className="text-sm text-gray-600">List conversations with pagination, filtering, search</p>
          </div>
          <div className="p-4 border rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-medium rounded">GET</span>
              <code className="text-sm">/api/conversations/:id</code>
            </div>
            <p className="text-sm text-gray-600">Get single conversation with messages</p>
          </div>
          <div className="p-4 border rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-medium rounded">POST</span>
              <code className="text-sm">/api/conversations/:id/messages</code>
            </div>
            <p className="text-sm text-gray-600">Send a new message</p>
          </div>
          <div className="p-4 border rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-medium rounded">PATCH</span>
              <code className="text-sm">/api/conversations/:id</code>
            </div>
            <p className="text-sm text-gray-600">Update conversation (status, assignee, tags)</p>
          </div>
        </div>
        <p className="text-sm text-gray-500 mt-4">
          Full API documentation: <a href="#" className="text-primary underline">api.chatverce.com/docs</a>
        </p>
      </section>

      {/* State Management */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">State Management</h2>
        <div className="prose max-w-none">
          <h3>Redux Slices</h3>
          <ul>
            <li><code>conversationsSlice</code> — List, filters, pagination, selected</li>
            <li><code>messagesSlice</code> — Messages for current conversation</li>
            <li><code>contactsSlice</code> — CRM contacts data</li>
            <li><code>uiSlice</code> — Sidebar state, modals, toasts</li>
            <li><code>authSlice</code> — User session, permissions</li>
          </ul>
          <h3>Server State</h3>
          <p>Use React Query for server state (conversations, messages). Redux for client UI state.</p>
        </div>
      </section>

      {/* Accessibility */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Accessibility Requirements</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">WCAG 2.1 AA Compliance</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Color contrast 4.5:1 for text</li>
              <li>• Focus visible on all interactive elements</li>
              <li>• Keyboard navigation throughout</li>
              <li>• Screen reader announcements</li>
            </ul>
          </div>
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">Testing</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• axe-core in CI pipeline</li>
              <li>• VoiceOver/NVDA manual testing</li>
              <li>• Keyboard-only navigation test</li>
              <li>• Reduced motion respect</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
