import { Target, Zap, Heart, Users } from 'lucide-react'

export default function ProductVisionPage() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Product Vision</h1>
        <p className="text-xl text-gray-600">
          Where Chatverce is headed and why it matters.
        </p>
      </div>

      {/* Vision Statement */}
      <section className="p-8 bg-gradient-to-r from-primary to-indigo-600 rounded-2xl text-white">
        <h2 className="text-3xl font-bold mb-4">Vision</h2>
        <p className="text-xl opacity-90">
          &ldquo;Make every business conversation as natural as texting a friend — powered by AI, 
          delivered through the channels customers already love.&rdquo;
        </p>
      </section>

      {/* Mission */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Mission</h2>
        <p className="text-lg text-gray-600">
          Empower small and medium businesses to provide world-class customer experiences 
          through conversational AI, without the complexity or cost of enterprise solutions.
        </p>
      </section>

      {/* Core Values */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Product Principles</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-6 border rounded-xl">
            <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center mb-4">
              <Target className="text-primary" size={24} />
            </div>
            <h3 className="font-semibold text-lg mb-2">Simplicity First</h3>
            <p className="text-gray-600">
              Every feature must be obvious. If it needs a manual, it&apos;s too complex. 
              We hide complexity, not power.
            </p>
          </div>
          <div className="p-6 border rounded-xl">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
              <Zap className="text-emerald-600" size={24} />
            </div>
            <h3 className="font-semibold text-lg mb-2">Speed Matters</h3>
            <p className="text-gray-600">
              Fast UI, fast responses, fast setup. Time is money for SMBs. 
              Every second we save is value delivered.
            </p>
          </div>
          <div className="p-6 border rounded-xl">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4">
              <Heart className="text-red-500" size={24} />
            </div>
            <h3 className="font-semibold text-lg mb-2">Delight in Details</h3>
            <p className="text-gray-600">
              The little things matter. Animations, copy, empty states — 
              every touchpoint should feel crafted.
            </p>
          </div>
          <div className="p-6 border rounded-xl">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <Users className="text-blue-600" size={24} />
            </div>
            <h3 className="font-semibold text-lg mb-2">Human + AI</h3>
            <p className="text-gray-600">
              AI augments humans, doesn&apos;t replace them. Seamless handoff, 
              transparent automation, human oversight.
            </p>
          </div>
        </div>
      </section>

      {/* Roadmap Themes */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Strategic Themes (2024-2025)</h2>
        <div className="space-y-4">
          <div className="p-4 border-l-4 border-primary bg-gray-50">
            <h3 className="font-semibold">Q1-Q2: Foundation Excellence</h3>
            <p className="text-sm text-gray-600 mt-1">
              Nail the core inbox experience. WhatsApp + Instagram. Fast, reliable, beautiful.
            </p>
          </div>
          <div className="p-4 border-l-4 border-emerald-500 bg-gray-50">
            <h3 className="font-semibold">Q2-Q3: AI Superpowers</h3>
            <p className="text-sm text-gray-600 mt-1">
              Koda AI v2. Smart replies, auto-categorization, sentiment analysis, resolution prediction.
            </p>
          </div>
          <div className="p-4 border-l-4 border-amber-500 bg-gray-50">
            <h3 className="font-semibold">Q3-Q4: Commerce Integration</h3>
            <p className="text-sm text-gray-600 mt-1">
              Shopify, WooCommerce plugins. Order lookup, cart recovery, payment links in chat.
            </p>
          </div>
          <div className="p-4 border-l-4 border-blue-500 bg-gray-50">
            <h3 className="font-semibold">Q4+: Platform Expansion</h3>
            <p className="text-sm text-gray-600 mt-1">
              Telegram, Email, Voice. Mobile apps. API marketplace. Vertical solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">North Star Metrics</h2>
        <div className="grid grid-cols-3 gap-6">
          <div className="p-6 bg-gray-50 rounded-xl text-center">
            <p className="text-4xl font-bold text-primary mb-2">80%</p>
            <p className="text-sm text-gray-600">Response rate target</p>
            <p className="text-xs text-gray-400 mt-1">% messages replied within 5 min</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-xl text-center">
            <p className="text-4xl font-bold text-primary mb-2">60%</p>
            <p className="text-sm text-gray-600">AI resolution rate</p>
            <p className="text-xs text-gray-400 mt-1">Queries resolved without human</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-xl text-center">
            <p className="text-4xl font-bold text-primary mb-2">4.5+</p>
            <p className="text-sm text-gray-600">Customer satisfaction</p>
            <p className="text-xs text-gray-400 mt-1">Average CSAT score</p>
          </div>
        </div>
      </section>
    </div>
  )
}
