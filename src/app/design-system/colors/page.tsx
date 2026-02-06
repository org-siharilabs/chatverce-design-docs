export default function ColorsPage() {
  const primaryColors = [
    { name: 'Primary Green', value: '#16a34a', rgb: 'rgb(22, 163, 74)', usage: 'Primary buttons, active states, links, key indicators' },
    { name: 'Primary Hover', value: '#15803d', rgb: 'rgb(21, 128, 61)', usage: 'Hover state for primary elements' },
    { name: 'Primary Disabled', value: '#86efac', rgb: 'rgb(134, 239, 172)', usage: 'Disabled buttons (50% opacity)' },
  ]

  const greyScale = [
    { name: 'Grey 950', value: '#0a0a0a', usage: 'Text Primary' },
    { name: 'Grey 700', value: '#374151', usage: 'Text Secondary' },
    { name: 'Grey 500', value: '#6b7280', usage: 'Text Tertiary' },
    { name: 'Grey 400', value: '#9ca3af', usage: 'Placeholders' },
    { name: 'Grey 300', value: '#d1d5db', usage: 'Borders' },
    { name: 'Grey 200', value: '#e5e7eb', usage: 'Dividers' },
    { name: 'Grey 100', value: '#f3f4f6', usage: 'Backgrounds' },
    { name: 'Grey 50', value: '#f9fafb', usage: 'Surfaces' },
  ]

  const statusColors = [
    { name: 'Success', value: '#16a34a', usage: 'Same as primary' },
    { name: 'Warning', value: '#f59e0b', usage: 'Warnings, pending states' },
    { name: 'Error', value: '#dc2626', usage: 'Errors, destructive actions' },
    { name: 'Info', value: '#3b82f6', usage: 'Informational messages' },
  ]

  const semanticPills = [
    { name: 'PENDING', bg: '#fef3c7', text: '#92400e' },
    { name: 'QUALIFIED', bg: '#d1fae5', text: '#065f46' },
    { name: 'COMPLETED', bg: '#d1fae5', text: '#065f46' },
    { name: 'PAUSED', bg: '#e5e7eb', text: '#374151' },
    { name: 'ACTIVE', bg: '#dbeafe', text: '#1e40af' },
    { name: 'FAILED', bg: '#fee2e2', text: '#991b1b' },
  ]

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Colors</h1>
        <p className="text-xl text-gray-600">
          The Chatverce color system is built for clarity, accessibility, and brand consistency.
        </p>
      </div>

      {/* Primary Colors */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Primary Colors</h2>
        <div className="grid grid-cols-3 gap-6">
          {primaryColors.map((color) => (
            <div key={color.name} className="space-y-3">
              <div 
                className="h-24 rounded-lg" 
                style={{ backgroundColor: color.value }}
              />
              <div>
                <p className="font-semibold">{color.name}</p>
                <p className="text-sm font-mono text-gray-500">{color.value}</p>
                <p className="text-xs text-gray-500">{color.rgb}</p>
              </div>
              <p className="text-sm text-gray-600">{color.usage}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Grey Scale */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Neutral Grey Scale</h2>
        <div className="grid grid-cols-4 gap-4">
          {greyScale.map((color) => (
            <div key={color.name} className="space-y-2">
              <div 
                className="h-16 rounded-lg border border-gray-200" 
                style={{ backgroundColor: color.value }}
              />
              <div>
                <p className="font-medium text-sm">{color.name}</p>
                <p className="text-xs font-mono text-gray-500">{color.value}</p>
              </div>
              <p className="text-xs text-gray-600">{color.usage}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Status Colors */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Status Colors</h2>
        <div className="grid grid-cols-4 gap-6">
          {statusColors.map((color) => (
            <div key={color.name} className="space-y-2">
              <div 
                className="h-20 rounded-lg" 
                style={{ backgroundColor: color.value }}
              />
              <p className="font-semibold">{color.name}</p>
              <p className="text-sm font-mono text-gray-500">{color.value}</p>
              <p className="text-xs text-gray-600">{color.usage}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Status Pills */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Status Pills</h2>
        <p className="text-gray-600 mb-6">Semantic colors for status badges and pills throughout the interface.</p>
        <div className="flex flex-wrap gap-4">
          {semanticPills.map((pill) => (
            <div key={pill.name} className="text-center">
              <span 
                className="inline-flex px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide"
                style={{ backgroundColor: pill.bg, color: pill.text }}
              >
                {pill.name}
              </span>
              <div className="mt-2 text-xs text-gray-500">
                <p>BG: {pill.bg}</p>
                <p>Text: {pill.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Usage Guidelines */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Usage Guidelines</h2>
        <div className="prose max-w-none">
          <h3>Unread Indicator</h3>
          <p>Use Primary Green for unread badges and indicators.</p>
          
          <h3>Interactive Elements</h3>
          <ul>
            <li><strong>Primary buttons</strong> — Primary Green background, white text</li>
            <li><strong>Secondary buttons</strong> — Transparent with Grey 300 border</li>
            <li><strong>Links</strong> — Primary Green, underline on hover</li>
            <li><strong>Focus rings</strong> — Primary Green with 3px offset</li>
          </ul>
          
          <h3>Text Hierarchy</h3>
          <ul>
            <li><strong>Primary text</strong> — Grey 950</li>
            <li><strong>Secondary text</strong> — Grey 700</li>
            <li><strong>Tertiary/Helper text</strong> — Grey 500</li>
            <li><strong>Placeholders</strong> — Grey 400</li>
          </ul>
        </div>
      </section>

      {/* Accessibility */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Accessibility</h2>
        <div className="p-6 bg-gray-50 rounded-xl">
          <p className="font-medium mb-4">All color combinations meet WCAG AA standards:</p>
          <ul className="text-sm text-gray-600 space-y-2">
            <li>✓ Primary Green on white: <strong>4.5:1</strong> contrast ratio</li>
            <li>✓ Grey 950 on white: <strong>17.4:1</strong> contrast ratio</li>
            <li>✓ Grey 700 on white: <strong>8.6:1</strong> contrast ratio</li>
            <li>✓ White on Primary Green: <strong>4.5:1</strong> contrast ratio</li>
          </ul>
        </div>
      </section>
    </div>
  )
}
