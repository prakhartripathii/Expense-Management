import { useState } from 'react'
import { Plus, Eye, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react'

interface Budget {
  id: string
  type: 'department' | 'project'
  name: string
  allocated: number
  spent: number
  period: 'monthly' | 'quarterly' | 'yearly'
}

interface Advance {
  id: string
  amount: number
  purpose: string
  requestDate: string
  status: 'pending' | 'approved' | 'rejected' | 'settled'
  settlementDue?: string
  approvedAmount?: number
}

export default function EmployeeBudgetAdvances() {
  const [budgets] = useState<Budget[]>([
    { id: '1', type: 'department', name: 'IT Department', allocated: 500000, spent: 125000, period: 'monthly' },
    { id: '2', type: 'project', name: 'Project Alpha', allocated: 1000000, spent: 450000, period: 'quarterly' },
  ])

  const [advances, setAdvances] = useState<Advance[]>([
    {
      id: '1',
      amount: 25000,
      purpose: 'Client Meeting Travel',
      requestDate: '2024-01-15',
      status: 'approved',
      settlementDue: '2024-02-15',
      approvedAmount: 25000
    },
    {
      id: '2',
      amount: 15000,
      purpose: 'Conference Attendance',
      requestDate: '2024-01-20',
      status: 'pending'
    },
  ])

  const [showRequestForm, setShowRequestForm] = useState(false)
  const [newAdvance, setNewAdvance] = useState({
    amount: '',
    purpose: '',
  })

  const handleRequestAdvance = () => {
    if (!newAdvance.amount || !newAdvance.purpose) return

    const advance: Advance = {
      id: Date.now().toString(),
      amount: parseFloat(newAdvance.amount),
      purpose: newAdvance.purpose,
      requestDate: new Date().toISOString().split('T')[0],
      status: 'pending',
    }

    setAdvances([advance, ...advances])
    setNewAdvance({ amount: '', purpose: '' })
    setShowRequestForm(false)
    alert('Advance request submitted successfully!')
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-600" />
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-600" />
      case 'settled':
        return <CheckCircle className="w-5 h-5 text-blue-600" />
      default:
        return <AlertCircle className="w-5 h-5 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800'
      case 'rejected':
        return 'bg-red-100 text-red-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'settled':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getBudgetUtilization = (spent: number, allocated: number) => {
    const percentage = (spent / allocated) * 100
    if (percentage >= 90) return 'bg-red-500'
    if (percentage >= 70) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Budget & Advances</h1>
        <p className="text-gray-600">View your allocated budgets and manage advance requests</p>
      </div>

      {/* Budget Overview */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">My Budgets</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {budgets.map((budget) => {
            const utilization = (budget.spent / budget.allocated) * 100
            const remaining = budget.allocated - budget.spent
            return (
              <div key={budget.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900 capitalize">{budget.name}</h3>
                    <p className="text-sm text-gray-500">{budget.type} • {budget.period}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    utilization >= 90 ? 'bg-red-100 text-red-800' :
                    utilization >= 70 ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {utilization.toFixed(0)}% Used
                  </span>
                </div>
                <div className="mb-2">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Spent: ₹{budget.spent.toLocaleString()}</span>
                    <span className="text-gray-600">Allocated: ₹{budget.allocated.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${getBudgetUtilization(budget.spent, budget.allocated)}`}
                      style={{ width: `${Math.min(utilization, 100)}%` }}
                    />
                  </div>
                </div>
                <p className="text-sm font-medium text-gray-700">
                  Remaining: ₹{remaining.toLocaleString()}
                </p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Advance Requests */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Advance Requests</h2>
          <button
            onClick={() => setShowRequestForm(!showRequestForm)}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Request Advance</span>
          </button>
        </div>

        {showRequestForm && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">New Advance Request</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Amount (₹) *
                </label>
                <input
                  type="number"
                  value={newAdvance.amount}
                  onChange={(e) => setNewAdvance(prev => ({ ...prev, amount: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="25000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Purpose *
                </label>
                <input
                  type="text"
                  value={newAdvance.purpose}
                  onChange={(e) => setNewAdvance(prev => ({ ...prev, purpose: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Client Meeting Travel"
                />
              </div>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleRequestAdvance}
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg"
              >
                Submit Request
              </button>
              <button
                onClick={() => setShowRequestForm(false)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Request Date</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Purpose</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Amount</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Status</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Settlement Due</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {advances.map((advance) => (
                <tr key={advance.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-900">{advance.requestDate}</td>
                  <td className="py-3 px-4 text-sm text-gray-900">{advance.purpose}</td>
                  <td className="py-3 px-4 text-sm text-gray-900">₹{advance.amount.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(advance.status)}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(advance.status)}`}>
                        {advance.status}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {advance.settlementDue || '-'}
                  </td>
                  <td className="py-3 px-4">
                    <button className="text-purple-600 hover:text-purple-800">
                      <Eye className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Policy Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-semibold text-blue-900 mb-2">Advance Policy</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Maximum advance amount: ₹50,000</li>
          <li>• Settlement timeline: 30 days from approval</li>
          <li>• Unsettled advances may block new expense claims</li>
        </ul>
      </div>
    </div>
  )
}
