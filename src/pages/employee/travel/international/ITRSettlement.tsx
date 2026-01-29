import { useState } from 'react'
import { Upload, Save, Eye, CheckCircle, Clock, AlertCircle, Globe, Receipt, DollarSign } from 'lucide-react'

interface InternationalTravelSettlement {
  id: string
  requestId: string
  travelDate: string
  destination: string
  purpose: string
  estimatedCost: number
  actualCost: number
  currency: string
  exchangeRate: number
  status: 'pending' | 'submitted' | 'approved' | 'rejected'
  receiptsUploaded: boolean
}

interface Expense {
  id: string
  category: string
  description: string
  amount: number
  currency: string
  inrAmount: number
  receiptFile?: string
}

export default function ITRSettlement() {
  const [settlements, setSettlements] = useState<InternationalTravelSettlement[]>([
    {
      id: '1',
      requestId: 'ITR-001',
      travelDate: '2024-01-10',
      destination: 'USA - San Francisco',
      purpose: 'Client Conference',
      estimatedCost: 250000,
      actualCost: 245000,
      currency: 'USD',
      exchangeRate: 83.5,
      status: 'approved',
      receiptsUploaded: true
    },
    {
      id: '2',
      requestId: 'ITR-002',
      travelDate: '2024-01-20',
      destination: 'Singapore',
      purpose: 'Tech Summit',
      estimatedCost: 120000,
      actualCost: 0,
      currency: 'SGD',
      exchangeRate: 62.3,
      status: 'pending',
      receiptsUploaded: false
    },
  ])

  const [selectedSettlement, setSelectedSettlement] = useState<InternationalTravelSettlement | null>(null)
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [newExpense, setNewExpense] = useState<Omit<Expense, 'id' | 'inrAmount'>>({
    category: 'Flight',
    description: '',
    amount: 0,
    currency: 'USD',
  })

  const categories = [
    'Flight',
    'Hotel/Accommodation',
    'Local Transport',
    'Food & Meals',
    'Visa Fees',
    'Travel Insurance',
    'Communication',
    'Miscellaneous'
  ]

  const currencies = [
    { code: 'USD', symbol: '$', rate: 83.5 },
    { code: 'EUR', symbol: '€', rate: 90.2 },
    { code: 'GBP', symbol: '£', rate: 105.8 },
    { code: 'SGD', symbol: 'S$', rate: 62.3 },
    { code: 'AED', symbol: 'د.إ', rate: 22.7 },
  ]

  const getExchangeRate = (currency: string) => {
    const curr = currencies.find(c => c.code === currency)
    return curr?.rate || 1
  }

  const handleAddExpense = () => {
    if (!newExpense.description || !newExpense.amount) return

    const rate = getExchangeRate(newExpense.currency)
    const expense: Expense = {
      ...newExpense,
      id: Date.now().toString(),
      inrAmount: Math.round(newExpense.amount * rate),
    }

    setExpenses([...expenses, expense])
    setNewExpense({ category: 'Flight', description: '', amount: 0, currency: 'USD' })
  }

  const handleSubmitSettlement = () => {
    if (!selectedSettlement) return
    if (expenses.length === 0) {
      alert('Please add at least one expense')
      return
    }

    const totalActual = expenses.reduce((sum, e) => sum + e.inrAmount, 0)

    setSettlements(settlements.map(s =>
      s.id === selectedSettlement.id
        ? { ...s, status: 'submitted' as const, actualCost: totalActual, receiptsUploaded: true }
        : s
    ))

    setSelectedSettlement(null)
    setExpenses([])
    alert('International travel settlement submitted successfully!')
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
  const totalINR = expenses.reduce((sum, e) => sum + e.inrAmount, 0)

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center space-x-3 mb-2">
          <Globe className="w-8 h-8 text-purple-600" />
          <h1 className="text-3xl font-bold text-gray-900">ITR Settlement</h1>
        </div>
        <p className="text-gray-600">Submit expense settlements for completed international travel</p>
      </div>

      {pendingSettlements.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-yellow-900">Pending Settlements</h3>
            <p className="text-sm text-yellow-800">
              You have {pendingSettlements.length} international travel(s) awaiting settlement submission.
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
                <div className="flex items-center space-x-1 text-sm text-gray-600 mb-1">
                  <Globe className="w-4 h-4 text-purple-600" />
                  <span>{settlement.destination}</span>
                </div>
                <p className="text-sm text-gray-900 font-medium">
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
                  <p className="text-gray-600">{selectedSettlement.requestId} - {selectedSettlement.destination}</p>
                </div>
                {getStatusIcon(selectedSettlement.status)}
              </div>

              {selectedSettlement.status === 'pending' ? (
                <>
                  {/* Exchange Rate Info */}
                  <div className="mb-4 p-3 bg-blue-50 rounded-lg flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-5 h-5 text-blue-600" />
                      <span className="text-sm text-blue-800">Exchange Rates (Indicative)</span>
                    </div>
                    <div className="text-sm text-blue-800">
                      {currencies.map(c => (
                        <span key={c.code} className="ml-3">{c.code}: ₹{c.rate}</span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-4">Add Expense</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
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
                          placeholder="Flight to San Francisco"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
                        <select
                          value={newExpense.currency}
                          onChange={(e) => setNewExpense(prev => ({ ...prev, currency: e.target.value }))}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                          {currencies.map((curr) => (
                            <option key={curr.code} value={curr.code}>{curr.code} ({curr.symbol})</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
                        <input
                          type="number"
                          value={newExpense.amount || ''}
                          onChange={(e) => setNewExpense(prev => ({ ...prev, amount: parseFloat(e.target.value) || 0 }))}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="1200"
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
                              <th className="text-right py-2 px-4 text-sm font-semibold text-gray-600">INR Equivalent</th>
                            </tr>
                          </thead>
                          <tbody>
                            {expenses.map((expense) => (
                              <tr key={expense.id} className="border-b border-gray-100">
                                <td className="py-2 px-4 text-sm text-gray-900">{expense.category}</td>
                                <td className="py-2 px-4 text-sm text-gray-900">{expense.description}</td>
                                <td className="py-2 px-4 text-sm text-gray-900 text-right">
                                  {expense.currency} {expense.amount.toLocaleString()}
                                </td>
                                <td className="py-2 px-4 text-sm text-gray-900 text-right">
                                  ₹{expense.inrAmount.toLocaleString()}
                                </td>
                              </tr>
                            ))}
                            <tr className="bg-gray-50">
                              <td colSpan={3} className="py-2 px-4 text-sm font-semibold text-gray-900">Total (INR)</td>
                              <td className="py-2 px-4 text-sm font-semibold text-gray-900 text-right">
                                ₹{totalINR.toLocaleString()}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      {/* Variance */}
                      <div className="mt-4 p-3 bg-gray-100 rounded-lg">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Estimated:</span>
                          <span className="text-gray-900">₹{selectedSettlement.estimatedCost.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Actual:</span>
                          <span className="text-gray-900">₹{totalINR.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm font-semibold mt-1 pt-1 border-t border-gray-300">
                          <span className="text-gray-700">Variance:</span>
                          <span className={totalINR > selectedSettlement.estimatedCost ? 'text-red-600' : 'text-green-600'}>
                            {totalINR > selectedSettlement.estimatedCost ? '+' : ''}
                            ₹{(totalINR - selectedSettlement.estimatedCost).toLocaleString()}
                          </span>
                        </div>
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
              <p className="text-lg">Select an international travel to submit settlement</p>
            </div>
          )}
        </div>
      </div>

      {/* Policy Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Receipt className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-2">Settlement Guidelines</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Submit settlement within 15 days of return</li>
              <li>• All receipts must be in original or clear digital copies</li>
              <li>• Foreign currency expenses will be converted at prevailing exchange rates</li>
              <li>• Retain forex purchase receipts for verification</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
