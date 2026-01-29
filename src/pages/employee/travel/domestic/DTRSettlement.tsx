import { useState } from 'react'
import { Upload, Save, Eye, CheckCircle, Clock, AlertCircle } from 'lucide-react'

interface TravelSettlement {
  id: string
  requestId: string
  travelDate: string
  route: string
  purpose: string
  estimatedCost: number
  actualCost: number
  status: 'pending' | 'submitted' | 'approved' | 'rejected'
  receiptsUploaded: boolean
}

interface Expense {
  id: string
  category: string
  description: string
  amount: number
  receiptFile?: string
}

export default function DTRSettlement() {
  const [settlements, setSettlements] = useState<TravelSettlement[]>([
    {
      id: '1',
      requestId: 'DTR-001',
      travelDate: '2024-01-15',
      route: 'Mumbai → Delhi',
      purpose: 'Client Meeting',
      estimatedCost: 25000,
      actualCost: 24500,
      status: 'approved',
      receiptsUploaded: true
    },
    {
      id: '2',
      requestId: 'DTR-002',
      travelDate: '2024-01-20',
      route: 'Mumbai → Pune',
      purpose: 'Team Workshop',
      estimatedCost: 5000,
      actualCost: 0,
      status: 'pending',
      receiptsUploaded: false
    },
  ])

  const [selectedSettlement, setSelectedSettlement] = useState<TravelSettlement | null>(null)
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [newExpense, setNewExpense] = useState<Omit<Expense, 'id'>>({
    category: 'travel',
    description: '',
    amount: 0,
  })

  const categories = [
    'Travel (Flight/Train)',
    'Local Conveyance',
    'Accommodation',
    'Food & Meals',
    'Miscellaneous'
  ]

  const handleAddExpense = () => {
    if (!newExpense.description || !newExpense.amount) return

    const expense: Expense = {
      ...newExpense,
      id: Date.now().toString(),
    }

    setExpenses([...expenses, expense])
    setNewExpense({ category: 'travel', description: '', amount: 0 })
  }

  const handleSubmitSettlement = () => {
    if (!selectedSettlement) return
    if (expenses.length === 0) {
      alert('Please add at least one expense')
      return
    }

    const totalActual = expenses.reduce((sum, e) => sum + e.amount, 0)

    setSettlements(settlements.map(s =>
      s.id === selectedSettlement.id
        ? { ...s, status: 'submitted' as const, actualCost: totalActual, receiptsUploaded: true }
        : s
    ))

    setSelectedSettlement(null)
    setExpenses([])
    alert('Settlement submitted successfully!')
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800'
      case 'rejected': return 'bg-red-100 text-red-800'
      case 'submitted': return 'bg-blue-100 text-blue-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'submitted': return <Clock className="w-5 h-5 text-blue-600" />
      case 'pending': return <AlertCircle className="w-5 h-5 text-yellow-600" />
      default: return null
    }
  }

  const pendingSettlements = settlements.filter(s => s.status === 'pending')

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">DTR Settlement</h1>
        <p className="text-gray-600">Submit expense settlements for completed domestic travel</p>
      </div>

      {pendingSettlements.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-yellow-900">Pending Settlements</h3>
            <p className="text-sm text-yellow-800">
              You have {pendingSettlements.length} travel(s) awaiting settlement submission.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Settlements List */}
        <div className="lg:col-span-1 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">My Settlements</h2>
          <div className="space-y-3">
            {settlements.map((settlement) => (
              <div
                key={settlement.id}
                className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                  selectedSettlement?.id === settlement.id
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 hover:border-purple-300'
                }`}
                onClick={() => {
                  setSelectedSettlement(settlement)
                  setExpenses([])
                }}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">{settlement.requestId}</h3>
                    <p className="text-sm text-gray-500">{settlement.travelDate}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(settlement.status)}`}>
                    {settlement.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{settlement.route}</p>
                <p className="text-sm text-gray-900 font-medium mt-1">
                  Est: ₹{settlement.estimatedCost.toLocaleString()}
                  {settlement.actualCost > 0 && (
                    <span className="text-green-600"> • Actual: ₹{settlement.actualCost.toLocaleString()}</span>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Settlement Form */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
          {selectedSettlement ? (
            <>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Settlement Details</h2>
                  <p className="text-gray-600">{selectedSettlement.requestId} - {selectedSettlement.route}</p>
                </div>
                {getStatusIcon(selectedSettlement.status)}
              </div>

              {selectedSettlement.status === 'pending' ? (
                <>
                  <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-4">Add Expense</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                        <select
                          value={newExpense.category}
                          onChange={(e) => setNewExpense(prev => ({ ...prev, category: e.target.value }))}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                          {categories.map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                        <input
                          type="text"
                          value={newExpense.description}
                          onChange={(e) => setNewExpense(prev => ({ ...prev, description: e.target.value }))}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="Flight ticket to Delhi"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Amount (₹)</label>
                        <input
                          type="number"
                          value={newExpense.amount || ''}
                          onChange={(e) => setNewExpense(prev => ({ ...prev, amount: parseFloat(e.target.value) || 0 }))}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="12000"
                        />
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <Upload className="w-4 h-4 inline mr-1" />
                          Upload Receipt
                        </label>
                        <input
                          type="file"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          accept="image/*,.pdf"
                        />
                      </div>
                      <button
                        onClick={handleAddExpense}
                        className="mt-7 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg"
                      >
                        Add
                      </button>
                    </div>
                  </div>

                  {expenses.length > 0 && (
                    <div className="mb-6">
                      <h3 className="font-semibold text-gray-900 mb-4">Added Expenses</h3>
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b border-gray-200">
                              <th className="text-left py-2 px-4 text-sm font-semibold text-gray-600">Category</th>
                              <th className="text-left py-2 px-4 text-sm font-semibold text-gray-600">Description</th>
                              <th className="text-right py-2 px-4 text-sm font-semibold text-gray-600">Amount</th>
                            </tr>
                          </thead>
                          <tbody>
                            {expenses.map((expense) => (
                              <tr key={expense.id} className="border-b border-gray-100">
                                <td className="py-2 px-4 text-sm text-gray-900">{expense.category}</td>
                                <td className="py-2 px-4 text-sm text-gray-900">{expense.description}</td>
                                <td className="py-2 px-4 text-sm text-gray-900 text-right">
                                  ₹{expense.amount.toLocaleString()}
                                </td>
                              </tr>
                            ))}
                            <tr className="bg-gray-50">
                              <td colSpan={2} className="py-2 px-4 text-sm font-semibold text-gray-900">Total</td>
                              <td className="py-2 px-4 text-sm font-semibold text-gray-900 text-right">
                                ₹{expenses.reduce((sum, e) => sum + e.amount, 0).toLocaleString()}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={handleSubmitSettlement}
                    className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg flex items-center justify-center space-x-2"
                  >
                    <Save className="w-5 h-5" />
                    <span>Submit Settlement</span>
                  </button>
                </>
              ) : (
                <div className="text-center py-8">
                  <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-500" />
                  <p className="text-lg font-semibold text-gray-900">Settlement {selectedSettlement.status}</p>
                  <p className="text-gray-600">
                    Actual Amount: ₹{selectedSettlement.actualCost.toLocaleString()}
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className="text-center text-gray-500 py-16">
              <Eye className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p className="text-lg">Select a travel to submit settlement</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
