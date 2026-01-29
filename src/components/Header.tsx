import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, ChevronDown, Settings, LogOut } from 'lucide-react'

interface HeaderProps {
  userRole: 'admin' | 'employee'
  onRoleChange?: (role: 'admin' | 'employee') => void
}

export default function Header({ userRole, onRoleChange }: HeaderProps) {
  const navigate = useNavigate()
  const [showRoleDropdown, setShowRoleDropdown] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const userName = localStorage.getItem('userName') || 'Demo User'
  const companyName = localStorage.getItem('companyName') || 'DEMO_VERSION_INDIA_PVT_LTD'
  const currentRole = localStorage.getItem('userRole') || 'employee'

  const handleRoleSwitch = (newRole: 'admin' | 'employee') => {
    localStorage.setItem('userRole', newRole)
    setShowRoleDropdown(false)
    if (onRoleChange) {
      onRoleChange(newRole)
    }
    // Navigate to the appropriate dashboard
    if (newRole === 'admin') {
      navigate('/admin')
    } else {
      navigate('/employee')
    }
    // Force a page reload to update all components
    window.location.reload()
  }

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Role Switcher */}
        <div className="relative">
          <button
            onClick={() => setShowRoleDropdown(!showRoleDropdown)}
            className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            <span>{currentRole === 'admin' ? 'ADMIN' : 'EMPLOYEE'}</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          
          {showRoleDropdown && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowRoleDropdown(false)}
              />
              <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 z-20">
                <div className="p-2">
                  <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Switch Role
                  </div>
                  <button
                    onClick={() => handleRoleSwitch('admin')}
                    className={`w-full text-left px-4 py-3 rounded-md hover:bg-gray-50 transition-colors ${
                      currentRole === 'admin' ? 'bg-purple-50 text-purple-600 font-medium' : 'text-gray-700'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Settings className="w-5 h-5" />
                      <div>
                        <div className="font-medium">Admin</div>
                        <div className="text-xs text-gray-500">Setup & Configuration</div>
                      </div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleRoleSwitch('employee')}
                    className={`w-full text-left px-4 py-3 rounded-md hover:bg-gray-50 transition-colors ${
                      currentRole === 'employee' ? 'bg-purple-50 text-purple-600 font-medium' : 'text-gray-700'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <User className="w-5 h-5" />
                      <div>
                        <div className="font-medium">Employee</div>
                        <div className="text-xs text-gray-500">Submit Claims</div>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* User Info */}
        <div className="flex items-center space-x-3">
          <div
            className="relative"
            onMouseEnter={() => setShowUserMenu(true)}
            onMouseLeave={() => setShowUserMenu(false)}
          >
            <button className="flex items-center space-x-2 bg-gray-50 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
              <User className="w-5 h-5 text-gray-600" />
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900">{userName}</div>
                <div className="text-xs text-gray-500">{companyName}</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
