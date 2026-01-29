import { Link } from 'react-router-dom'
import { Plus, FileText, Clock, CheckCircle, XCircle, TrendingUp } from 'lucide-react'

export default function EmployeeDashboard() {
  const stats = [
    { label: 'Pending Claims', value: '5', icon: Clock, color: 'text-yellow-600 bg-yellow-100' },
    { label: 'Approved', value: '12', icon: CheckCircle, color: 'text-green-600 bg-green-100' },
    { label: 'Rejected', value: '2', icon: XCircle, color: 'text-red-600 bg-red-100' },
    { label: 'Total This Month', value: '₹45,000', icon: TrendingUp, color: 'text-purple-600 bg-purple-100' },
  ]

  const recentClaims = [
    { id: '1', category: 'Travel', amount: '₹5,000', status: 'pending', date: '2024-01-15' },
    { id: '2', category: 'Food', amount: '₹1,200', status: 'approved', date: '2024-01-14' },
    { id: '3', category: 'Hotel', amount: '₹8,500', status: 'approved', date: '2024-01-13' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Employee Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your expense claims</p>
        </div>
        <Link
          to="/employee/create-expense"
          className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Create Expense</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Recent Claims</h2>
          <Link to="/employee/claims" className="text-purple-600 hover:text-purple-700 text-sm font-medium">
            View All →
          </Link>
        </div>
        <div className="space-y-3">
          {recentClaims.map((claim) => (
            <div key={claim.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
              <div>
                <p className="font-medium text-gray-900">{claim.category}</p>
                <p className="text-sm text-gray-600">{claim.date}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">{claim.amount}</p>
                <span className={`text-xs px-2 py-1 rounded ${
                  claim.status === 'approved' ? 'bg-green-100 text-green-800' :
                  claim.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {claim.status.charAt(0).toUpperCase() + claim.status.slice(1)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
