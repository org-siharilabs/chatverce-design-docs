'use client'

import { useState } from 'react'

export default function ComponentsPage() {
  const [activeTab, setActiveTab] = useState('buttons')

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Component Library</h1>
        <p className="text-xl text-gray-600">
          Comprehensive reference for all Chatverce UI components with code examples.
        </p>
      </div>

      {/* Navigation */}
      <div className="flex gap-2 border-b pb-4 overflow-x-auto">
        {['buttons', 'inputs', 'dropdowns', 'pills', 'avatars', 'cards', 'tables', 'modals', 'toasts'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
              activeTab === tab 
                ? 'bg-green-600 text-white' 
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Buttons */}
      {activeTab === 'buttons' && (
        <section className="space-y-8">
          <h2 className="text-2xl font-semibold">Buttons</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-medium mb-4">Primary Button</h3>
              <p className="text-sm text-gray-600 mb-4">Use for main actions (Create, Save, Send)</p>
              <div className="flex flex-wrap gap-4 items-center p-6 bg-gray-50 rounded-xl">
                <button className="bg-green-600 text-white px-4 py-2.5 rounded-md font-medium hover:bg-green-700 transition-colors">
                  Primary Button
                </button>
                <button className="bg-green-600 text-white px-4 py-2.5 rounded-md font-medium opacity-50 cursor-not-allowed">
                  Disabled
                </button>
              </div>
              <pre className="mt-4 bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
{`background: #16a34a;
color: white;
padding: 10px 16px;
border-radius: 6px;
font-size: 14px;
font-weight: 500;
height: 40px;

:hover { background: #15803d; }
:active { background: #166534; }`}</pre>
            </div>

            <div>
              <h3 className="font-medium mb-4">Secondary Button (Ghost)</h3>
              <p className="text-sm text-gray-600 mb-4">Use for secondary actions, cancel, dismiss</p>
              <div className="flex flex-wrap gap-4 items-center p-6 bg-gray-50 rounded-xl">
                <button className="bg-transparent text-gray-700 border border-gray-300 px-4 py-2.5 rounded-md font-medium hover:bg-gray-50 transition-colors">
                  Secondary Button
                </button>
                <button className="bg-transparent text-gray-700 border border-gray-300 px-4 py-2.5 rounded-md font-medium hover:bg-gray-50">
                  Cancel
                </button>
              </div>
            </div>

            <div>
              <h3 className="font-medium mb-4">Icon Button</h3>
              <p className="text-sm text-gray-600 mb-4">Use for toolbar actions, close buttons</p>
              <div className="flex flex-wrap gap-4 items-center p-6 bg-gray-50 rounded-xl">
                <button className="w-9 h-9 flex items-center justify-center rounded-md hover:bg-gray-200 transition-colors">
                  <span className="text-gray-600">✕</span>
                </button>
                <button className="w-9 h-9 flex items-center justify-center rounded-md hover:bg-gray-200 transition-colors">
                  <span className="text-gray-600">⋯</span>
                </button>
                <button className="w-9 h-9 flex items-center justify-center rounded-md hover:bg-gray-200 transition-colors">
                  <span className="text-gray-600">+</span>
                </button>
              </div>
            </div>

            <div>
              <h3 className="font-medium mb-4">Button Sizes</h3>
              <div className="flex flex-wrap gap-4 items-center p-6 bg-gray-50 rounded-xl">
                <button className="bg-green-600 text-white px-3 py-1.5 text-sm rounded-md font-medium">
                  Small (32px)
                </button>
                <button className="bg-green-600 text-white px-4 py-2.5 rounded-md font-medium">
                  Medium (40px)
                </button>
                <button className="bg-green-600 text-white px-5 py-3 text-base rounded-md font-medium">
                  Large (48px)
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Inputs */}
      {activeTab === 'inputs' && (
        <section className="space-y-8">
          <h2 className="text-2xl font-semibold">Form Inputs</h2>
          
          <div className="max-w-md space-y-6">
            <div>
              <h3 className="font-medium mb-4">Text Input</h3>
              <input 
                type="text" 
                placeholder="Search conversations..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition-all"
              />
            </div>

            <div>
              <h3 className="font-medium mb-4">Input with Label</h3>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Campaign Name</label>
                <input 
                  type="text" 
                  placeholder="Enter campaign name..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition-all"
                />
                <p className="text-xs text-gray-500">Choose a descriptive name</p>
              </div>
            </div>

            <div>
              <h3 className="font-medium mb-4">Error State</h3>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Email</label>
                <input 
                  type="email" 
                  defaultValue="invalid-email"
                  className="w-full px-3 py-2 border border-red-500 rounded-md focus:ring-2 focus:ring-red-500/20 outline-none"
                />
                <p className="text-xs text-red-600">Please enter a valid email address</p>
              </div>
            </div>

            <div>
              <h3 className="font-medium mb-4">Textarea</h3>
              <textarea 
                placeholder="Type your message..."
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none resize-none transition-all"
              />
            </div>
          </div>

          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
{`.input {
  border: 1px solid #d1d5db;
  border-radius: 6px;
  padding: 8px 12px;
  height: 40px;
  font-size: 14px;
}

.input:focus {
  border-color: #16a34a;
  box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.1);
}`}</pre>
        </section>
      )}

      {/* Dropdowns */}
      {activeTab === 'dropdowns' && (
        <section className="space-y-8">
          <h2 className="text-2xl font-semibold">Dropdowns</h2>
          
          <div className="max-w-xs">
            <h3 className="font-medium mb-4">Basic Dropdown</h3>
            <div className="relative">
              <button className="w-full flex items-center justify-between px-3 py-2 border border-gray-300 rounded-md bg-white text-sm hover:border-gray-400 transition-colors">
                <span>Select option</span>
                <span className="text-gray-400">▼</span>
              </button>
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-1 z-10">
                <div className="px-3 py-2 text-sm hover:bg-gray-50 rounded cursor-pointer">Option 1</div>
                <div className="px-3 py-2 text-sm bg-green-50 text-green-700 font-medium rounded cursor-pointer">Option 2 (selected)</div>
                <div className="px-3 py-2 text-sm hover:bg-gray-50 rounded cursor-pointer">Option 3</div>
              </div>
            </div>
          </div>

          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
{`.dropdown-menu {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 4px;
}

.dropdown-item {
  padding: 8px 12px;
  border-radius: 4px;
}

.dropdown-item:hover { background: #f9fafb; }
.dropdown-item.selected { background: #f0fdf4; color: #16a34a; }`}</pre>
        </section>
      )}

      {/* Status Pills */}
      {activeTab === 'pills' && (
        <section className="space-y-8">
          <h2 className="text-2xl font-semibold">Status Pills</h2>
          
          <div className="flex flex-wrap gap-3 p-6 bg-gray-50 rounded-xl">
            <span className="px-2.5 py-1 text-xs font-semibold uppercase tracking-wide rounded-full" style={{ background: '#fef3c7', color: '#92400e' }}>Pending</span>
            <span className="px-2.5 py-1 text-xs font-semibold uppercase tracking-wide rounded-full" style={{ background: '#d1fae5', color: '#065f46' }}>Qualified</span>
            <span className="px-2.5 py-1 text-xs font-semibold uppercase tracking-wide rounded-full" style={{ background: '#d1fae5', color: '#065f46' }}>Completed</span>
            <span className="px-2.5 py-1 text-xs font-semibold uppercase tracking-wide rounded-full" style={{ background: '#e5e7eb', color: '#374151' }}>Paused</span>
            <span className="px-2.5 py-1 text-xs font-semibold uppercase tracking-wide rounded-full" style={{ background: '#dbeafe', color: '#1e40af' }}>Active</span>
            <span className="px-2.5 py-1 text-xs font-semibold uppercase tracking-wide rounded-full" style={{ background: '#fee2e2', color: '#991b1b' }}>Failed</span>
          </div>

          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
{`.pill {
  display: inline-flex;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.025em;
}

/* Variants */
.pill-pending   { background: #fef3c7; color: #92400e; }
.pill-qualified { background: #d1fae5; color: #065f46; }
.pill-paused    { background: #e5e7eb; color: #374151; }
.pill-active    { background: #dbeafe; color: #1e40af; }
.pill-failed    { background: #fee2e2; color: #991b1b; }`}</pre>
        </section>
      )}

      {/* Avatars */}
      {activeTab === 'avatars' && (
        <section className="space-y-8">
          <h2 className="text-2xl font-semibold">Avatars</h2>
          
          <div>
            <h3 className="font-medium mb-4">Sizes</h3>
            <div className="flex items-center gap-4 p-6 bg-gray-50 rounded-xl">
              <div className="w-7 h-7 rounded-full bg-green-600 text-white flex items-center justify-center text-xs font-semibold">V</div>
              <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold">JD</div>
              <div className="w-12 h-12 rounded-full bg-orange-500 text-white flex items-center justify-center text-lg font-semibold">SK</div>
              <div className="w-16 h-16 rounded-full bg-purple-500 text-white flex items-center justify-center text-xl font-semibold">AB</div>
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-4">Avatar Colors</h3>
            <p className="text-sm text-gray-600 mb-4">Use a hash function to generate consistent colors per user:</p>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
{`const colors = ['#16a34a', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6', '#14b8a6'];

function getAvatarColor(name) {
  const hash = name.split('').reduce((acc, char) => {
    return char.charCodeAt(0) + ((acc << 5) - acc);
  }, 0);
  return colors[Math.abs(hash) % colors.length];
}`}</pre>
          </div>
        </section>
      )}

      {/* Cards */}
      {activeTab === 'cards' && (
        <section className="space-y-8">
          <h2 className="text-2xl font-semibold">Cards</h2>
          
          <div className="grid grid-cols-3 gap-6">
            <div className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
              <h3 className="font-semibold mb-2">Basic Card</h3>
              <p className="text-sm text-gray-600">Card with border and subtle shadow.</p>
            </div>
            <div className="p-4 bg-white border border-gray-200 rounded-lg shadow-md">
              <h3 className="font-semibold mb-2">Elevated Card</h3>
              <p className="text-sm text-gray-600">Card with stronger shadow for emphasis.</p>
            </div>
            <div className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg hover:border-green-500 transition-all cursor-pointer">
              <h3 className="font-semibold mb-2">Interactive Card</h3>
              <p className="text-sm text-gray-600">Hover for shadow effect.</p>
            </div>
          </div>

          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
{`.card {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.card:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.08);
}`}</pre>
        </section>
      )}

      {/* Tables */}
      {activeTab === 'tables' && (
        <section className="space-y-8">
          <h2 className="text-2xl font-semibold">Tables</h2>
          
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Last Contact</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-gray-50">
                  <td className="px-4 py-4 font-medium">Vicky Kumar</td>
                  <td className="px-4 py-4"><span className="px-2 py-0.5 text-xs bg-green-100 text-green-700 rounded-full">Active</span></td>
                  <td className="px-4 py-4 text-gray-500">2 hours ago</td>
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="px-4 py-4 font-medium">Sarah Chen</td>
                  <td className="px-4 py-4"><span className="px-2 py-0.5 text-xs bg-yellow-100 text-yellow-700 rounded-full">Pending</span></td>
                  <td className="px-4 py-4 text-gray-500">1 day ago</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Modals */}
      {activeTab === 'modals' && (
        <section className="space-y-8">
          <h2 className="text-2xl font-semibold">Modals</h2>
          
          <div className="relative bg-gray-900/50 rounded-xl p-12">
            <div className="bg-white rounded-xl max-w-md mx-auto shadow-xl">
              <div className="flex items-center justify-between p-5 border-b">
                <h3 className="font-semibold text-lg">Modal Title</h3>
                <button className="text-gray-400 hover:text-gray-600">✕</button>
              </div>
              <div className="p-5">
                <p className="text-gray-600">Modal content goes here. This is the body of the modal.</p>
              </div>
              <div className="flex justify-end gap-3 p-5 border-t">
                <button className="px-4 py-2 text-gray-700 border rounded-md hover:bg-gray-50">Cancel</button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Confirm</button>
              </div>
            </div>
          </div>

          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
{`@keyframes modalEnter {
  from {
    opacity: 0;
    transform: translateY(24px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.modal {
  animation: modalEnter 300ms cubic-bezier(0.16, 1, 0.3, 1);
}`}</pre>
        </section>
      )}

      {/* Toasts */}
      {activeTab === 'toasts' && (
        <section className="space-y-8">
          <h2 className="text-2xl font-semibold">Toast Notifications</h2>
          
          <div className="space-y-3 max-w-sm">
            <div className="p-4 bg-white border border-l-4 border-l-green-500 rounded-lg shadow-lg flex items-start gap-3">
              <span className="text-green-500">✓</span>
              <div>
                <p className="font-semibold text-sm">Success</p>
                <p className="text-xs text-gray-500">Message sent successfully</p>
              </div>
            </div>
            <div className="p-4 bg-white border border-l-4 border-l-red-500 rounded-lg shadow-lg flex items-start gap-3">
              <span className="text-red-500">✕</span>
              <div>
                <p className="font-semibold text-sm">Error</p>
                <p className="text-xs text-gray-500">Failed to send message</p>
              </div>
            </div>
            <div className="p-4 bg-white border border-l-4 border-l-yellow-500 rounded-lg shadow-lg flex items-start gap-3">
              <span className="text-yellow-500">⚠</span>
              <div>
                <p className="font-semibold text-sm">Warning</p>
                <p className="text-xs text-gray-500">Session expires in 5 minutes</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Guidelines */}
      <section className="p-6 bg-gray-50 rounded-xl">
        <h2 className="text-xl font-semibold mb-4">Usage Guidelines</h2>
        <div className="prose prose-sm max-w-none text-gray-600">
          <ul>
            <li><strong>Spacing:</strong> Use 8px for small gaps, 16px for medium, 24px for large</li>
            <li><strong>Transitions:</strong> All interactive elements should use <code>transition: all 200ms ease-in-out</code></li>
            <li><strong>Focus:</strong> Always provide visible focus indicators with green outline</li>
            <li><strong>Accessibility:</strong> Use semantic HTML, aria-labels for icon buttons, WCAG AA contrast</li>
          </ul>
        </div>
      </section>
    </div>
  )
}
