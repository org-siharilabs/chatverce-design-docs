export default function SpacingPage() {
  const spacingScale = [
    { name: 'xs', value: '4px', tailwind: 'p-1' },
    { name: 'sm', value: '8px', tailwind: 'p-2' },
    { name: 'md', value: '12px', tailwind: 'p-3' },
    { name: 'base', value: '16px', tailwind: 'p-4' },
    { name: 'lg', value: '20px', tailwind: 'p-5' },
    { name: 'xl', value: '24px', tailwind: 'p-6' },
    { name: '2xl', value: '32px', tailwind: 'p-8' },
    { name: '3xl', value: '40px', tailwind: 'p-10' },
    { name: '4xl', value: '48px', tailwind: 'p-12' },
  ]

  const layoutDimensions = [
    { element: 'Sidebar (collapsed)', value: '64px' },
    { element: 'Sidebar (expanded)', value: '240px' },
    { element: 'Top Bar', value: '64px height' },
    { element: 'Top Bar Padding', value: '0 24px' },
    { element: 'Main Content Padding', value: '24px 32px' },
    { element: 'Card Padding', value: '16px' },
    { element: 'Button Height (default)', value: '40px' },
    { element: 'Button Height (small)', value: '32px' },
    { element: 'Button Height (large)', value: '48px' },
    { element: 'Input Height', value: '40px' },
    { element: 'Icon Button', value: '36px × 36px' },
  ]

  const shadows = [
    { name: 'Level 1', value: '0 1px 2px rgba(0, 0, 0, 0.05)', usage: 'Cards, subtle elevation' },
    { name: 'Level 2', value: '0 2px 4px rgba(0, 0, 0, 0.06)', usage: 'Hover states, floating elements' },
    { name: 'Level 3', value: '0 4px 6px rgba(0, 0, 0, 0.07)', usage: 'Dropdowns, popovers' },
    { name: 'Level 4', value: '0 8px 16px rgba(0, 0, 0, 0.08)', usage: 'Modals, dialogs' },
  ]

  const borderRadius = [
    { name: 'none', value: '0px' },
    { name: 'sm', value: '4px' },
    { name: 'md', value: '6px' },
    { name: 'lg', value: '8px' },
    { name: 'xl', value: '12px' },
    { name: 'full', value: '9999px' },
  ]

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Spacing</h1>
        <p className="text-xl text-gray-600">
          Chatverce uses a 4px base unit grid for consistent, harmonious layouts.
        </p>
      </div>

      {/* Base Unit */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Base Unit: 4px</h2>
        <div className="p-6 bg-gray-50 rounded-xl">
          <p className="text-gray-600">
            All spacing values are multiples of 4px. This creates visual rhythm and makes it 
            easy to maintain consistency across the interface.
          </p>
        </div>
      </section>

      {/* Spacing Scale */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Spacing Scale</h2>
        <div className="space-y-3">
          {spacingScale.map((space) => (
            <div key={space.name} className="flex items-center gap-4">
              <div className="w-16 text-sm font-mono text-gray-500">{space.name}</div>
              <div className="w-20 text-sm text-gray-600">{space.value}</div>
              <div className="w-20 text-sm text-gray-400 font-mono">{space.tailwind}</div>
              <div 
                className="h-4 bg-green-500 rounded" 
                style={{ width: space.value }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Layout Dimensions */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Layout Dimensions</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left py-3 px-4 font-medium">Element</th>
                <th className="text-left py-3 px-4 font-medium">Value</th>
              </tr>
            </thead>
            <tbody>
              {layoutDimensions.map((dim) => (
                <tr key={dim.element} className="border-b">
                  <td className="py-3 px-4">{dim.element}</td>
                  <td className="py-3 px-4 font-mono text-gray-600">{dim.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Elevation / Shadows */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Elevation (Shadows)</h2>
        <div className="grid grid-cols-4 gap-6">
          {shadows.map((shadow) => (
            <div key={shadow.name} className="text-center">
              <div 
                className="h-24 bg-white rounded-lg mb-4"
                style={{ boxShadow: shadow.value }}
              />
              <p className="font-semibold">{shadow.name}</p>
              <p className="text-xs text-gray-600 mt-1">{shadow.usage}</p>
              <code className="text-xs text-gray-400 block mt-2 break-all">{shadow.value}</code>
            </div>
          ))}
        </div>
      </section>

      {/* Border Radius */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Border Radius</h2>
        <div className="grid grid-cols-6 gap-4">
          {borderRadius.map((radius) => (
            <div key={radius.name} className="text-center">
              <div 
                className="w-16 h-16 bg-green-500 mx-auto mb-3"
                style={{ borderRadius: radius.value }}
              />
              <p className="font-medium">{radius.name}</p>
              <p className="text-sm text-gray-500">{radius.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            <strong>Usage:</strong> Use <code className="bg-gray-200 px-1 rounded">6px</code> for buttons and inputs, 
            <code className="bg-gray-200 px-1 rounded">8px</code> for cards and containers, 
            <code className="bg-gray-200 px-1 rounded">12px</code> for modals, and 
            <code className="bg-gray-200 px-1 rounded">full</code> for avatars and pills.
          </p>
        </div>
      </section>

      {/* Layout Backgrounds */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Layout Backgrounds</h2>
        <div className="grid grid-cols-3 gap-6">
          <div className="p-6 border rounded-xl">
            <div className="w-full h-16 bg-white border rounded mb-3" />
            <p className="font-medium">Sidebar / Top Bar</p>
            <p className="text-sm text-gray-500 font-mono">#ffffff</p>
            <p className="text-xs text-gray-600 mt-1">Border: 1px solid #e5e7eb</p>
          </div>
          <div className="p-6 border rounded-xl">
            <div className="w-full h-16 rounded mb-3" style={{ backgroundColor: '#f9fafb' }} />
            <p className="font-medium">Main Content Area</p>
            <p className="text-sm text-gray-500 font-mono">#f9fafb</p>
            <p className="text-xs text-gray-600 mt-1">Grey 50</p>
          </div>
          <div className="p-6 border rounded-xl">
            <div className="w-full h-16 bg-white border rounded mb-3 shadow-sm" />
            <p className="font-medium">Cards</p>
            <p className="text-sm text-gray-500 font-mono">#ffffff</p>
            <p className="text-xs text-gray-600 mt-1">Border + Level 1 shadow</p>
          </div>
        </div>
      </section>

      {/* CSS Reference */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">CSS Reference</h2>
        <div className="bg-gray-900 rounded-xl p-6 text-gray-100 font-mono text-sm overflow-x-auto">
          <pre>{`/* Spacing Variables */
--space-xs: 4px;
--space-sm: 8px;
--space-md: 12px;
--space-base: 16px;
--space-lg: 20px;
--space-xl: 24px;
--space-2xl: 32px;
--space-3xl: 40px;
--space-4xl: 48px;

/* Shadows */
--shadow-1: 0 1px 2px rgba(0, 0, 0, 0.05);
--shadow-2: 0 2px 4px rgba(0, 0, 0, 0.06);
--shadow-3: 0 4px 6px rgba(0, 0, 0, 0.07);
--shadow-4: 0 8px 16px rgba(0, 0, 0, 0.08);

/* Border Radius */
--radius-sm: 4px;
--radius-md: 6px;
--radius-lg: 8px;
--radius-xl: 12px;
--radius-full: 9999px;`}</pre>
        </div>
      </section>
    </div>
  )
}
