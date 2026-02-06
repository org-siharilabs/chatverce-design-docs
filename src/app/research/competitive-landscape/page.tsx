export default function CompetitiveLandscapePage() {
  const tier1 = [
    { name: 'Intercom', pricing: '$74-$395/seat/mo', position: 'Enterprise customer messaging' },
    { name: 'Zendesk', pricing: '$55-$115/agent/mo', position: 'Full-suite support platform' },
    { name: 'HubSpot', pricing: '$45-$3,600/mo', position: 'All-in-one CRM + marketing' },
    { name: 'Salesforce', pricing: '$75-$300/user/mo', position: 'Enterprise service cloud' },
  ]

  const competitors = [
    {
      name: 'Intercom',
      strengths: ['Best-in-class messenger widget', 'Strong brand', 'Comprehensive feature set'],
      weaknesses: ['Expensive ($200+/seat at scale)', 'Nickel-and-diming for email, SMS', 'Complexity (6 product lines)', 'Poor WhatsApp support'],
      userComplaints: ['"Pricing is insane once you hit scale"', '"Too many clicks for simple things"', '"WhatsApp feels bolted on"'],
    },
    {
      name: 'HubSpot',
      strengths: ['Generous free tier', 'All-in-one platform', 'Great content/education'],
      weaknesses: ['Massive price jump (Free → $890/mo)', 'Siloed products', 'CRM-centric not conversation-first', 'Slow UI (2-3s load times)'],
      userComplaints: ['"Free tier is bait"', '"UI is overwhelming"', '"Reporting requires SQL knowledge"'],
    },
    {
      name: 'Zendesk',
      strengths: ['Mature ticketing system', 'Strong integrations', 'Enterprise-ready'],
      weaknesses: ['Dated UI (feels 2010)', 'Everything is a "ticket"', 'Fragmented acquisitions', 'WhatsApp is expensive add-on'],
      userComplaints: ['"Feels ancient"', '"Every feature is an upsell"', '"Treats customers like tickets"'],
    },
    {
      name: 'Drift',
      strengths: ['Beautiful UI', 'Conversational marketing focus', 'Strong sales enablement'],
      weaknesses: ['Absurdly expensive ($2,500/mo min)', 'Sales-focused only', 'No CRM built-in', 'Web chat only, no WhatsApp'],
      userComplaints: ['"Great product, can\'t afford it"', '"Too focused on sales"'],
    },
  ]

  const wrongApproaches = [
    {
      title: 'Feature Bloat Disguised as Value',
      description: 'Intercom has 50+ features across 6 product lines. HubSpot has hundreds of tools. Users pay for features they\'ll never use.',
      problem: 'More features ≠ better product. Creates decision paralysis, steep learning curves, slow interfaces.',
    },
    {
      title: 'Siloed Products Sold as "Platforms"',
      description: 'Every vendor claims "all-in-one" but they\'re really separate products duct-taped together from acquisitions.',
      problem: 'Zendesk bought 10+ companies, each with its own UI. The "unified platform" promise is a lie.',
    },
    {
      title: 'CRM-First, Conversation-Last',
      description: 'Traditional CRMs think in Leads, Opportunities, Deals. But customers just want a conversation and an answer.',
      problem: 'Users forced to translate every human interaction into database fields and pipeline stages.',
    },
    {
      title: 'Pricing Designed to Extract Maximum Revenue',
      description: 'Per-seat pricing, feature gating, conversation limits, hidden costs for email/SMS/push.',
      problem: 'Companies pay far more than advertised prices.',
    },
  ]

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Competitive Analysis</h1>
        <p className="text-xl text-gray-600">
          The customer messaging/CRM market is <strong>bloated</strong>, <strong>fragmented</strong>, 
          and <strong>fundamentally broken</strong>.
        </p>
      </div>

      {/* Executive Summary */}
      <section className="p-6 bg-green-50 border border-green-200 rounded-xl">
        <h2 className="text-lg font-semibold text-green-800 mb-3">The Opportunity</h2>
        <p className="text-green-700">
          Build a platform that is both <strong>simple enough for a solopreneur</strong> and 
          <strong> powerful enough for an enterprise</strong>. One that puts <strong>conversations first</strong> and 
          treats CRM, campaigns, and automation as supporting actors — not separate products.
        </p>
      </section>

      {/* Market Tiers */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Market Landscape</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left py-3 px-4 font-medium">Tier 1: Enterprise Giants</th>
                <th className="text-left py-3 px-4 font-medium">Pricing</th>
                <th className="text-left py-3 px-4 font-medium">Position</th>
              </tr>
            </thead>
            <tbody>
              {tier1.map((comp) => (
                <tr key={comp.name} className="border-b">
                  <td className="py-3 px-4 font-medium">{comp.name}</td>
                  <td className="py-3 px-4 text-gray-600">{comp.pricing}</td>
                  <td className="py-3 px-4 text-gray-600">{comp.position}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* What They Get Wrong */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">What They All Get Wrong</h2>
        <div className="grid grid-cols-2 gap-6">
          {wrongApproaches.map((item) => (
            <div key={item.title} className="p-6 border rounded-xl">
              <h3 className="font-semibold text-red-700 mb-3">{item.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{item.description}</p>
              <p className="text-sm text-red-600"><strong>The problem:</strong> {item.problem}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Competitor Deep Dives */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Competitor Deep Dive</h2>
        <div className="space-y-6">
          {competitors.map((comp) => (
            <div key={comp.name} className="p-6 border rounded-xl">
              <h3 className="font-semibold text-xl mb-4">{comp.name}</h3>
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <h4 className="text-sm font-medium text-green-700 mb-2">Strengths</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {comp.strengths.map((s, i) => <li key={i}>✓ {s}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-red-700 mb-2">Weaknesses</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {comp.weaknesses.map((w, i) => <li key={i}>✗ {w}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">User Complaints</h4>
                  <ul className="text-sm text-gray-500 italic space-y-1">
                    {comp.userComplaints.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WhatsApp Opportunity */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">The WhatsApp Opportunity</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-6 bg-green-50 border border-green-200 rounded-xl">
            <h3 className="font-semibold text-green-800 mb-4">Market Reality</h3>
            <ul className="text-sm text-green-700 space-y-2">
              <li>• <strong>2.7 billion</strong> WhatsApp users globally</li>
              <li>• <strong>70-90% read rates</strong> (vs 20-30% email)</li>
              <li>• Businesses desperately want to use it</li>
            </ul>
          </div>
          <div className="p-6 bg-yellow-50 border border-yellow-200 rounded-xl">
            <h3 className="font-semibold text-yellow-800 mb-4">Current Gap</h3>
            <p className="text-sm text-yellow-700">
              No one has built a <strong>WhatsApp-first</strong> business platform that is:
              simple enough for SMBs, powerful enough for enterprises, and affordable enough to scale.
            </p>
          </div>
        </div>
      </section>

      {/* Chatverce Differentiation */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Chatverce Differentiation</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-6 border-2 border-green-500 rounded-xl">
            <h3 className="font-semibold mb-3">WhatsApp-First Design</h3>
            <p className="text-sm text-gray-600">Built around WhatsApp from day one, not bolted on.</p>
          </div>
          <div className="p-6 border-2 border-green-500 rounded-xl">
            <h3 className="font-semibold mb-3">Modern AI Integration</h3>
            <p className="text-sm text-gray-600">Koda AI built-in. Smart suggestions, auto-responses, seamless handoff.</p>
          </div>
          <div className="p-6 border-2 border-green-500 rounded-xl">
            <h3 className="font-semibold mb-3">Beautiful, Fast UI</h3>
            <p className="text-sm text-gray-600">Consumer-grade design. Feels like using a great app, not enterprise software.</p>
          </div>
          <div className="p-6 border-2 border-green-500 rounded-xl">
            <h3 className="font-semibold mb-3">SMB-Friendly Pricing</h3>
            <p className="text-sm text-gray-600">Transparent, affordable. No per-seat fees. Scale without surprise costs.</p>
          </div>
        </div>
      </section>

      {/* Disruption Strategy */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Disruption Strategies</h2>
        <div className="space-y-4">
          <div className="p-6 border-l-4 border-green-500 bg-gray-50">
            <h3 className="font-semibold">Strategy 1: Be the Anti-Intercom</h3>
            <p className="text-sm text-gray-600 mt-1">&quot;Everything Intercom does, for 1/10th the price&quot;</p>
            <p className="text-sm text-green-700 mt-2 font-medium">Marketing: &quot;Intercom charges $200/seat. We charge $49 total.&quot;</p>
          </div>
          <div className="p-6 border-l-4 border-blue-500 bg-gray-50">
            <h3 className="font-semibold">Strategy 2: WhatsApp-First Platform</h3>
            <p className="text-sm text-gray-600 mt-1">&quot;The only business platform built for WhatsApp&quot;</p>
            <p className="text-sm text-blue-700 mt-2 font-medium">Marketing: &quot;Your customers are on WhatsApp. Your business should be too.&quot;</p>
          </div>
          <div className="p-6 border-l-4 border-purple-500 bg-gray-50">
            <h3 className="font-semibold">Strategy 3: Conversation-First CRM</h3>
            <p className="text-sm text-gray-600 mt-1">&quot;CRM that works the way you do&quot;</p>
            <p className="text-sm text-purple-700 mt-2 font-medium">Marketing: &quot;Stop entering data. Start having conversations.&quot;</p>
          </div>
        </div>
      </section>
    </div>
  )
}
