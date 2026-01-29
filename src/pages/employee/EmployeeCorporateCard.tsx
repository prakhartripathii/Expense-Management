import { useState } from 'react'
import { CreditCard, Plus, Eye, Receipt, AlertCircle } from 'lucide-react'

interface CardTransaction {
  id: string
  date: string
  merchant: string
  category: string
  amount: number
  status: 'pending' | 'submitted' | 'approved' | 'rejected'
  receiptUploaded: boolean
}

interface AssignedCard {
  id: string
  cardNumber: string
  limit: number
  spent: number
  categories: string[]
  expiryDate: string
}

export default function EmployeeCorporateCard() {
  const [card] = useState<AssignedCard>({
    id: '1',
    cardNumber: '****1234',
    limit: 100000,
    spent: 35000,
    categories: ['Travel', 'Food', 'Hotel'],
    expiryDate: '12/26'
  })

  const [transactions, setTransactions] = useState<CardTransaction[]>([
    {
      id: '1',
      date: '2024-01-25',
      merchant: 'Jet Airways',
      category: 'Travel',
      amount: 15000,
      status: 'approved',
      receiptUploaded: true
    },
    {
      id: '2',
      date: '2024-01-24',
      merchant: 'Marriott Hotel',
      category: 'Hotel',
      amount: 12000,
      status: 'submitted',
      receiptUploaded: true
    },
    {
      id: '3',
      date: '2024-01-23',
      merchant: 'Restaurant ABC',
      category: 'Food',
      amount: 2500,
      status: 'pending',
      receiptUploaded: false
    },
    {
      id: '4',
      date: '2024-01-20',
      merchant: 'Uber',
      category: 'Travel',
      amount: 5500,
      status: 'approved',
      receiptUploaded: true
    },
  ])

  const [showSubmitForm, setShowSubmitForm] = useState(false)
  const [selectedTransaction, setSelectedTransaction] = useState<string | null>(null)
  const [expenseDetails, setExpenseDetails] = useState({
    description: '',
    projectCode: '',
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800'
      case 'rejected':
        return 'bg-red-100 text-red-800'
      case 'submitted':
        return 'bg-blue-100 text-blue-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const handleSubmitExpense = () => {
    if (!selectedTransaction || !expenseDetails.description) return

    setTransactions(transactions.map(t =>
      t.id === selectedTransaction
        ? { ...t, status: 'submitted' as const, receiptUploaded: true }
        : t
    ))

    setShowSubmitForm(false)
    setSelectedTransaction(null)
    setExpenseDetails({ description: '', projectCode: '' })
    alert('Expense submitted successfully!')
  }

  const available = card.limit - card.spent
  const utilizationPercentage = (card.spent / card.limit) * 100

  const pendingTransactions = transactions.filter(t => t.status === 'pending')

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Corporate Card</h1>
        <p className="text-gray-600">View your corporate card details and manage transactions</p>
      </div>

      {/* Card Details */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg shadow-lg p-6 text-white">
        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-purple-200 text-sm mb-1">Corporate Card</p>
            <p className="text-2xl font-bold tracking-wider">{card.cardNumber}</p>
          </div>
          <CreditCard className="w-12 h-12 text-purple-200" />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-purple-200 text-sm">Card Limit</p>
            <p className="text-xl font-semibold">₹{card.limit.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-purple-200 text-sm">Spent</p>
            <p className="text-xl font-semibold">₹{card.spent.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-purple-200 text-sm">Available</p>
            <p className="text-xl font-semibold">₹{available.toLocaleString()}</p>
          </div>
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-purple-200">Utilization</span>
            <span className="text-purple-200">{utilizationPercentage.toFixed(0)}%</span>
          </div>
          <div className="w-full bg-purple-400 rounded-full h-2">
            <div
              className="bg-white h-2 rounded-full"
              style={{ width: `${utilizationPercentage}%` }}
            />
          </div>
        </div>
        <div className="mt-4">
          <p className="text-purple-200 text-sm">Allowed Categories</p>
          <div className="flex flex-wrap gap-2 mt-2">
            {card.categories.map((cat) => (
              <span key={cat} className="bg-purple-500 px-3 py-1 rounded-full text-sm">
                {cat}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Pending Transactions Alert */}
      {pendingTransactions.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-yellow-900">Action Required</h3>
            <p className="text-sm text-yellow-800">
              You have {pendingTransactions.length} transaction(s) pending expense submission.
              Please upload receipts and submit for approval.
            </p>
          </div>
        </div>
      )}

      {/* Transactions */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Recent Transactions</h2>
        </div>

        {showSubmitForm && selectedTransaction && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">Submit Expense for Transaction</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <input
                  type="text"
                  value={expenseDetails.description}
                  onChange={(e) => setExpenseDetails(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Business purpose"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project Code
                </label>
                <input
                  type="text"
                  value={expenseDetails.projectCode}
                  onChange={(e) => setExpenseDetails(prev => ({ ...prev, projectCode: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="PRJ-001"
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload Receipt
              </label>
              <input
                type="file"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                accept="image/*,.pdf"
              />
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleSubmitExpense}
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg"
              >
                Submit Expense
              </button>
              <button
                onClick={() => {
                  setShowSubmitForm(false)
                  setSelectedTransaction(null)
                }}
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
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Date</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Merchant</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Category</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Amount</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Receipt</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Status</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-900">{transaction.date}</td>
                  <td className="py-3 px-4 text-sm text-gray-900">{transaction.merchant}</td>
                  <td className="py-3 px-4 text-sm text-gray-900">{transaction.category}</td>
                  <td className="py-3 px-4 text-sm text-gray-900">₹{transaction.amount.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    {transaction.receiptUploaded ? (
                      <span className="text-green-600 flex items-center">
                        <Receipt className="w-4 h-4 mr-1" />
                        Uploaded
                      </span>
                    ) : (
                      <span className="text-red-600 flex items-center">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        Missing
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(transaction.status)}`}>
                      {transaction.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex space-x-2">
                      <button className="text-purple-600 hover:text-purple-800">
                        <Eye className="w-5 h-5" />
                      </button>
                      {transaction.status === 'pending' && (
                        <button
                          onClick={() => {
                            setSelectedTransaction(transaction.id)
                            setShowSubmitForm(true)
                          }}
                          className="text-green-600 hover:text-green-800"
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Card Usage Policy */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-semibold text-blue-900 mb-2">Card Usage Policy</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Use card only for approved expense categories</li>
          <li>• Upload receipts within 48 hours of transaction</li>
          <li>• Submit expenses for approval within 7 days</li>
          <li>• Personal expenses are strictly prohibited</li>
        </ul>
      </div>
    </div>
  )
}
