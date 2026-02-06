export default function TypographyPage() {
  const typeScale = [
    { name: 'Display', size: '3rem / 48px', weight: '700', lineHeight: '1.1', class: 'text-display' },
    { name: 'H1', size: '2.25rem / 36px', weight: '700', lineHeight: '1.2', class: 'text-4xl font-bold' },
    { name: 'H2', size: '1.875rem / 30px', weight: '600', lineHeight: '1.3', class: 'text-3xl font-semibold' },
    { name: 'H3', size: '1.5rem / 24px', weight: '600', lineHeight: '1.4', class: 'text-2xl font-semibold' },
    { name: 'H4', size: '1.25rem / 20px', weight: '600', lineHeight: '1.4', class: 'text-xl font-semibold' },
    { name: 'Body Large', size: '1.125rem / 18px', weight: '400', lineHeight: '1.6', class: 'text-lg' },
    { name: 'Body', size: '1rem / 16px', weight: '400', lineHeight: '1.6', class: 'text-base' },
    { name: 'Body Small', size: '0.875rem / 14px', weight: '400', lineHeight: '1.5', class: 'text-sm' },
    { name: 'Caption', size: '0.75rem / 12px', weight: '400', lineHeight: '1.4', class: 'text-xs' },
  ]

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Typography</h1>
        <p className="text-xl text-gray-600">
          Inter is our primary typeface. Clean, modern, and highly readable at all sizes.
        </p>
      </div>

      {/* Font Family */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Font Family</h2>
        <div className="p-6 bg-gray-50 rounded-xl">
          <p className="text-4xl mb-2">Inter</p>
          <p className="text-gray-600">
            <code className="text-sm bg-gray-200 px-2 py-1 rounded">
              font-family: &apos;Inter&apos;, system-ui, sans-serif
            </code>
          </p>
        </div>
      </section>

      {/* Type Scale */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Type Scale</h2>
        <div className="space-y-6">
          {typeScale.map((type) => (
            <div key={type.name} className="flex items-baseline gap-8 pb-6 border-b">
              <div className="w-32 shrink-0">
                <p className="font-medium">{type.name}</p>
                <p className="text-xs text-gray-500">{type.size}</p>
              </div>
              <div className="flex-1">
                <p className={type.class}>
                  The quick brown fox jumps over the lazy dog
                </p>
              </div>
              <div className="text-xs text-gray-500 w-24 text-right">
                <p>Weight: {type.weight}</p>
                <p>Line: {type.lineHeight}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Font Weights */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Font Weights</h2>
        <div className="grid grid-cols-4 gap-6">
          <div>
            <p className="font-normal text-2xl mb-2">Regular</p>
            <p className="text-sm text-gray-500">400</p>
          </div>
          <div>
            <p className="font-medium text-2xl mb-2">Medium</p>
            <p className="text-sm text-gray-500">500</p>
          </div>
          <div>
            <p className="font-semibold text-2xl mb-2">Semibold</p>
            <p className="text-sm text-gray-500">600</p>
          </div>
          <div>
            <p className="font-bold text-2xl mb-2">Bold</p>
            <p className="text-sm text-gray-500">700</p>
          </div>
        </div>
      </section>

      {/* Usage */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Usage Guidelines</h2>
        <div className="prose max-w-none">
          <ul>
            <li><strong>Display</strong> — Hero sections, marketing pages only</li>
            <li><strong>H1-H4</strong> — Page titles, section headers, card titles</li>
            <li><strong>Body</strong> — Primary content, descriptions, paragraphs</li>
            <li><strong>Small/Caption</strong> — Labels, timestamps, metadata</li>
          </ul>
        </div>
      </section>
    </div>
  )
}
