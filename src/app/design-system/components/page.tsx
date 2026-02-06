export default function ComponentsPage() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Components</h1>
        <p className="text-xl text-gray-600">
          Reusable UI components that form the building blocks of Chatverce.
        </p>
      </div>

      {/* Buttons */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Buttons</h2>
        <div className="space-y-6">
          <div className="flex flex-wrap gap-4 items-center">
            <button className="btn-primary">Primary Button</button>
            <button className="btn-secondary">Secondary Button</button>
            <button className="px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
              Ghost Button
            </button>
            <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors">
              Danger Button
            </button>
          </div>
          <div className="flex flex-wrap gap-4 items-center">
            <button className="btn-primary opacity-50 cursor-not-allowed">Disabled</button>
            <button className="btn-primary text-sm px-3 py-1.5">Small</button>
            <button className="btn-primary text-lg px-6 py-3">Large</button>
          </div>
        </div>
      </section>

      {/* Inputs */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Form Inputs</h2>
        <div className="max-w-md space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Text Input</label>
            <input 
              type="text" 
              placeholder="Enter text..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow">
              <option>Option 1</option>
              <option>Option 2</option>
              <option>Option 3</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Textarea</label>
            <textarea 
              placeholder="Enter message..."
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow resize-none"
            />
          </div>
        </div>
      </section>

      {/* Cards */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Cards</h2>
        <div className="grid grid-cols-3 gap-6">
          <div className="p-6 bg-white border border-gray-200 rounded-xl">
            <h3 className="font-semibold mb-2">Basic Card</h3>
            <p className="text-sm text-gray-600">Simple card with border and padding.</p>
          </div>
          <div className="p-6 bg-white border border-gray-200 rounded-xl shadow-lg">
            <h3 className="font-semibold mb-2">Elevated Card</h3>
            <p className="text-sm text-gray-600">Card with shadow for emphasis.</p>
          </div>
          <div className="p-6 bg-white border border-gray-200 rounded-xl hover:border-primary hover:shadow-lg transition-all cursor-pointer">
            <h3 className="font-semibold mb-2">Interactive Card</h3>
            <p className="text-sm text-gray-600">Hover for effect. Click me!</p>
          </div>
        </div>
      </section>

      {/* Badges */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Badges</h2>
        <div className="flex flex-wrap gap-3">
          <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">Default</span>
          <span className="px-2 py-1 text-xs font-medium bg-primary-light text-primary rounded-full">Primary</span>
          <span className="px-2 py-1 text-xs font-medium bg-emerald-100 text-emerald-700 rounded-full">Success</span>
          <span className="px-2 py-1 text-xs font-medium bg-amber-100 text-amber-700 rounded-full">Warning</span>
          <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-700 rounded-full">Error</span>
          <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">Info</span>
        </div>
      </section>

      {/* Avatars */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Avatars</h2>
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">S</div>
          <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white font-medium">JD</div>
          <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-white text-lg font-medium">AB</div>
          <div className="w-14 h-14 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 text-xl font-medium">?</div>
        </div>
      </section>

      {/* Alerts */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Alerts</h2>
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-blue-800">
            <strong>Info:</strong> This is an informational message.
          </div>
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800">
            <strong>Success:</strong> Operation completed successfully.
          </div>
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg text-amber-800">
            <strong>Warning:</strong> Please review before proceeding.
          </div>
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
            <strong>Error:</strong> Something went wrong. Please try again.
          </div>
        </div>
      </section>
    </div>
  )
}
