import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Home,
  Wallet,
  TrendingUp,
  Plane,
  Globe,
  ChevronRight,
  ChevronDown
} from 'lucide-react'

interface SidebarProps {
  userRole: 'admin' | 'employee'
}

interface SubMenuItem {
  label: string
  path: string
}

interface NestedSubmenu {
  label: string
  menuKey: string
  items: SubMenuItem[]
}

interface MenuItem {
  icon: React.ComponentType<{ className?: string }>
  label: string
  path?: string
  hasSubmenu: boolean
  menuKey?: string
  submenu?: SubMenuItem[]
  nestedSubmenu?: NestedSubmenu[]
}

export default function Sidebar({ userRole }: SidebarProps) {
  const location = useLocation()
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['expense-management'])

  const toggleMenu = (menu: string) => {
    setExpandedMenus(prev =>
      prev.includes(menu)
        ? prev.filter(m => m !== menu)
        : [...prev, menu]
    )
  }

  const isActive = (path: string) => location.pathname === path
  const isExpanded = (menu: string) => expandedMenus.includes(menu)

  const adminMenuItems: MenuItem[] = [
    { icon: Home, label: 'My Workspace', path: '/admin', hasSubmenu: false },
    {
      icon: Wallet,
      label: 'Expense Management',
      hasSubmenu: true,
      menuKey: 'expense-management',
      submenu: [
        { label: 'Set up', path: '/admin/setup' },
        { label: 'Local Conveyance', path: '/admin/local-conveyance' },
        { label: 'Communication Conveyance', path: '/admin/communication-conveyance' },
        { label: 'Budget & Advances', path: '/admin/budget' },
        { label: 'Corporate Cards', path: '/admin/corporate-cards' },
      ],
    },
    {
      icon: TrendingUp,
      label: 'Travel',
      hasSubmenu: true,
      menuKey: 'travel',
      nestedSubmenu: [
        {
          label: 'Domestic',
          menuKey: 'travel-domestic',
          items: [
            { label: 'DTR Request', path: '/admin/travel/domestic/request' },
            { label: 'DTR Approval', path: '/admin/travel/domestic/approval' },
            { label: 'DTR Settlement', path: '/admin/travel/domestic/settlement' },
          ],
        },
        {
          label: 'International',
          menuKey: 'travel-international',
          items: [
            { label: 'ITR Request', path: '/admin/travel/international/request' },
            { label: 'ITR Approval', path: '/admin/travel/international/approval' },
            { label: 'ITR Settlement', path: '/admin/travel/international/settlement' },
          ],
        },
      ],
    },
  ]

  const employeeMenuItems: MenuItem[] = [
    { icon: Home, label: 'My Workspace', path: '/employee', hasSubmenu: false },
    {
      icon: Wallet,
      label: 'Expense Management',
      hasSubmenu: true,
      menuKey: 'expense-management',
      submenu: [
        { label: 'My Claims', path: '/employee/claims' },
        { label: 'Create Expense', path: '/employee/create-expense' },
        { label: 'Local Conveyance', path: '/employee/conveyance' },
        { label: 'Communication Claims', path: '/employee/communication-claims' },
        { label: 'Budget & Advances', path: '/employee/budget-advances' },
        { label: 'Corporate Card', path: '/employee/corporate-card' },
      ],
    },
    {
      icon: TrendingUp,
      label: 'Travel',
      hasSubmenu: true,
      menuKey: 'travel',
      nestedSubmenu: [
        {
          label: 'Domestic',
          menuKey: 'travel-domestic',
          items: [
            { label: 'DTR Request', path: '/employee/travel/domestic/request' },
            { label: 'DTR Approval', path: '/employee/travel/domestic/approval' },
            { label: 'DTR Settlement', path: '/employee/travel/domestic/settlement' },
          ],
        },
        {
          label: 'International',
          menuKey: 'travel-international',
          items: [
            { label: 'ITR Request', path: '/employee/travel/international/request' },
            { label: 'ITR Approval', path: '/employee/travel/international/approval' },
            { label: 'ITR Settlement', path: '/employee/travel/international/settlement' },
          ],
        },
      ],
    },
  ]

  const menuItems = userRole === 'admin' ? adminMenuItems : employeeMenuItems

  const renderNestedSubmenu = (nestedSubmenu: NestedSubmenu[]) => {
    return nestedSubmenu.map((nested) => {
      const nestedExpanded = isExpanded(nested.menuKey)
      const NestedIcon = nested.label === 'Domestic' ? Plane : Globe
      return (
        <div key={nested.menuKey}>
          <button
            onClick={() => toggleMenu(nested.menuKey)}
            className="w-full flex items-center justify-between px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors text-purple-200"
          >
            <div className="flex items-center space-x-3">
              <NestedIcon className="w-4 h-4" />
              <span>{nested.label}</span>
            </div>
            {nestedExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>
          {nestedExpanded && (
            <div className="ml-6 mt-1 space-y-1">
              {nested.items.map((item) => {
                const itemActive = isActive(item.path)
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`block px-4 py-2 rounded-lg transition-colors text-sm ${
                      itemActive
                        ? 'bg-purple-600 text-white'
                        : 'text-purple-200 hover:bg-purple-700 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      )
    })
  }

  return (
    <div className="w-64 bg-gradient-to-b from-purple-900 to-purple-800 text-white flex flex-col">
      <div className="p-6 flex items-center space-x-2">
        <Home className="w-6 h-6" />
        <span className="text-xl font-bold">Work Web</span>
      </div>

      <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon
          const hasSubmenu = item.hasSubmenu
          const menuKey = item.menuKey || ''
          const expanded = hasSubmenu && isExpanded(menuKey)
          const active = item.path ? isActive(item.path) : false

          if (hasSubmenu) {
            return (
              <div key={item.label}>
                <button
                  onClick={() => toggleMenu(menuKey)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-purple-700 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </div>
                  {expanded ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
                {expanded && (
                  <div className="ml-8 mt-1 space-y-1">
                    {item.submenu && item.submenu.map((subItem) => {
                      const subActive = isActive(subItem.path)
                      return (
                        <Link
                          key={subItem.path}
                          to={subItem.path}
                          className={`block px-4 py-2 rounded-lg transition-colors ${
                            subActive
                              ? 'bg-purple-600 text-white'
                              : 'text-purple-200 hover:bg-purple-700 hover:text-white'
                          }`}
                        >
                          {subItem.label}
                        </Link>
                      )
                    })}
                    {item.nestedSubmenu && renderNestedSubmenu(item.nestedSubmenu)}
                  </div>
                )}
              </div>
            )
          }

          return (
            <Link
              key={item.path}
              to={item.path || '#'}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                active
                  ? 'bg-purple-600 text-white'
                  : 'text-purple-100 hover:bg-purple-700'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
