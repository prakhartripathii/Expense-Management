import { useState } from 'react'
import { CheckCircle, XCircle, Clock, Eye, MessageSquare, Search } from 'lucide-react'

interface TravelRequest {
  id: string
  employeeName: string
  employeeId: string
  department: string
  travelDate: string
  returnDate: string
  fromCity: string
  toCity: string
  purpose: string
  travelMode: string
  estimatedCost: number
  accommodation: boolean
  accommodationDays: number
  status: 'pending' | 'approved' | 'rejected'
  submittedDate: string
  approver: string
}

export default function AdminDTRApproval() {
  const [requests, setRequests] = useState<TravelRequest[]>([
    {
      id: '1',
      employeeName: 'Rahul Sharma',
      employeeId: 'EMP002',
      department: 'Sales',
      travelDate: '2024-02-10',
      returnDate: '2024-02-12',
      fromCity: 'Mumbai',
      toCity: 'Bangalore',
      purpose: 'Product Demo',
      travelMode: 'flight',
      estimatedCost: 30000,
      accommodation: true,
      accommodationDays: 2,
      status: 'pending',
      submittedDate: '2024-01-25',
      approver: 'Manager'
    },
    {
      id: '2',
      employeeName: 'Priya Patel',
      employeeId: 'EMP003',
      department: 'Marketing',
      travelDate: '2024-02-15',
      returnDate: '2024-02-15',
      fromCity: 'Mumbai',
      toCity: 'Pune',
      purpose: 'Vendor Meeting',
      travelMode: 'car',
      estimatedCost: 3500,
      accommodation: false,
      accommodationDays: 0,
      status: 'pending',
      submittedDate: '2024-01-26',
      approver: 'Manager'
    },
    {
      id: '3',
      employeeName: 'Amit Kumar',
      employeeId: 'EMP004',
      department: 'Engineering',
      travelDate: '2024-02-20',
      returnDate: '2024-02-22',
      fromCity: 'Bangalore',
      toCity: 'Hyderabad',
      purpose: 'Technical Review',
      travelMode: 'train',
      estimatedCost: 12000,
      accommodation: true,
      accommodationDays: 2,
      status: 'pending',
      submittedDate: '2024-01-27',
      approver: 'Director'
    },
  ])

  const [selectedRequest, setSelectedRequest] = useState<TravelRequest | null>(null)
  const [comment, setComment] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('all')

  const departments = [...new Set(requests.map(r => r.department))]

  const filteredRequests = requests.filter(request => {
    const matchesSearch = request.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.employeeId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = departmentFilter === 'all' || request.department === departmentFilter
    return matchesSearch && matchesDepartment
  })

  const handleApprove = (id: string) => {
    setRequests(requests.map(r =>
      r.id === id ? { ...r, status: 'approved' as const } : r
    ))
    setSelectedRequest(null)
    setComment('')
    alert('Travel request approved successfully!')
  }

  const handleReject = (id: string) => {
    if (!comment) {
      alert('Please provide a reason for rejection')
      return
    }
    setRequests(requests.map(r =>
      r.id === id ? { ...r, status: 'rejected' as const } : r
    ))
    setSelectedRequest(null)
    setComment('')
    alert('Travel request rejected')
  }

  const handleBulkApprove = () => {
    const pendingIds = filteredRequests.filter(r => r.status === 'pending').map(r => r.id)
    setRequests(requests.map(r =>
      pendingIds.includes(r.id) ? { ...r, status: 'approved' as const } : r
    ))
    alert(`${pendingIds.length} requests approved!`)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800'
      case 'rejected': return 'bg-red-100 text-red-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'rejected': return <XCircle className="w-5 h-5 text-red-600" />
      case 'pending': return <Clock className="w-5 h-5 text-yellow-600" />
      default: return null
    }
  }

  const pendingCount = filteredRequests.filter(r => r.status === 'pending').length

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">DTR Approval Management</h1>
        <p className="text-gray-600">Review and approve domestic travel requests from all employees</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Requests List */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Pending Approvals ({pendingCount})
            </h2>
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
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Departments</option>
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
          </div>

          {pendingCount > 1 && (
            <div className="mb-4">
              <button
                onClick={handleBulkApprove}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm"
              >
                Approve All Pending ({pendingCount})
              </button>
            </div>
          )}

          <div className="space-y-4">
            {filteredRequests.map((request) => (
              <div
                key={request.id}
                className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                  selectedRequest?.id === request.id
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 hover:border-purple-300'
                }`}
                onClick={() => setSelectedRequest(request)}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">{request.employeeName}</h3>
                    <p className="text-sm text-gray-500">{request.employeeId} • {request.department}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(request.status)}
                    <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(request.status)}`}>
                      {request.status}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-gray-500">Route:</span>{' '}
                    <span className="text-gray-900">{request.fromCity} → {request.toCity}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Date:</span>{' '}
                    <span className="text-gray-900">{request.travelDate}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Mode:</span>{' '}
                    <span className="text-gray-900 capitalize">{request.travelMode}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Est. Cost:</span>{' '}
                    <span className="text-gray-900">₹{request.estimatedCost.toLocaleString()}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  <span className="text-gray-500">Purpose:</span> {request.purpose}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Request Details */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Request Details</h2>
          {selectedRequest ? (
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-500">Employee</label>
                <p className="font-semibold text-gray-900">{selectedRequest.employeeName}</p>
                <p className="text-sm text-gray-600">{selectedRequest.employeeId} • {selectedRequest.department}</p>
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
                <label className="text-sm text-gray-500">Route</label>
                <p className="font-medium text-gray-900">
                  {selectedRequest.fromCity} → {selectedRequest.toCity}
                </p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Purpose</label>
                <p className="font-medium text-gray-900">{selectedRequest.purpose}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-500">Travel Mode</label>
                  <p className="font-medium text-gray-900 capitalize">{selectedRequest.travelMode}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Estimated Cost</label>
                  <p className="font-medium text-gray-900">₹{selectedRequest.estimatedCost.toLocaleString()}</p>
                </div>
              </div>
              {selectedRequest.accommodation && (
                <div>
                  <label className="text-sm text-gray-500">Accommodation</label>
                  <p className="font-medium text-gray-900">{selectedRequest.accommodationDays} nights</p>
                </div>
              )}
              <div>
                <label className="text-sm text-gray-500">Submitted</label>
                <p className="font-medium text-gray-900">{selectedRequest.submittedDate}</p>
              </div>

              {selectedRequest.status === 'pending' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <MessageSquare className="w-4 h-4 inline mr-1" />
                      Comments
                    </label>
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
                      onClick={() => handleApprove(selectedRequest.id)}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center justify-center space-x-2"
                    >
                      <CheckCircle className="w-5 h-5" />
                      <span>Approve</span>
                    </button>
                    <button
                      onClick={() => handleReject(selectedRequest.id)}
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
              <p>Select a request to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
