import { ReactNode, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'

interface LayoutProps {
  children: ReactNode
  userRole: 'admin' | 'employee'
}

export default function Layout({ children, userRole: initialRole }: LayoutProps) {
  const [userRole, setUserRole] = useState<'admin' | 'employee'>(initialRole)
  const navigate = useNavigate()

  useEffect(() => {
    const storedRole = localStorage.getItem('userRole') as 'admin' | 'employee' | null
    if (storedRole) {
      setUserRole(storedRole)
    }
  }, [])

  const handleRoleChange = (newRole: 'admin' | 'employee') => {
    setUserRole(newRole)
    localStorage.setItem('userRole', newRole)
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar userRole={userRole} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header userRole={userRole} onRoleChange={handleRoleChange} />
        <main className="flex-1 overflow-y-auto bg-gray-100 p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
