export default function SpacingPage() {
  const spacingScale = [
    { name: '0', value: '0px', class: 'w-0' },
    { name: '1', value: '4px', class: 'w-1' },
    { name: '2', value: '8px', class: 'w-2' },
    { name: '3', value: '12px', class: 'w-3' },
    { name: '4', value: '16px', class: 'w-4' },
    { name: '5', value: '20px', class: 'w-5' },
    { name: '6', value: '24px', class: 'w-6' },
    { name: '8', value: '32px', class: 'w-8' },
    { name: '10', value: '40px', class: 'w-10' },
    { name: '12', value: '48px', class: 'w-12' },
    { name: '16', value: '64px', class: 'w-16' },
    { name: '20', value: '80px', class: 'w-20' },
    { name: '24', value: '96px', class: 'w-24' },
  ]

  const borderRadius = [
    { name: 'none', value: '0px', class: 'rounded-none' },
    { name: 'sm', value: '2px', class: 'rounded-sm' },
    { name: 'DEFAULT', value: '4px', class: 'rounded' },
    { name: 'md', value: '6px', class: 'rounded-md' },
    { name: 'lg', value: '8px', class: 'rounded-lg' },
    { name: 'xl', value: '12px', class: 'rounded-xl' },
    { name: '2xl', value: '16px', class: 'rounded-2xl' },
    { name: 'full', value: '9999px', class: 'rounded-full' },
  ]

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Spacing</h1>
        <p className="text-xl text-gray-600">
          Our spacing system uses an 8px base grid for consistent, harmonious layouts.
        </p>
      </div>

      {/* Spacing Scale */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Spacing Scale</h2>
        <div className="space-y-3">
          {spacingScale.map((space) => (
            <div key={space.name} className="flex items-center gap-4">
              <div className="w-16 text-sm font-mono text-gray-500">{space.name}</div>
              <div className="w-20 text-sm text-gray-600">{space.value}</div>
              <div className={`h-4 bg-primary rounded ${space.class}`} style={{ minWidth: space.value }} />
            </div>
          ))}
        </div>
      </section>

      {/* Border Radius */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Border Radius</h2>
        <div className="grid grid-cols-4 gap-6">
          {borderRadius.map((radius) => (
            <div key={radius.name} className="text-center">
              <div className={`w-20 h-20 bg-primary mx-auto mb-3 ${radius.class}`} />
              <p className="font-medium">{radius.name}</p>
              <p className="text-sm text-gray-500">{radius.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Grid System */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Grid System</h2>
        <div className="prose max-w-none mb-6">
          <p>Chatverce uses a 12-column grid with responsive breakpoints:</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">Breakpoint</th>
                <th className="text-left py-3 px-4">Min Width</th>
                <th className="text-left py-3 px-4">Container</th>
                <th className="text-left py-3 px-4">Columns</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-3 px-4 font-mono">sm</td>
                <td className="py-3 px-4">640px</td>
                <td className="py-3 px-4">640px</td>
                <td className="py-3 px-4">4</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4 font-mono">md</td>
                <td className="py-3 px-4">768px</td>
                <td className="py-3 px-4">768px</td>
                <td className="py-3 px-4">8</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4 font-mono">lg</td>
                <td className="py-3 px-4">1024px</td>
                <td className="py-3 px-4">1024px</td>
                <td className="py-3 px-4">12</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4 font-mono">xl</td>
                <td className="py-3 px-4">1280px</td>
                <td className="py-3 px-4">1280px</td>
                <td className="py-3 px-4">12</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-mono">2xl</td>
                <td className="py-3 px-4">1536px</td>
                <td className="py-3 px-4">1536px</td>
                <td className="py-3 px-4">12</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Common Patterns */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Common Spacing Patterns</h2>
        <div className="prose max-w-none">
          <ul>
            <li><strong>Page padding</strong> — <code>p-6</code> (24px) on mobile, <code>p-8</code> (32px) on desktop</li>
            <li><strong>Card padding</strong> — <code>p-4</code> (16px) to <code>p-6</code> (24px)</li>
            <li><strong>Section gaps</strong> — <code>gap-8</code> (32px) to <code>gap-12</code> (48px)</li>
            <li><strong>Element gaps</strong> — <code>gap-2</code> (8px) to <code>gap-4</code> (16px)</li>
            <li><strong>Inline gaps</strong> — <code>gap-1</code> (4px) to <code>gap-2</code> (8px)</li>
          </ul>
        </div>
      </section>
    </div>
  )
}
