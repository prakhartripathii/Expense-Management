import { Link } from 'react-router-dom'
import { Settings, Users, Receipt, Shield, Workflow, DollarSign, CreditCard, Car, Phone, Cog } from 'lucide-react'

export default function AdminDashboard() {
  const setupSteps = [
    {
      title: 'Organization & Master Data',
      description: 'Set up company details, departments, cost centers, locations, and employee bands',
      icon: Settings,
      path: '/admin/organization',
      color: 'bg-blue-500',
    },
    {
      title: 'Expense Categories',
      description: 'Define expense heads, sub-categories, receipt rules, and tax applicability',
      icon: Receipt,
      path: '/admin/expense-categories',
      color: 'bg-green-500',
    },
    {
      title: 'Policy & Compliance',
      description: 'Configure amount limits, category caps, per-diem rules, and duplicate detection',
      icon: Shield,
      path: '/admin/policy',
      color: 'bg-yellow-500',
    },
    {
      title: 'Approval Workflow',
      description: 'Build multi-level approvals, role-based routing, and escalation rules',
      icon: Workflow,
      path: '/admin/approval-workflow',
      color: 'bg-purple-500',
    },
    {
      title: 'Budget & Advance',
      description: 'Set department budgets, advance eligibility, and settlement timelines',
      icon: DollarSign,
      path: '/admin/budget',
      color: 'bg-indigo-500',
    },
    {
      title: 'Corporate Cards',
      description: 'Assign cards to employees, set limits, and configure allowed categories',
      icon: CreditCard,
      path: '/admin/corporate-cards',
      color: 'bg-pink-500',
    },
  ]

  const quickAccess = [
    {
      title: 'General Setup',
      description: 'Configure employee department, approval levels, and payment settings',
      icon: Cog,
      path: '/admin/setup',
      color: 'bg-purple-600',
    },
    {
      title: 'Local Conveyance',
      description: 'Set up local conveyance modes, rates, and bands',
      icon: Car,
      path: '/admin/local-conveyance',
      color: 'bg-orange-500',
    },
    {
      title: 'Communication Conveyance',
      description: 'Configure communication expense settings and payment types',
      icon: Phone,
      path: '/admin/communication-conveyance',
      color: 'bg-teal-500',
    },
  ]

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Configure your expense management system</p>
      </div>

      {/* Quick Access Section */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Setup & Configuration</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {quickAccess.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.path}
                to={item.path}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all border-2 border-transparent hover:border-purple-300"
              >
                <div className={`${item.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Full Setup Steps */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Complete System Setup</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {setupSteps.map((step) => {
            const Icon = step.icon
            return (
              <Link
                key={step.path}
                to={step.path}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className={`${step.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
