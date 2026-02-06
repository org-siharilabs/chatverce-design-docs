export default function MarketAnalysisPage() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Market Analysis</h1>
        <p className="text-xl text-gray-600">
          Understanding the conversational commerce landscape and Chatverce&apos;s position.
        </p>
      </div>

      {/* Market Size */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Market Size & Growth</h2>
        <div className="grid grid-cols-3 gap-6">
          <div className="p-6 bg-primary-light rounded-xl text-center">
            <p className="text-4xl font-bold text-primary">$15.2B</p>
            <p className="text-sm text-gray-600 mt-2">Conversational AI Market (2024)</p>
          </div>
          <div className="p-6 bg-primary-light rounded-xl text-center">
            <p className="text-4xl font-bold text-primary">24.3%</p>
            <p className="text-sm text-gray-600 mt-2">CAGR (2024-2030)</p>
          </div>
          <div className="p-6 bg-primary-light rounded-xl text-center">
            <p className="text-4xl font-bold text-primary">$58.7B</p>
            <p className="text-sm text-gray-600 mt-2">Projected by 2030</p>
          </div>
        </div>
      </section>

      {/* Key Trends */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Key Trends</h2>
        <div className="space-y-4">
          <div className="p-4 border-l-4 border-primary bg-gray-50">
            <h3 className="font-semibold">1. WhatsApp Business API Adoption</h3>
            <p className="text-sm text-gray-600 mt-1">
              50M+ businesses use WhatsApp Business. Enterprise API adoption growing 40% YoY.
            </p>
          </div>
          <div className="p-4 border-l-4 border-emerald-500 bg-gray-50">
            <h3 className="font-semibold">2. AI-First Customer Service</h3>
            <p className="text-sm text-gray-600 mt-1">
              70% of customer interactions will be handled by AI by 2025. Human-AI handoff is key.
            </p>
          </div>
          <div className="p-4 border-l-4 border-amber-500 bg-gray-50">
            <h3 className="font-semibold">3. Unified Inbox Demand</h3>
            <p className="text-sm text-gray-600 mt-1">
              Businesses manage 3.5 channels on average. Need for consolidation is critical.
            </p>
          </div>
          <div className="p-4 border-l-4 border-blue-500 bg-gray-50">
            <h3 className="font-semibold">4. SMB Market Expansion</h3>
            <p className="text-sm text-gray-600 mt-1">
              SMBs are 80% of the market but underserved. Opportunity for affordable, easy solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Target Segments */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Target Segments</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">Primary: E-commerce SMBs</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• 10-100 employees</li>
              <li>• D2C brands, online stores</li>
              <li>• High customer interaction volume</li>
              <li>• Pain: managing multiple channels</li>
              <li>• Budget: $100-500/month</li>
            </ul>
          </div>
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">Secondary: Service Businesses</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Clinics, salons, agencies</li>
              <li>• Appointment-based businesses</li>
              <li>• Need: booking, reminders, follow-ups</li>
              <li>• Pain: no-shows, manual scheduling</li>
              <li>• Budget: $50-200/month</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Geography */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Geographic Focus</h2>
        <div className="prose max-w-none">
          <p><strong>Initial markets:</strong></p>
          <ul>
            <li><strong>India</strong> — Largest WhatsApp market (500M+ users), growing D2C ecosystem</li>
            <li><strong>Brazil</strong> — WhatsApp dominance, thriving e-commerce</li>
            <li><strong>Mexico</strong> — Strong SMB adoption of messaging</li>
            <li><strong>Indonesia</strong> — Massive WhatsApp usage, emerging commerce</li>
          </ul>
          <p className="mt-4"><strong>Expansion:</strong> MENA, Europe, Southeast Asia</p>
        </div>
      </section>
    </div>
  )
}
