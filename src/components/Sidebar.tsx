'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Home, 
  Palette, 
  Monitor, 
  Beaker, 
  Code, 
  FolderOpen,
  ChevronDown,
  ChevronRight
} from 'lucide-react'

interface NavItem {
  title: string
  href?: string
  icon?: React.ReactNode
  items?: { title: string; href: string }[]
}

const navigation: NavItem[] = [
  {
    title: 'Home',
    href: '/',
    icon: <Home size={20} />
  },
  {
    title: 'Design System',
    icon: <Palette size={20} />,
    items: [
      { title: 'Overview', href: '/design-system' },
      { title: 'Colors', href: '/design-system/colors' },
      { title: 'Typography', href: '/design-system/typography' },
      { title: 'Spacing', href: '/design-system/spacing' },
      { title: 'Components', href: '/design-system/components' },
      { title: 'Animations', href: '/design-system/animations' },
    ]
  },
  {
    title: 'Screens',
    icon: <Monitor size={20} />,
    items: [
      { title: 'Dashboard', href: '/screens/dashboard' },
      { title: 'Conversations', href: '/screens/conversations' },
      { title: 'Chat View', href: '/screens/chat-view' },
      { title: 'CRM Table', href: '/screens/crm-table' },
      { title: 'Campaigns', href: '/screens/campaigns' },
      { title: 'AI Agents', href: '/screens/ai-agents' },
    ]
  },
  {
    title: 'Research',
    icon: <Beaker size={20} />,
    items: [
      { title: 'Market Analysis', href: '/research/market-analysis' },
      { title: 'Competitive Landscape', href: '/research/competitive-landscape' },
      { title: 'Product Vision', href: '/research/product-vision' },
    ]
  },
  {
    title: 'Implementation',
    icon: <Code size={20} />,
    items: [
      { title: 'Getting Started', href: '/implementation/getting-started' },
      { title: 'Developer Handoff', href: '/implementation/developer-handoff' },
      { title: 'Week 1 Tasks', href: '/implementation/week-1' },
      { title: 'Week 2 Tasks', href: '/implementation/week-2' },
    ]
  },
  {
    title: 'Resources',
    href: '/resources',
    icon: <FolderOpen size={20} />
  },
]

function NavSection({ item, pathname }: { item: NavItem; pathname: string }) {
  const [isExpanded, setIsExpanded] = useState(
    item.items?.some(subItem => pathname.startsWith(subItem.href)) ?? false
  )

  const isActive = item.items?.some(subItem => pathname === subItem.href)

  return (
    <div>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`w-full sidebar-link ${isActive ? 'text-primary font-medium' : ''}`}
      >
        {item.icon}
        <span className="flex-1 text-left">{item.title}</span>
        {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
      </button>
      
      {isExpanded && item.items && (
        <div className="ml-6 mt-1 space-y-1">
          {item.items.map((subItem) => (
            <Link
              key={subItem.href}
              href={subItem.href}
              className={`block px-3 py-1.5 text-sm rounded-md transition-colors
                ${pathname === subItem.href 
                  ? 'bg-primary-light text-primary font-medium' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
            >
              {subItem.title}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 border-r border-gray-200 h-screen sticky top-0 overflow-y-auto bg-white">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">C</span>
          </div>
          <div>
            <h1 className="font-semibold text-gray-900">Chatverce</h1>
            <p className="text-xs text-gray-500">Design System</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-1">
        {navigation.map((item) => (
          item.items ? (
            <NavSection key={item.title} item={item} pathname={pathname} />
          ) : (
            <Link
              key={item.title}
              href={item.href!}
              className={`sidebar-link ${
                pathname === item.href ? 'sidebar-link-active' : ''
              }`}
            >
              {item.icon}
              <span>{item.title}</span>
            </Link>
          )
        ))}
      </nav>
    </aside>
  )
}
