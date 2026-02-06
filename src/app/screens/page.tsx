export default function ScreensPage() {
  return (
    <div className="prose">
      <h1>Screen Specifications</h1>
      <p className="text-xl text-gray-600">
        Detailed specifications for every screen in the Chatverce redesign, 
        including layouts, interactions, and responsive behavior.
      </p>

      <h2>Core Screens</h2>
      <ul>
        <li><a href="/screens/dashboard">Dashboard</a> - Main analytics and overview</li>
        <li><a href="/screens/conversations">Conversations List</a> - Chat inbox and filtering</li>
        <li><a href="/screens/chat-view">Chat View</a> - Individual conversation interface</li>
        <li><a href="/screens/crm-table">CRM Table</a> - Customer data management</li>
        <li><a href="/screens/campaigns">Campaigns</a> - Marketing campaign management</li>
        <li><a href="/screens/ai-agents">AI Agents</a> - Agent builder interface</li>
      </ul>

      <h2>Design Approach</h2>
      <p>
        Each screen specification includes:
      </p>
      <ul>
        <li>Layout structure and grid system</li>
        <li>Component inventory</li>
        <li>Responsive breakpoints</li>
        <li>Interaction patterns</li>
        <li>Empty and error states</li>
      </ul>
    </div>
  )
}
