import { FileText, Figma, Github, BookOpen, MessageSquare, Video } from 'lucide-react'

export default function ResourcesPage() {
  const resources = [
    {
      icon: <Figma size={24} />,
      title: 'Figma Design Files',
      description: 'Complete design system, component library, and screen mockups',
      href: '#',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      icon: <Github size={24} />,
      title: 'GitHub Repository',
      description: 'Frontend codebase, issues, and pull requests',
      href: '#',
      color: 'bg-gray-100 text-gray-800',
    },
    {
      icon: <BookOpen size={24} />,
      title: 'API Documentation',
      description: 'REST API endpoints, authentication, webhooks',
      href: '#',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: <Video size={24} />,
      title: 'Loom Walkthroughs',
      description: 'Video explanations of key features and flows',
      href: '#',
      color: 'bg-red-100 text-red-600',
    },
    {
      icon: <MessageSquare size={24} />,
      title: 'Slack Channel',
      description: '#chatverce-dev for questions and discussions',
      href: '#',
      color: 'bg-emerald-100 text-emerald-600',
    },
    {
      icon: <FileText size={24} />,
      title: 'PRD Document',
      description: 'Product requirements and feature specifications',
      href: '#',
      color: 'bg-amber-100 text-amber-600',
    },
  ]

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Resources</h1>
        <p className="text-xl text-gray-600">
          All the links and assets you need to work on Chatverce.
        </p>
      </div>

      {/* Resource Grid */}
      <section>
        <div className="grid grid-cols-2 gap-6">
          {resources.map((resource) => (
            <a 
              key={resource.title}
              href={resource.href}
              className="p-6 border rounded-xl hover:border-primary hover:shadow-lg transition-all group"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${resource.color}`}>
                {resource.icon}
              </div>
              <h3 className="font-semibold text-lg mb-1 group-hover:text-primary">
                {resource.title}
              </h3>
              <p className="text-sm text-gray-600">{resource.description}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Brand Assets */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Brand Assets</h2>
        <div className="grid grid-cols-4 gap-4">
          <div className="p-4 border rounded-lg text-center">
            <div className="w-16 h-16 bg-primary rounded-xl mx-auto mb-3 flex items-center justify-center">
              <span className="text-white text-2xl font-bold">C</span>
            </div>
            <p className="text-sm font-medium">Logo Mark</p>
            <p className="text-xs text-gray-500">PNG, SVG</p>
          </div>
          <div className="p-4 border rounded-lg text-center">
            <div className="w-32 h-16 bg-gray-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
              <span className="text-xl font-bold">Chatverce</span>
            </div>
            <p className="text-sm font-medium">Wordmark</p>
            <p className="text-xs text-gray-500">PNG, SVG</p>
          </div>
          <div className="p-4 border rounded-lg text-center">
            <div className="w-16 h-16 bg-white border-2 border-primary rounded-xl mx-auto mb-3 flex items-center justify-center">
              <span className="text-primary text-2xl font-bold">C</span>
            </div>
            <p className="text-sm font-medium">Logo (Light BG)</p>
            <p className="text-xs text-gray-500">PNG, SVG</p>
          </div>
          <div className="p-4 border rounded-lg text-center">
            <div className="w-16 h-16 bg-gray-900 rounded-xl mx-auto mb-3 flex items-center justify-center">
              <span className="text-white text-2xl font-bold">C</span>
            </div>
            <p className="text-sm font-medium">Logo (Dark BG)</p>
            <p className="text-xs text-gray-500">PNG, SVG</p>
          </div>
        </div>
      </section>

      {/* Useful Links */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Useful Links</h2>
        <div className="prose max-w-none">
          <ul>
            <li><a href="https://nextjs.org/docs" className="text-primary">Next.js Documentation</a></li>
            <li><a href="https://tailwindcss.com/docs" className="text-primary">Tailwind CSS Documentation</a></li>
            <li><a href="https://lucide.dev/icons" className="text-primary">Lucide Icons</a></li>
            <li><a href="https://tanstack.com/query" className="text-primary">TanStack Query (React Query)</a></li>
            <li><a href="https://redux-toolkit.js.org/" className="text-primary">Redux Toolkit</a></li>
            <li><a href="https://storybook.js.org/" className="text-primary">Storybook</a></li>
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Need Help?</h2>
        <div className="p-6 bg-primary-light rounded-xl">
          <p className="text-gray-700 mb-4">
            Stuck on something? Here&apos;s how to get help:
          </p>
          <ul className="text-sm text-gray-600 space-y-2">
            <li>• <strong>Technical questions:</strong> Post in #chatverce-dev on Slack</li>
            <li>• <strong>Design clarifications:</strong> Comment in Figma or ask Jony</li>
            <li>• <strong>Product questions:</strong> Ask in #chatverce-product</li>
            <li>• <strong>Urgent issues:</strong> DM Woz or Sandeep</li>
          </ul>
        </div>
      </section>
    </div>
  )
}
