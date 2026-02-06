import { CheckCircle, Circle, Clock } from 'lucide-react'

export default function Week1Page() {
  const tasks = [
    {
      id: 1,
      title: 'Set up project scaffolding',
      description: 'Next.js 15 with App Router, TypeScript, Tailwind CSS 4, ESLint, Prettier',
      status: 'done',
      assignee: 'Dev',
      estimate: '4h',
    },
    {
      id: 2,
      title: 'Configure design tokens',
      description: 'Tailwind config with colors, typography, spacing, shadows from design system',
      status: 'done',
      assignee: 'Dev',
      estimate: '2h',
    },
    {
      id: 3,
      title: 'Build Button component',
      description: 'Primary, secondary, ghost, danger variants. Sizes: sm, md, lg. Loading state.',
      status: 'in-progress',
      assignee: 'Dev',
      estimate: '3h',
    },
    {
      id: 4,
      title: 'Build Input component',
      description: 'Text, email, password, search. Error state, helper text, icons.',
      status: 'todo',
      assignee: 'Dev',
      estimate: '3h',
    },
    {
      id: 5,
      title: 'Build Card component',
      description: 'Default, elevated, interactive variants. Header, body, footer slots.',
      status: 'todo',
      assignee: 'Dev',
      estimate: '2h',
    },
    {
      id: 6,
      title: 'Build Avatar component',
      description: 'Image with fallback, initials, status indicator. Sizes: xs through xl.',
      status: 'todo',
      assignee: 'Dev',
      estimate: '2h',
    },
    {
      id: 7,
      title: 'Build Badge component',
      description: 'Status badges, tags. Semantic colors.',
      status: 'todo',
      assignee: 'Dev',
      estimate: '1h',
    },
    {
      id: 8,
      title: 'Set up Storybook',
      description: 'Document all components with examples and props tables.',
      status: 'todo',
      assignee: 'Dev',
      estimate: '3h',
    },
  ]

  const statusIcon = (status: string) => {
    if (status === 'done') return <CheckCircle size={18} className="text-emerald-500" />
    if (status === 'in-progress') return <Clock size={18} className="text-amber-500" />
    return <Circle size={18} className="text-gray-300" />
  }

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Week 1 Tasks</h1>
        <p className="text-xl text-gray-600">
          Foundation: Project setup and core UI components.
        </p>
      </div>

      {/* Progress */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Progress</h2>
        <div className="flex gap-6 mb-4">
          <div className="flex items-center gap-2">
            <CheckCircle size={18} className="text-emerald-500" />
            <span className="text-sm">2 Done</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={18} className="text-amber-500" />
            <span className="text-sm">1 In Progress</span>
          </div>
          <div className="flex items-center gap-2">
            <Circle size={18} className="text-gray-300" />
            <span className="text-sm">5 To Do</span>
          </div>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500" style={{ width: '25%' }} />
        </div>
      </section>

      {/* Tasks */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Tasks</h2>
        <div className="space-y-3">
          {tasks.map((task) => (
            <div 
              key={task.id}
              className={`p-4 border rounded-lg ${
                task.status === 'done' ? 'bg-gray-50 opacity-70' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                {statusIcon(task.status)}
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className={`font-medium ${task.status === 'done' ? 'line-through text-gray-500' : ''}`}>
                      {task.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">{task.estimate}</span>
                      <span className="px-2 py-0.5 text-xs bg-gray-100 rounded-full">
                        {task.assignee}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Goals */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Week 1 Goals</h2>
        <div className="prose max-w-none">
          <ul>
            <li><strong>Project scaffold</strong> — Clean, well-structured codebase ready for development</li>
            <li><strong>Design system foundation</strong> — Tokens configured, consistent across app</li>
            <li><strong>Core components</strong> — Button, Input, Card, Avatar, Badge built and documented</li>
            <li><strong>Component docs</strong> — Storybook running with all components</li>
          </ul>
        </div>
      </section>

      {/* Definition of Done */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Definition of Done</h2>
        <div className="p-6 bg-gray-50 rounded-xl">
          <ul className="text-sm text-gray-600 space-y-2">
            <li>✓ Component matches Figma spec</li>
            <li>✓ TypeScript types complete</li>
            <li>✓ Responsive (works on mobile)</li>
            <li>✓ Accessible (keyboard, screen reader)</li>
            <li>✓ Storybook story with all variants</li>
            <li>✓ Code reviewed and approved</li>
          </ul>
        </div>
      </section>
    </div>
  )
}
