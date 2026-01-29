import { useState } from 'react'
import { Plus, Save } from 'lucide-react'

interface CommunicationClaim {
  id: string
  mode: string
  paymentType: string
  date: string
  amount: string
  status: string
}

export default function EmployeeCommunicationClaims() {
  const [claims, setClaims] = useState<CommunicationClaim[]>([
    { id: '1', mode: 'Mobile', paymentType: 'Reimbursement', date: '2024-01-15', amount: '₹800', status: 'pending' },
  ])

  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    mode: '',
    paymentType: '',
    date: new Date().toISOString().split('T')[0],
    amount: '',
    invoiceRequired: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newClaim: CommunicationClaim = {
      id: Date.now().toString(),
      mode: formData.mode,
      paymentType: formData.paymentType,
      date: formData.date,
      amount: formData.amount ? `₹${formData.amount}` : '0',
      status: 'pending',
    }
    setClaims([...claims, newClaim])
    setShowForm(false)
    setFormData({
      mode: '',
      paymentType: '',
      date: new Date().toISOString().split('T')[0],
      amount: '',
      invoiceRequired: false,
    })
    alert('Communication claim submitted successfully!')
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Communication Claims</h1>
            <p className="text-gray-600">Submit and track your communication expense claims</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>New Claim</span>
          </button>
        </div>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">New Communication Claim</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mode *
                </label>
                <select
                  value={formData.mode}
                  onChange={(e) => setFormData(prev => ({ ...prev, mode: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Mode</option>
                  <option value="Mobile">Mobile</option>
                  <option value="Internet">Internet</option>
                  <option value="Landline">Landline</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Payment Type *
                </label>
                <select
                  value={formData.paymentType}
                  onChange={(e) => setFormData(prev => ({ ...prev, paymentType: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Payment Type</option>
                  <option value="Reimbursement">Reimbursement</option>
                  <option value="Corporate">Corporate</option>
                  <option value="Prepaid">Prepaid</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date *
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Amount (₹) *
                </label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Enter amount"
                  required
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.invoiceRequired}
                  onChange={(e) => setFormData(prev => ({ ...prev, invoiceRequired: e.target.checked }))}
                  className="mr-2 w-4 h-4 text-purple-600"
                />
                <span className="text-sm text-gray-700">Invoice Required</span>
              </label>
            </div>

            <div className="flex space-x-4 pt-4">
              <button
                type="submit"
                className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
              >
                <Save className="w-5 h-5" />
                <span>Submit Claim</span>
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium px-6 py-3 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">My Communication Claims</h2>
        <div className="space-y-3">
          {claims.map((claim) => (
            <div key={claim.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">{claim.mode} - {claim.paymentType}</p>
                <p className="text-sm text-gray-600">{claim.date}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">{claim.amount}</p>
                <span className="text-xs px-2 py-1 rounded bg-yellow-100 text-yellow-800">
                  {claim.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
