import { CheckCircle, Circle, Clock } from 'lucide-react'

export default function Week2Page() {
  const tasks = [
    {
      id: 1,
      title: 'Build Modal component',
      description: 'Accessible modal with portal, focus trap, escape to close. Sizes: sm, md, lg, full.',
      status: 'todo',
      assignee: 'Dev',
      estimate: '4h',
    },
    {
      id: 2,
      title: 'Build Dropdown/Select component',
      description: 'Single and multi-select. Search/filter option. Keyboard navigation.',
      status: 'todo',
      assignee: 'Dev',
      estimate: '5h',
    },
    {
      id: 3,
      title: 'Build Table component',
      description: 'Sortable columns, row selection, pagination. Responsive with horizontal scroll.',
      status: 'todo',
      assignee: 'Dev',
      estimate: '6h',
    },
    {
      id: 4,
      title: 'Build Toast/Notification component',
      description: 'Success, error, warning, info variants. Auto-dismiss, action button.',
      status: 'todo',
      assignee: 'Dev',
      estimate: '3h',
    },
    {
      id: 5,
      title: 'Build Sidebar layout',
      description: 'Collapsible sidebar with navigation, nested items, active states.',
      status: 'todo',
      assignee: 'Dev',
      estimate: '4h',
    },
    {
      id: 6,
      title: 'Build Header layout',
      description: 'Top bar with user menu, notifications, search, breadcrumbs.',
      status: 'todo',
      assignee: 'Dev',
      estimate: '3h',
    },
    {
      id: 7,
      title: 'Conversations list page',
      description: 'Implement /conversations with list view, filters, search. Connect to mock API.',
      status: 'todo',
      assignee: 'Dev',
      estimate: '8h',
    },
    {
      id: 8,
      title: 'Set up React Query',
      description: 'Configure React Query for server state. Set up mock API handlers.',
      status: 'todo',
      assignee: 'Dev',
      estimate: '2h',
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
        <h1 className="text-display mb-4">Week 2 Tasks</h1>
        <p className="text-xl text-gray-600">
          Complex components and first screen implementation.
        </p>
      </div>

      {/* Progress */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Progress</h2>
        <div className="flex gap-6 mb-4">
          <div className="flex items-center gap-2">
            <CheckCircle size={18} className="text-emerald-500" />
            <span className="text-sm">0 Done</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={18} className="text-amber-500" />
            <span className="text-sm">0 In Progress</span>
          </div>
          <div className="flex items-center gap-2">
            <Circle size={18} className="text-gray-300" />
            <span className="text-sm">8 To Do</span>
          </div>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500" style={{ width: '0%' }} />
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
        <h2 className="text-2xl font-semibold mb-6">Week 2 Goals</h2>
        <div className="prose max-w-none">
          <ul>
            <li><strong>Complex components</strong> — Modal, Dropdown, Table, Toast built and tested</li>
            <li><strong>Layout system</strong> — Sidebar + Header ready for all pages</li>
            <li><strong>First screen</strong> — Conversations list functional with mock data</li>
            <li><strong>Data layer</strong> — React Query configured, patterns established</li>
          </ul>
        </div>
      </section>

      {/* Dependencies */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Dependencies</h2>
        <div className="p-6 bg-amber-50 border border-amber-200 rounded-xl">
          <h3 className="font-semibold text-amber-800 mb-2">Blocked by Week 1</h3>
          <ul className="text-sm text-amber-700 space-y-1">
            <li>• Week 1 core components must be complete</li>
            <li>• Design tokens must be finalized</li>
            <li>• Storybook should be running</li>
          </ul>
        </div>
      </section>

      {/* Preview */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Expected Outcome</h2>
        <div className="p-6 border rounded-xl">
          <p className="text-gray-600 mb-4">
            By the end of Week 2, we should have a working Conversations page that:
          </p>
          <ul className="text-sm text-gray-600 space-y-2">
            <li>✓ Shows list of conversations with avatars, previews, timestamps</li>
            <li>✓ Filters by status (All, Open, Pending, Resolved)</li>
            <li>✓ Searches by customer name or message content</li>
            <li>✓ Paginated with smooth loading states</li>
            <li>✓ Responsive on mobile (stacked layout)</li>
          </ul>
        </div>
      </section>
    </div>
  )
}
