import { Bot, Plus, Settings, Play, Pause, MessageSquare, Zap, GitBranch } from 'lucide-react'

export default function AIAgentsPage() {
  const mockAgents = [
    { name: 'Support Bot', status: 'active', conversations: 1240, resolution: 78, type: 'support' },
    { name: 'Sales Assistant', status: 'active', conversations: 560, resolution: 65, type: 'sales' },
    { name: 'FAQ Bot', status: 'paused', conversations: 890, resolution: 92, type: 'faq' },
  ]

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">AI Agents</h1>
        <p className="text-xl text-gray-600">
          Build, deploy, and manage AI-powered conversational agents for automated customer support.
        </p>
      </div>

      {/* Preview */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Preview</h2>
        <div className="border rounded-xl overflow-hidden bg-gray-50 p-6">
          <div className="bg-white rounded-lg border overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="font-semibold">AI Agents</h2>
              <button className="btn-primary flex items-center gap-2 text-sm">
                <Plus size={16} /> Create Agent
              </button>
            </div>

            {/* Agent Cards */}
            <div className="p-4 grid grid-cols-3 gap-4">
              {mockAgents.map((agent, i) => (
                <div key={i} className="p-4 border rounded-xl hover:border-primary hover:shadow-lg transition-all cursor-pointer">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center">
                        <Bot size={20} className="text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium">{agent.name}</h3>
                        <span className={`text-xs ${agent.status === 'active' ? 'text-emerald-600' : 'text-gray-500'}`}>
                          ● {agent.status}
                        </span>
                      </div>
                    </div>
                    <button className="p-1.5 hover:bg-gray-100 rounded">
                      <Settings size={16} className="text-gray-400" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500">Conversations</p>
                      <p className="font-semibold">{agent.conversations.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Resolution</p>
                      <p className="font-semibold">{agent.resolution}%</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Agent Builder */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Agent Builder</h2>
        <div className="grid grid-cols-3 gap-6">
          <div className="p-6 border rounded-xl">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <MessageSquare size={20} className="text-blue-600" />
            </div>
            <h3 className="font-semibold mb-2">Personality</h3>
            <p className="text-sm text-gray-600">
              Define agent name, avatar, greeting, tone of voice, and language settings.
            </p>
          </div>
          <div className="p-6 border rounded-xl">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Zap size={20} className="text-purple-600" />
            </div>
            <h3 className="font-semibold mb-2">Knowledge</h3>
            <p className="text-sm text-gray-600">
              Upload documents, FAQs, product catalogs. Agent learns from your data.
            </p>
          </div>
          <div className="p-6 border rounded-xl">
            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
              <GitBranch size={20} className="text-emerald-600" />
            </div>
            <h3 className="font-semibold mb-2">Flows</h3>
            <p className="text-sm text-gray-600">
              Visual flow builder for guided conversations and multi-step processes.
            </p>
          </div>
        </div>
      </section>

      {/* Configuration Options */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Configuration Options</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">Behavior Settings</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Response delay (simulate typing)</li>
              <li>• Handoff threshold (confidence level)</li>
              <li>• Escalation triggers (keywords, sentiment)</li>
              <li>• Business hours awareness</li>
              <li>• Language detection + switching</li>
            </ul>
          </div>
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">Integration Options</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• CRM sync (read/write contacts)</li>
              <li>• Order lookup (e-commerce integration)</li>
              <li>• Calendar booking</li>
              <li>• Custom webhooks</li>
              <li>• API actions</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Flow Builder UI */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Flow Builder Interface</h2>
        <div className="prose max-w-none">
          <p className="mb-4">Visual canvas for building conversation flows:</p>
          <ul>
            <li><strong>Nodes</strong> — Message, Question, Condition, API Call, Handoff</li>
            <li><strong>Connectors</strong> — Drag to connect nodes</li>
            <li><strong>Variables</strong> — Store and use data across the flow</li>
            <li><strong>Test Mode</strong> — Simulate conversations before deploying</li>
            <li><strong>Version History</strong> — Rollback to previous versions</li>
          </ul>
        </div>
      </section>

      {/* Analytics */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Agent Analytics</h2>
        <div className="grid grid-cols-4 gap-4">
          <div className="p-4 bg-gray-50 rounded-lg text-center">
            <p className="text-2xl font-bold text-primary">78%</p>
            <p className="text-sm text-gray-600">Resolution Rate</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg text-center">
            <p className="text-2xl font-bold text-primary">2.4s</p>
            <p className="text-sm text-gray-600">Avg Response</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg text-center">
            <p className="text-2xl font-bold text-primary">4.6</p>
            <p className="text-sm text-gray-600">Satisfaction</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg text-center">
            <p className="text-2xl font-bold text-primary">12%</p>
            <p className="text-sm text-gray-600">Escalation</p>
          </div>
        </div>
      </section>
    </div>
  )
}
