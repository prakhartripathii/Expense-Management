import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Home, 
  Wallet, 
  Settings, 
  Users, 
  Receipt, 
  Shield, 
  Workflow, 
  DollarSign, 
  CreditCard,
  Car,
  Phone,
  FileText,
  TrendingUp,
  ChevronRight,
  ChevronDown
} from 'lucide-react'

interface SidebarProps {
  userRole: 'admin' | 'employee'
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

  const adminMenuItems = [
    { icon: Home, label: 'My Workspace', path: '/admin', hasSubmenu: false },
    {
      icon: Wallet,
      label: 'Expense Management',
      hasSubmenu: true,
      submenu: [
        { label: 'Set up', path: '/admin/setup' },
        { label: 'Local Conveyance', path: '/admin/local-conveyance' },
        { label: 'Communication Conveyance', path: '/admin/communication-conveyance' },
        { label: 'Loans & Advances', path: '/admin/loans-advances' },
      ],
    },
    { icon: TrendingUp, label: 'Travel', path: '/admin/travel', hasSubmenu: false },
  ]

  const employeeMenuItems = [
    { icon: Home, label: 'My Workspace', path: '/employee', hasSubmenu: false },
    {
      icon: Wallet,
      label: 'Expense Management',
      hasSubmenu: true,
      submenu: [
        { label: 'My Claims', path: '/employee/claims' },
        { label: 'Create Expense', path: '/employee/create-expense' },
        { label: 'Local Conveyance', path: '/employee/conveyance' },
        { label: 'Communication Claims', path: '/employee/communication-claims' },
      ],
    },
    { icon: TrendingUp, label: 'Travel', path: '/employee/travel', hasSubmenu: false },
  ]

  const menuItems = userRole === 'admin' ? adminMenuItems : employeeMenuItems

  return (
    <div className="w-64 bg-gradient-to-b from-purple-900 to-purple-800 text-white flex flex-col">
      <div className="p-6 flex items-center space-x-2">
        <Home className="w-6 h-6" />
        <span className="text-xl font-bold">Work Web</span>
      </div>

      <nav className="flex-1 px-4 py-2 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon
          const hasSubmenu = item.hasSubmenu
          const expanded = hasSubmenu && isExpanded('expense-management')
          const active = item.path ? isActive(item.path) : false

          if (hasSubmenu && item.submenu) {
            return (
              <div key={item.label}>
                <button
                  onClick={() => toggleMenu('expense-management')}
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
                    {item.submenu.map((subItem) => {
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
