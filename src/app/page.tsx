import Link from 'next/link'
import { Palette, Monitor, Beaker, Code, ArrowRight } from 'lucide-react'

const quickLinks = [
  {
    href: '/design-system',
    icon: <Palette size={24} />,
    title: 'Design System',
    description: 'Colors, typography, spacing, and component guidelines',
  },
  {
    href: '/screens',
    icon: <Monitor size={24} />,
    title: 'Screens',
    description: 'Detailed specifications for every screen in Chatverce',
  },
  {
    href: '/research',
    icon: <Beaker size={24} />,
    title: 'Research',
    description: 'Market analysis, competitive landscape, and product vision',
  },
  {
    href: '/implementation',
    icon: <Code size={24} />,
    title: 'Implementation',
    description: 'Developer handoff, task breakdown, and getting started guides',
  },
]

export default function HomePage() {
  return (
    <div className="py-8">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-display text-gray-950 mb-6">
          Chatverce Design System
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Complete design specifications, components, and implementation guides 
          for building the next generation of Chatverce.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/design-system" className="btn-primary flex items-center gap-2">
            Explore Design System <ArrowRight size={18} />
          </Link>
          <Link href="/implementation/getting-started" className="btn-secondary">
            Developer Guide
          </Link>
        </div>
      </div>

      {/* Quick Links Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {quickLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="group p-6 bg-white border border-gray-200 rounded-xl hover:border-primary 
                       hover:shadow-lg transition-all duration-200"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary-light rounded-lg text-primary group-hover:bg-primary 
                              group-hover:text-white transition-colors">
                {link.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-primary">
                  {link.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {link.description}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 p-6 bg-gray-50 rounded-xl">
        <div className="text-center">
          <div className="text-3xl font-bold text-primary">19</div>
          <div className="text-sm text-gray-600">Documentation Pages</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-primary">7</div>
          <div className="text-sm text-gray-600">Screen Specifications</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-primary">50+</div>
          <div className="text-sm text-gray-600">UI Components</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-primary">3</div>
          <div className="text-sm text-gray-600">Week Implementation</div>
        </div>
      </div>

      {/* Footer note */}
      <div className="mt-12 text-center text-sm text-gray-500">
        <p>Designed by Jony Ive • Built by Woz • Sihari Labs © 2026</p>
      </div>
    </div>
  )
}
