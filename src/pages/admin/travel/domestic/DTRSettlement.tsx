import { useState } from 'react'
import { CheckCircle, XCircle, Clock, Eye, Search, Download, AlertCircle } from 'lucide-react'

interface TravelSettlement {
  id: string
  requestId: string
  employeeName: string
  employeeId: string
  department: string
  travelDate: string
  route: string
  purpose: string
  estimatedCost: number
  actualCost: number
  variance: number
  status: 'pending' | 'submitted' | 'approved' | 'rejected'
  receiptsCount: number
  submittedDate: string
}

export default function AdminDTRSettlement() {
  const [settlements, setSettlements] = useState<TravelSettlement[]>([
    {
      id: '1',
      requestId: 'DTR-001',
      employeeName: 'Rahul Sharma',
      employeeId: 'EMP002',
      department: 'Sales',
      travelDate: '2024-01-15',
      route: 'Mumbai → Delhi',
      purpose: 'Client Meeting',
      estimatedCost: 25000,
      actualCost: 24500,
      variance: -500,
      status: 'submitted',
      receiptsCount: 5,
      submittedDate: '2024-01-20'
    },
    {
      id: '2',
      requestId: 'DTR-002',
      employeeName: 'Priya Patel',
      employeeId: 'EMP003',
      department: 'Marketing',
      travelDate: '2024-01-18',
      route: 'Mumbai → Pune',
      purpose: 'Team Workshop',
      estimatedCost: 5000,
      actualCost: 5800,
      variance: 800,
      status: 'submitted',
      receiptsCount: 3,
      submittedDate: '2024-01-22'
    },
    {
      id: '3',
      requestId: 'DTR-003',
      employeeName: 'Amit Kumar',
      employeeId: 'EMP004',
      department: 'Engineering',
      travelDate: '2024-01-10',
      route: 'Bangalore → Chennai',
      purpose: 'Technical Review',
      estimatedCost: 18000,
      actualCost: 17200,
      variance: -800,
      status: 'approved',
      receiptsCount: 4,
      submittedDate: '2024-01-15'
    },
  ])

  const [selectedSettlement, setSelectedSettlement] = useState<TravelSettlement | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [comment, setComment] = useState('')

  const filteredSettlements = settlements.filter(settlement => {
    const matchesSearch = settlement.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         settlement.requestId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || settlement.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleApprove = (id: string) => {
    setSettlements(settlements.map(s =>
      s.id === id ? { ...s, status: 'approved' as const } : s
    ))
    setSelectedSettlement(null)
    setComment('')
    alert('Settlement approved successfully!')
  }

  const handleReject = (id: string) => {
    if (!comment) {
      alert('Please provide a reason for rejection')
      return
    }
    setSettlements(settlements.map(s =>
      s.id === id ? { ...s, status: 'rejected' as const } : s
    ))
    setSelectedSettlement(null)
    setComment('')
    alert('Settlement rejected')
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
      case 'rejected': return <XCircle className="w-5 h-5 text-red-600" />
      case 'submitted': return <Clock className="w-5 h-5 text-blue-600" />
      case 'pending': return <AlertCircle className="w-5 h-5 text-yellow-600" />
      default: return null
    }
  }

  const stats = {
    total: settlements.length,
    pendingReview: settlements.filter(s => s.status === 'submitted').length,
    approved: settlements.filter(s => s.status === 'approved').length,
    totalVariance: settlements.reduce((sum, s) => sum + s.variance, 0),
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">DTR Settlement Management</h1>
        <p className="text-gray-600">Review and approve domestic travel expense settlements</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600">Total Settlements</p>
          <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600">Pending Review</p>
          <p className="text-2xl font-bold text-blue-600">{stats.pendingReview}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600">Approved</p>
          <p className="text-2xl font-bold text-green-600">{stats.approved}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600">Total Variance</p>
          <p className={`text-2xl font-bold ${stats.totalVariance >= 0 ? 'text-red-600' : 'text-green-600'}`}>
            {stats.totalVariance >= 0 ? '+' : ''}₹{stats.totalVariance.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Settlements List */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Settlements</h2>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="submitted">Pending Review</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
              <button className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-2 rounded-lg">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Request ID</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Employee</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Route</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600">Estimated</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600">Actual</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600">Variance</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSettlements.map((settlement) => (
                  <tr
                    key={settlement.id}
                    className={`border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
                      selectedSettlement?.id === settlement.id ? 'bg-purple-50' : ''
                    }`}
                    onClick={() => setSelectedSettlement(settlement)}
                  >
                    <td className="py-3 px-4 text-sm text-gray-900">{settlement.requestId}</td>
                    <td className="py-3 px-4">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{settlement.employeeName}</p>
                        <p className="text-xs text-gray-500">{settlement.department}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-900">{settlement.route}</td>
                    <td className="py-3 px-4 text-sm text-gray-900 text-right">₹{settlement.estimatedCost.toLocaleString()}</td>
                    <td className="py-3 px-4 text-sm text-gray-900 text-right">₹{settlement.actualCost.toLocaleString()}</td>
                    <td className={`py-3 px-4 text-sm text-right font-medium ${
                      settlement.variance >= 0 ? 'text-red-600' : 'text-green-600'
                    }`}>
                      {settlement.variance >= 0 ? '+' : ''}₹{settlement.variance.toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(settlement.status)}`}>
                        {settlement.status}
                      </span>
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

        {/* Settlement Details */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Settlement Details</h2>
          {selectedSettlement ? (
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-gray-500">Request ID</p>
                  <p className="font-semibold text-gray-900">{selectedSettlement.requestId}</p>
                </div>
                {getStatusIcon(selectedSettlement.status)}
              </div>

              <div>
                <p className="text-sm text-gray-500">Employee</p>
                <p className="font-medium text-gray-900">{selectedSettlement.employeeName}</p>
                <p className="text-sm text-gray-600">{selectedSettlement.employeeId} • {selectedSettlement.department}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Travel Date</p>
                  <p className="font-medium text-gray-900">{selectedSettlement.travelDate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Receipts</p>
                  <p className="font-medium text-gray-900">{selectedSettlement.receiptsCount} uploaded</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-500">Route</p>
                <p className="font-medium text-gray-900">{selectedSettlement.route}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Purpose</p>
                <p className="font-medium text-gray-900">{selectedSettlement.purpose}</p>
              </div>

              <div className="p-3 bg-gray-50 rounded-lg space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Estimated Cost:</span>
                  <span className="text-gray-900">₹{selectedSettlement.estimatedCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Actual Cost:</span>
                  <span className="text-gray-900">₹{selectedSettlement.actualCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm font-semibold border-t border-gray-300 pt-2">
                  <span className="text-gray-700">Variance:</span>
                  <span className={selectedSettlement.variance >= 0 ? 'text-red-600' : 'text-green-600'}>
                    {selectedSettlement.variance >= 0 ? '+' : ''}₹{selectedSettlement.variance.toLocaleString()}
                  </span>
                </div>
              </div>

              {selectedSettlement.status === 'submitted' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Comments</label>
                    <textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      rows={3}
                      placeholder="Add comments (required for rejection)"
                    />
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleApprove(selectedSettlement.id)}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center justify-center space-x-2"
                    >
                      <CheckCircle className="w-5 h-5" />
                      <span>Approve</span>
                    </button>
                    <button
                      onClick={() => handleReject(selectedSettlement.id)}
                      className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center justify-center space-x-2"
                    >
                      <XCircle className="w-5 h-5" />
                      <span>Reject</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="text-center text-gray-500 py-8">
              <Eye className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>Select a settlement to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
