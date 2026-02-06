export default function DesignSystemPage() {
  return (
    <div className="prose">
      <h1>Design System</h1>
      <p className="text-xl text-gray-600">
        The Chatverce Design System provides the foundation for building consistent, 
        beautiful user interfaces across all Chatverce products.
      </p>

      <h2>Foundation</h2>
      <ul>
        <li><a href="/design-system/colors">Colors</a> - Brand colors, semantic palette, and usage guidelines</li>
        <li><a href="/design-system/typography">Typography</a> - Font scales, weights, and hierarchy</li>
        <li><a href="/design-system/spacing">Spacing</a> - 8px grid system and spacing tokens</li>
      </ul>

      <h2>Components</h2>
      <ul>
        <li><a href="/design-system/components">Component Library</a> - Buttons, inputs, cards, and more</li>
        <li><a href="/design-system/animations">Animations</a> - Motion guidelines and transitions</li>
      </ul>

      <h2>Design Principles</h2>
      <ol>
        <li><strong>Simplicity</strong> - Clean layouts, no clutter</li>
        <li><strong>Speed</strong> - Instant feedback, smooth interactions</li>
        <li><strong>Clarity</strong> - Obvious navigation, clear hierarchy</li>
        <li><strong>Consistency</strong> - Same patterns throughout</li>
        <li><strong>Delight</strong> - Subtle animations, perfect details</li>
      </ol>
    </div>
  )
}
