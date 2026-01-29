import { useState } from 'react'
import { CheckCircle, DollarSign, Search, Filter } from 'lucide-react'

interface PendingPayment {
  id: string
  employeeName: string
  employeeId: string
  amount: string
  approvedDate: string
  bankAccount: string
  ifsc: string
  status: 'pending' | 'processing' | 'paid'
}

export default function AccountsProcessing() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const [payments, setPayments] = useState<PendingPayment[]>([
    {
      id: '1',
      employeeName: 'John Doe',
      employeeId: 'EMP001',
      amount: '₹5,000',
      approvedDate: '2024-01-16',
      bankAccount: '****1234',
      ifsc: 'HDFC0001234',
      status: 'pending',
    },
    {
      id: '2',
      employeeName: 'Jane Smith',
      employeeId: 'EMP002',
      amount: '₹12,000',
      approvedDate: '2024-01-16',
      bankAccount: '****5678',
      ifsc: 'ICIC0005678',
      status: 'processing',
    },
    {
      id: '3',
      employeeName: 'Bob Johnson',
      employeeId: 'EMP003',
      amount: '₹8,500',
      approvedDate: '2024-01-15',
      bankAccount: '****9012',
      ifsc: 'SBIN0009012',
      status: 'paid',
    },
  ])

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.employeeId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || payment.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleProcess = (id: string) => {
    setPayments(prev => prev.map(p => 
      p.id === id ? { ...p, status: 'processing' as const } : p
    ))
    alert(`Payment #${id} is being processed. Status updated in system.`)
  }

  const handleConfirmPayment = (id: string) => {
    setPayments(prev => prev.map(p => 
      p.id === id ? { ...p, status: 'paid' as const } : p
    ))
    alert(`Payment #${id} confirmed! Advance balance adjusted and budget updated.`)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800'
      case 'processing':
        return 'bg-blue-100 text-blue-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Accounts & Payment Processing</h1>
            <p className="text-gray-600">Process reimbursements and manage payments</p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="bg-purple-100 px-4 py-2 rounded-lg">
              <p className="text-sm text-gray-600">Total Pending</p>
              <p className="text-xl font-bold text-purple-600">
                ₹{payments.filter(p => p.status === 'pending').reduce((sum, p) => sum + parseInt(p.amount.replace(/[₹,]/g, '')), 0).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by employee name or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="text-gray-400 w-5 h-5" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="paid">Paid</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">ID</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Employee</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Amount</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Approved Date</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Bank Details</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.map((payment) => (
                <tr key={payment.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-900">#{payment.id}</td>
                  <td className="py-3 px-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{payment.employeeName}</p>
                      <p className="text-xs text-gray-600">{payment.employeeId}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm font-semibold text-gray-900">{payment.amount}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{payment.approvedDate}</td>
                  <td className="py-3 px-4">
                    <div>
                      <p className="text-sm text-gray-900">{payment.bankAccount}</p>
                      <p className="text-xs text-gray-600">{payment.ifsc}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(payment.status)}`}>
                      {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      {payment.status === 'pending' && (
                        <button
                          onClick={() => handleProcess(payment.id)}
                          className="bg-purple-600 hover:bg-purple-700 text-white text-xs px-3 py-1 rounded-lg flex items-center space-x-1"
                        >
                          <DollarSign className="w-3 h-3" />
                          <span>Process</span>
                        </button>
                      )}
                      {payment.status === 'processing' && (
                        <button
                          onClick={() => handleConfirmPayment(payment.id)}
                          className="bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1 rounded-lg flex items-center space-x-1"
                        >
                          <CheckCircle className="w-3 h-3" />
                          <span>Confirm</span>
                        </button>
                      )}
                      {payment.status === 'paid' && (
                        <span className="text-xs text-gray-500">Completed</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredPayments.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No payments found matching your criteria.</p>
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">System Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">After Payment Confirmation:</h3>
            <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
              <li>Advance balance adjusted</li>
              <li>Budget utilization updated</li>
              <li>Claim locked from edits</li>
              <li>Payment reference recorded</li>
            </ul>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <h3 className="font-semibold text-green-900 mb-2">Audit Trail:</h3>
            <ul className="text-sm text-green-800 space-y-1 list-disc list-inside">
              <li>Every action logged</li>
              <li>Timestamp recorded</li>
              <li>User tracked</li>
              <li>Comments stored</li>
            </ul>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <h3 className="font-semibold text-purple-900 mb-2">Reporting Available:</h3>
            <ul className="text-sm text-purple-800 space-y-1 list-disc list-inside">
              <li>Spend by department</li>
              <li>Expense trends</li>
              <li>Aging reports</li>
              <li>Budget vs actual</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
