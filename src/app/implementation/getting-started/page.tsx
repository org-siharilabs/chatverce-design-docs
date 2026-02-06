import { Terminal, FolderOpen, Palette, Rocket } from 'lucide-react'

export default function GettingStartedPage() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Getting Started</h1>
        <p className="text-xl text-gray-600">
          Everything you need to start implementing the Chatverce redesign.
        </p>
      </div>

      {/* Prerequisites */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Prerequisites</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">Required</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Node.js 18+ (LTS recommended)</li>
              <li>• pnpm or npm package manager</li>
              <li>• Git for version control</li>
              <li>• VS Code with recommended extensions</li>
            </ul>
          </div>
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">Recommended</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• ESLint + Prettier configured</li>
              <li>• Tailwind CSS IntelliSense</li>
              <li>• React Developer Tools</li>
              <li>• Figma access for design specs</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Quick Start</h2>
        <div className="bg-gray-900 rounded-xl p-6 text-gray-100 font-mono text-sm">
          <div className="flex items-center gap-2 mb-4 text-gray-400">
            <Terminal size={16} />
            <span>Terminal</span>
          </div>
          <pre className="overflow-x-auto">
{`# Clone the repository
git clone https://github.com/sihari-labs/chatverce-frontend.git
cd chatverce-frontend

# Install dependencies
pnpm install

# Set up environment
cp .env.example .env.local
# Edit .env.local with your API keys

# Start development server
pnpm dev

# Open http://localhost:3000`}
          </pre>
        </div>
      </section>

      {/* Project Structure */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Project Structure</h2>
        <div className="bg-gray-50 rounded-xl p-6 font-mono text-sm">
          <div className="flex items-center gap-2 mb-4 text-gray-600">
            <FolderOpen size={16} />
            <span className="font-sans">chatverce-frontend/</span>
          </div>
          <pre className="text-gray-700">
{`├── src/
│   ├── app/                 # Next.js App Router pages
│   ├── components/          # Reusable UI components
│   │   ├── ui/              # Primitives (Button, Input, etc.)
│   │   ├── layout/          # Layout components
│   │   └── features/        # Feature-specific components
│   ├── lib/                 # Utilities, hooks, helpers
│   ├── store/               # Redux store + slices
│   ├── types/               # TypeScript types
│   └── styles/              # Global styles, Tailwind config
├── public/                  # Static assets
├── tests/                   # Test files
└── package.json`}
          </pre>
        </div>
      </section>

      {/* Key Technologies */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Tech Stack</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-1">Next.js 15</h3>
            <p className="text-sm text-gray-500">App Router, Server Components</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-1">React 19</h3>
            <p className="text-sm text-gray-500">Latest features, concurrent mode</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-1">TypeScript 5</h3>
            <p className="text-sm text-gray-500">Strict mode enabled</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-1">Tailwind CSS 4</h3>
            <p className="text-sm text-gray-500">Utility-first styling</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-1">Redux Toolkit</h3>
            <p className="text-sm text-gray-500">State management</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-1">Lucide Icons</h3>
            <p className="text-sm text-gray-500">Icon library</p>
          </div>
        </div>
      </section>

      {/* Design Tokens */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Using Design Tokens</h2>
        <div className="flex items-start gap-4 p-6 bg-primary-light rounded-xl">
          <Palette className="text-primary shrink-0" size={24} />
          <div>
            <p className="font-medium mb-2">All design tokens are in tailwind.config.js</p>
            <p className="text-sm text-gray-600">
              Colors, spacing, typography, shadows — use the predefined classes. 
              Avoid arbitrary values. Check the <a href="/design-system" className="text-primary underline">Design System</a> section for all available tokens.
            </p>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Next Steps</h2>
        <div className="flex items-start gap-4 p-6 border border-primary rounded-xl">
          <Rocket className="text-primary shrink-0" size={24} />
          <div>
            <p className="font-medium mb-2">Ready to build?</p>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Read the <a href="/design-system" className="text-primary underline">Design System</a> docs</li>
              <li>2. Check <a href="/implementation/developer-handoff" className="text-primary underline">Developer Handoff</a> for specs</li>
              <li>3. Pick up tasks from <a href="/implementation/week-1" className="text-primary underline">Week 1</a></li>
              <li>4. Ask in #chatverce-dev on Slack if stuck</li>
            </ol>
          </div>
        </div>
      </section>
    </div>
  )
}
