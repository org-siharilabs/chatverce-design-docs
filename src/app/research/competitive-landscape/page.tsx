export default function CompetitiveLandscapePage() {
  const competitors = [
    {
      name: 'Intercom',
      positioning: 'Enterprise customer messaging',
      strengths: ['Strong brand', 'Feature-rich', 'AI capabilities'],
      weaknesses: ['Expensive', 'Complex', 'Weak WhatsApp'],
      pricing: '$74-299/mo'
    },
    {
      name: 'Zendesk',
      positioning: 'Full-suite support platform',
      strengths: ['Enterprise trust', 'Integrations', 'Omnichannel'],
      weaknesses: ['Legacy UI', 'Slow innovation', 'High cost'],
      pricing: '$55-115/agent'
    },
    {
      name: 'Freshdesk',
      positioning: 'Mid-market helpdesk',
      strengths: ['Affordable', 'Easy setup', 'Good support'],
      weaknesses: ['Limited AI', 'Basic messaging', 'Feature gaps'],
      pricing: '$15-79/agent'
    },
    {
      name: 'Gupshup',
      positioning: 'WhatsApp API provider',
      strengths: ['WhatsApp expertise', 'API-first', 'Scale'],
      weaknesses: ['No UI/inbox', 'Developer-only', 'No CRM'],
      pricing: 'Usage-based'
    },
  ]

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Competitive Landscape</h1>
        <p className="text-xl text-gray-600">
          Key players in the conversational commerce and customer messaging space.
        </p>
      </div>

      {/* Positioning Map */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Market Positioning</h2>
        <div className="p-8 bg-gray-50 rounded-xl">
          <div className="relative h-64 border-l-2 border-b-2 border-gray-300">
            {/* Axes labels */}
            <div className="absolute -left-16 top-1/2 -rotate-90 text-sm text-gray-500">
              Feature Richness →
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-6 text-sm text-gray-500">
              Price →
            </div>
            
            {/* Competitors */}
            <div className="absolute top-8 right-8 px-3 py-1.5 bg-red-100 text-red-700 rounded-lg text-sm font-medium">
              Intercom
            </div>
            <div className="absolute top-16 right-24 px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium">
              Zendesk
            </div>
            <div className="absolute top-32 left-1/3 px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-sm font-medium">
              Freshdesk
            </div>
            <div className="absolute bottom-16 left-16 px-3 py-1.5 bg-amber-100 text-amber-700 rounded-lg text-sm font-medium">
              Gupshup
            </div>
            
            {/* Chatverce */}
            <div className="absolute top-24 left-1/2 px-3 py-1.5 bg-primary text-white rounded-lg text-sm font-medium shadow-lg">
              Chatverce ✨
            </div>
          </div>
        </div>
        <p className="text-sm text-gray-500 mt-4 text-center">
          Chatverce aims for the sweet spot: rich features at SMB-friendly pricing
        </p>
      </section>

      {/* Competitor Breakdown */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Competitor Analysis</h2>
        <div className="space-y-6">
          {competitors.map((comp) => (
            <div key={comp.name} className="p-6 border rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-lg">{comp.name}</h3>
                  <p className="text-sm text-gray-500">{comp.positioning}</p>
                </div>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm">{comp.pricing}</span>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm font-medium text-emerald-600 mb-2">Strengths</p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {comp.strengths.map((s) => (
                      <li key={s}>✓ {s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-medium text-red-600 mb-2">Weaknesses</p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {comp.weaknesses.map((w) => (
                      <li key={w}>✗ {w}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Differentiation */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Chatverce Differentiation</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-6 bg-primary-light rounded-xl">
            <h3 className="font-semibold mb-3">WhatsApp-First Design</h3>
            <p className="text-sm text-gray-600">
              Built around WhatsApp from day one, not bolted on. Deep integration with Business API features.
            </p>
          </div>
          <div className="p-6 bg-primary-light rounded-xl">
            <h3 className="font-semibold mb-3">Modern AI Integration</h3>
            <p className="text-sm text-gray-600">
              Koda AI built-in, not an add-on. Smart suggestions, auto-responses, seamless handoff.
            </p>
          </div>
          <div className="p-6 bg-primary-light rounded-xl">
            <h3 className="font-semibold mb-3">Beautiful, Fast UI</h3>
            <p className="text-sm text-gray-600">
              Consumer-grade design. Feels like using a great app, not enterprise software.
            </p>
          </div>
          <div className="p-6 bg-primary-light rounded-xl">
            <h3 className="font-semibold mb-3">SMB-Friendly Pricing</h3>
            <p className="text-sm text-gray-600">
              Transparent, affordable pricing. No per-seat fees. Scale without surprise costs.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
