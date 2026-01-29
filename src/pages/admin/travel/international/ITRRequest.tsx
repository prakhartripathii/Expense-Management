import { useState } from 'react'
import { Eye, Search, Filter, Download, Calendar, Globe, AlertTriangle } from 'lucide-react'

interface InternationalTravelRequest {
  id: string
  employeeName: string
  employeeId: string
  department: string
  travelDate: string
  returnDate: string
  fromCountry: string
  toCountry: string
  cities: string
  purpose: string
  estimatedCost: number
  currency: string
  visaRequired: boolean
  visaStatus: string
  status: 'draft' | 'submitted' | 'approved' | 'rejected'
  submittedDate: string
}

export default function AdminITRRequest() {
  const [requests] = useState<InternationalTravelRequest[]>([
    {
      id: '1',
      employeeName: 'Rahul Sharma',
      employeeId: 'EMP002',
      department: 'Sales',
      travelDate: '2024-03-01',
      returnDate: '2024-03-07',
      fromCountry: 'India',
      toCountry: 'USA',
      cities: 'San Francisco, New York',
      purpose: 'Client Conference',
      estimatedCost: 250000,
      currency: 'INR',
      visaRequired: true,
      visaStatus: 'approved',
      status: 'approved',
      submittedDate: '2024-01-15'
    },
    {
      id: '2',
      employeeName: 'Priya Patel',
      employeeId: 'EMP003',
      department: 'Marketing',
      travelDate: '2024-03-15',
      returnDate: '2024-03-20',
      fromCountry: 'India',
      toCountry: 'Germany',
      cities: 'Berlin, Munich',
      purpose: 'Trade Fair',
      estimatedCost: 180000,
      currency: 'INR',
      visaRequired: true,
      visaStatus: 'pending',
      status: 'submitted',
      submittedDate: '2024-01-28'
    },
    {
      id: '3',
      employeeName: 'Amit Kumar',
      employeeId: 'EMP004',
      department: 'Engineering',
      travelDate: '2024-04-01',
      returnDate: '2024-04-05',
      fromCountry: 'India',
      toCountry: 'Singapore',
      cities: 'Singapore',
      purpose: 'Tech Summit',
      estimatedCost: 120000,
      currency: 'INR',
      visaRequired: false,
      visaStatus: 'not_required',
      status: 'submitted',
      submittedDate: '2024-01-30'
    },
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedRequest, setSelectedRequest] = useState<InternationalTravelRequest | null>(null)

  const filteredRequests = requests.filter(request => {
    const matchesSearch = request.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.toCountry.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800'
      case 'rejected': return 'bg-red-100 text-red-800'
      case 'submitted': return 'bg-blue-100 text-blue-800'
      case 'draft': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getVisaStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'text-green-600'
      case 'pending': return 'text-yellow-600'
      case 'not_required': return 'text-gray-600'
      default: return 'text-gray-600'
    }
  }

  const stats = {
    total: requests.length,
    submitted: requests.filter(r => r.status === 'submitted').length,
    approved: requests.filter(r => r.status === 'approved').length,
    visaPending: requests.filter(r => r.visaStatus === 'pending').length,
    totalEstimatedCost: requests.reduce((sum, r) => sum + r.estimatedCost, 0),
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center space-x-3 mb-2">
          <Globe className="w-8 h-8 text-purple-600" />
          <h1 className="text-3xl font-bold text-gray-900">International Travel Requests</h1>
        </div>
        <p className="text-gray-600">View and manage all international travel requests</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600">Total Requests</p>
          <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600">Pending Review</p>
          <p className="text-2xl font-bold text-blue-600">{stats.submitted}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600">Approved</p>
          <p className="text-2xl font-bold text-green-600">{stats.approved}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600">Visa Pending</p>
          <p className="text-2xl font-bold text-yellow-600">{stats.visaPending}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600">Total Estimated</p>
          <p className="text-2xl font-bold text-purple-600">₹{(stats.totalEstimatedCost / 100000).toFixed(1)}L</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        {/* Filters */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, ID or country..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent w-64"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="submitted">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
            <Download className="w-5 h-5" />
            <span>Export</span>
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Employee</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Destination</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Travel Date</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Purpose</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Est. Cost</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Visa</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Status</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.map((request) => (
                <tr key={request.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{request.employeeName}</p>
                      <p className="text-xs text-gray-500">{request.employeeId} • {request.department}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-1">
                      <Globe className="w-4 h-4 text-purple-600" />
                      <div>
                        <p className="text-sm text-gray-900">{request.toCountry}</p>
                        <p className="text-xs text-gray-500">{request.cities}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <div>
                        <p>{request.travelDate}</p>
                        <p className="text-xs text-gray-500">to {request.returnDate}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">{request.purpose}</td>
                  <td className="py-3 px-4 text-sm text-gray-900">₹{request.estimatedCost.toLocaleString()}</td>
                  <td className="py-3 px-4 text-sm">
                    <div className="flex items-center space-x-1">
                      {request.visaStatus === 'pending' && (
                        <AlertTriangle className="w-4 h-4 text-yellow-500" />
                      )}
                      <span className={`capitalize ${getVisaStatusColor(request.visaStatus)}`}>
                        {request.visaRequired ? request.visaStatus.replace('_', ' ') : 'Not Required'}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(request.status)}`}>
                      {request.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => setSelectedRequest(request)}
                      className="text-purple-600 hover:text-purple-800"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-lg w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center space-x-2 mb-4">
              <Globe className="w-6 h-6 text-purple-600" />
              <h3 className="text-xl font-semibold text-gray-900">International Travel Details</h3>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-500">Employee</label>
                  <p className="font-medium text-gray-900">{selectedRequest.employeeName}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Employee ID</label>
                  <p className="font-medium text-gray-900">{selectedRequest.employeeId}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Department</label>
                  <p className="font-medium text-gray-900">{selectedRequest.department}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Status</label>
                  <p className={`font-medium capitalize ${getStatusColor(selectedRequest.status)} inline-block px-2 py-1 rounded-full text-sm`}>
                    {selectedRequest.status}
                  </p>
                </div>
              </div>

              <div className="p-3 bg-purple-50 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Globe className="w-5 h-5 text-purple-600" />
                  <span className="font-semibold text-purple-900">{selectedRequest.toCountry}</span>
                </div>
                <p className="text-sm text-purple-800">Cities: {selectedRequest.cities}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-500">Travel Date</label>
                  <p className="font-medium text-gray-900">{selectedRequest.travelDate}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Return Date</label>
                  <p className="font-medium text-gray-900">{selectedRequest.returnDate}</p>
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-500">Purpose</label>
                <p className="font-medium text-gray-900">{selectedRequest.purpose}</p>
              </div>

              <div>
                <label className="text-sm text-gray-500">Estimated Cost</label>
                <p className="font-medium text-gray-900">₹{selectedRequest.estimatedCost.toLocaleString()}</p>
              </div>

              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Visa Required</span>
                  <span className={`font-medium capitalize ${getVisaStatusColor(selectedRequest.visaStatus)}`}>
                    {selectedRequest.visaRequired ? selectedRequest.visaStatus.replace('_', ' ') : 'Not Required'}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedRequest(null)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
