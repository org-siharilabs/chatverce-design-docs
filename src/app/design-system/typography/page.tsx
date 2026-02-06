export default function TypographyPage() {
  const typeScale = [
    { name: 'Display', size: '32px / 2rem', weight: '600', lineHeight: '1.2', sample: 'Display heading for heroes' },
    { name: 'H1', size: '24px / 1.5rem', weight: '600', lineHeight: '1.3', sample: 'Main page title' },
    { name: 'H2', size: '20px / 1.25rem', weight: '600', lineHeight: '1.4', sample: 'Section heading' },
    { name: 'H3', size: '18px / 1.125rem', weight: '600', lineHeight: '1.4', sample: 'Card title' },
    { name: 'Body Large', size: '16px / 1rem', weight: '400', lineHeight: '1.5', sample: 'Important body text and introductions' },
    { name: 'Body', size: '14px / 0.875rem', weight: '400', lineHeight: '1.5', sample: 'Default body text for content' },
    { name: 'Body Small', size: '13px / 0.8125rem', weight: '400', lineHeight: '1.5', sample: 'Secondary information and metadata' },
    { name: 'Caption', size: '12px / 0.75rem', weight: '400', lineHeight: '1.4', sample: 'Timestamps, labels, hints' },
  ]

  const fontWeights = [
    { name: 'Regular', value: '400', usage: 'Body text, descriptions' },
    { name: 'Medium', value: '500', usage: 'Button text, emphasis' },
    { name: 'Semibold', value: '600', usage: 'Headings, labels' },
    { name: 'Bold', value: '700', usage: 'Strong emphasis, display' },
  ]

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Typography</h1>
        <p className="text-xl text-gray-600">
          System font stack for optimal performance and native feel across platforms.
        </p>
      </div>

      {/* Font Family */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Font Family</h2>
        <div className="p-6 bg-gray-50 rounded-xl">
          <p className="text-3xl mb-4">System Font Stack</p>
          <code className="text-sm bg-gray-200 px-3 py-2 rounded block overflow-x-auto">
            font-family: -apple-system, BlinkMacSystemFont, &apos;Segoe UI&apos;, &apos;Roboto&apos;, &apos;Helvetica Neue&apos;, Arial, sans-serif;
          </code>
          <p className="text-sm text-gray-600 mt-4">
            Using the system font stack ensures optimal rendering and performance. 
            Text will appear native on each platform (San Francisco on Mac, Segoe UI on Windows, Roboto on Android).
          </p>
        </div>
      </section>

      {/* Type Scale */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Type Scale</h2>
        <div className="space-y-6">
          {typeScale.map((type) => (
            <div key={type.name} className="flex items-baseline gap-8 pb-6 border-b">
              <div className="w-28 shrink-0">
                <p className="font-semibold">{type.name}</p>
                <p className="text-xs text-gray-500">{type.size}</p>
              </div>
              <div className="flex-1">
                <p style={{ 
                  fontSize: type.size.split(' / ')[0], 
                  fontWeight: parseInt(type.weight), 
                  lineHeight: type.lineHeight 
                }}>
                  {type.sample}
                </p>
              </div>
              <div className="text-xs text-gray-500 w-24 text-right shrink-0">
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
          {fontWeights.map((weight) => (
            <div key={weight.name} className="text-center p-6 border rounded-xl">
              <p style={{ fontWeight: parseInt(weight.value) }} className="text-3xl mb-3">
                Aa
              </p>
              <p className="font-semibold">{weight.name}</p>
              <p className="text-sm text-gray-500">{weight.value}</p>
              <p className="text-xs text-gray-600 mt-2">{weight.usage}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CSS Reference */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">CSS Reference</h2>
        <div className="bg-gray-900 rounded-xl p-6 text-gray-100 font-mono text-sm overflow-x-auto">
          <pre>{`/* Typography Scale */
.text-display { font-size: 32px; font-weight: 600; line-height: 1.2; }
.text-h1      { font-size: 24px; font-weight: 600; line-height: 1.3; }
.text-h2      { font-size: 20px; font-weight: 600; line-height: 1.4; }
.text-h3      { font-size: 18px; font-weight: 600; line-height: 1.4; }
.text-body-lg { font-size: 16px; font-weight: 400; line-height: 1.5; }
.text-body    { font-size: 14px; font-weight: 400; line-height: 1.5; }
.text-body-sm { font-size: 13px; font-weight: 400; line-height: 1.5; }
.text-caption { font-size: 12px; font-weight: 400; line-height: 1.4; }

/* Text Colors */
.text-primary   { color: #0a0a0a; }  /* Grey 950 */
.text-secondary { color: #374151; }  /* Grey 700 */
.text-tertiary  { color: #6b7280; }  /* Grey 500 */
.text-muted     { color: #9ca3af; }  /* Grey 400 */`}</pre>
        </div>
      </section>

      {/* Usage Guidelines */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Usage Guidelines</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">✅ Do</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Use Display for hero sections only</li>
              <li>• Use H1 for page titles</li>
              <li>• Use Body (14px) for all content text</li>
              <li>• Use Caption for timestamps and labels</li>
              <li>• Maintain consistent line heights</li>
            </ul>
          </div>
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">❌ Don&apos;t</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Don&apos;t use font sizes smaller than 12px</li>
              <li>• Don&apos;t mix more than 3 weights on one page</li>
              <li>• Don&apos;t use Display for regular content</li>
              <li>• Don&apos;t underline text except for links</li>
              <li>• Don&apos;t use all caps except for status pills</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
