export default function ColorsPage() {
  const brandColors = [
    { name: 'Primary', value: '#6366F1', class: 'bg-primary' },
    { name: 'Primary Light', value: '#EEF2FF', class: 'bg-primary-light' },
    { name: 'Primary Dark', value: '#4F46E5', class: 'bg-indigo-600' },
  ]

  const semanticColors = [
    { name: 'Success', value: '#10B981', class: 'bg-emerald-500' },
    { name: 'Warning', value: '#F59E0B', class: 'bg-amber-500' },
    { name: 'Error', value: '#EF4444', class: 'bg-red-500' },
    { name: 'Info', value: '#3B82F6', class: 'bg-blue-500' },
  ]

  const grayScale = [
    { name: 'Gray 50', value: '#F9FAFB', class: 'bg-gray-50' },
    { name: 'Gray 100', value: '#F3F4F6', class: 'bg-gray-100' },
    { name: 'Gray 200', value: '#E5E7EB', class: 'bg-gray-200' },
    { name: 'Gray 300', value: '#D1D5DB', class: 'bg-gray-300' },
    { name: 'Gray 400', value: '#9CA3AF', class: 'bg-gray-400' },
    { name: 'Gray 500', value: '#6B7280', class: 'bg-gray-500' },
    { name: 'Gray 600', value: '#4B5563', class: 'bg-gray-600' },
    { name: 'Gray 700', value: '#374151', class: 'bg-gray-700' },
    { name: 'Gray 800', value: '#1F2937', class: 'bg-gray-800' },
    { name: 'Gray 900', value: '#111827', class: 'bg-gray-900' },
    { name: 'Gray 950', value: '#030712', class: 'bg-gray-950' },
  ]

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Colors</h1>
        <p className="text-xl text-gray-600">
          The Chatverce color system is built for clarity, accessibility, and brand consistency.
        </p>
      </div>

      {/* Brand Colors */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Brand Colors</h2>
        <div className="grid grid-cols-3 gap-4">
          {brandColors.map((color) => (
            <div key={color.name} className="space-y-2">
              <div className={`h-24 rounded-lg ${color.class}`} />
              <p className="font-medium">{color.name}</p>
              <p className="text-sm text-gray-500 font-mono">{color.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Semantic Colors */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Semantic Colors</h2>
        <div className="grid grid-cols-4 gap-4">
          {semanticColors.map((color) => (
            <div key={color.name} className="space-y-2">
              <div className={`h-24 rounded-lg ${color.class}`} />
              <p className="font-medium">{color.name}</p>
              <p className="text-sm text-gray-500 font-mono">{color.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gray Scale */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Gray Scale</h2>
        <div className="grid grid-cols-6 gap-4">
          {grayScale.map((color) => (
            <div key={color.name} className="space-y-2">
              <div className={`h-16 rounded-lg border ${color.class}`} />
              <p className="font-medium text-sm">{color.name}</p>
              <p className="text-xs text-gray-500 font-mono">{color.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Usage Guidelines */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Usage Guidelines</h2>
        <div className="prose max-w-none">
          <ul>
            <li><strong>Primary</strong> — CTAs, active states, links, focus rings</li>
            <li><strong>Primary Light</strong> — Backgrounds, hover states, selections</li>
            <li><strong>Gray Scale</strong> — Text, borders, backgrounds, dividers</li>
            <li><strong>Semantic</strong> — Feedback states only (success, error, etc.)</li>
          </ul>
        </div>
      </section>
    </div>
  )
}
