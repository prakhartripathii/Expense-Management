import { useState } from 'react'
import { CheckCircle, XCircle, Clock, Eye, MessageSquare, Globe, Search, AlertTriangle } from 'lucide-react'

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
  travelMode: string
  estimatedCost: number
  currency: string
  accommodation: boolean
  accommodationDays: number
  visaRequired: boolean
  visaStatus: string
  travelInsurance: boolean
  passportValid: boolean
  status: 'pending' | 'approved' | 'rejected'
  submittedDate: string
}

export default function AdminITRApproval() {
  const [requests, setRequests] = useState<InternationalTravelRequest[]>([
    {
      id: '1',
      employeeName: 'Amit Kumar',
      employeeId: 'EMP005',
      department: 'Engineering',
      travelDate: '2024-03-15',
      returnDate: '2024-03-22',
      fromCountry: 'India',
      toCountry: 'Germany',
      cities: 'Berlin, Munich',
      purpose: 'Trade Fair Visit',
      travelMode: 'flight',
      estimatedCost: 180000,
      currency: 'INR',
      accommodation: true,
      accommodationDays: 7,
      visaRequired: true,
      visaStatus: 'pending',
      travelInsurance: true,
      passportValid: true,
      status: 'pending',
      submittedDate: '2024-01-28'
    },
    {
      id: '2',
      employeeName: 'Sneha Reddy',
      employeeId: 'EMP006',
      department: 'Sales',
      travelDate: '2024-04-01',
      returnDate: '2024-04-05',
      fromCountry: 'India',
      toCountry: 'Dubai',
      cities: 'Dubai',
      purpose: 'Client Presentation',
      travelMode: 'flight',
      estimatedCost: 85000,
      currency: 'INR',
      accommodation: true,
      accommodationDays: 4,
      visaRequired: true,
      visaStatus: 'approved',
      travelInsurance: true,
      passportValid: true,
      status: 'pending',
      submittedDate: '2024-01-29'
    },
    {
      id: '3',
      employeeName: 'Vikram Singh',
      employeeId: 'EMP007',
      department: 'Marketing',
      travelDate: '2024-04-10',
      returnDate: '2024-04-15',
      fromCountry: 'India',
      toCountry: 'UK',
      cities: 'London',
      purpose: 'Marketing Summit',
      travelMode: 'flight',
      estimatedCost: 220000,
      currency: 'INR',
      accommodation: true,
      accommodationDays: 5,
      visaRequired: true,
      visaStatus: 'approved',
      travelInsurance: true,
      passportValid: true,
      status: 'pending',
      submittedDate: '2024-01-30'
    },
  ])

  const [selectedRequest, setSelectedRequest] = useState<InternationalTravelRequest | null>(null)
  const [comment, setComment] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('all')

  const departments = [...new Set(requests.map(r => r.department))]

  const filteredRequests = requests.filter(request => {
    const matchesSearch = request.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.toCountry.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = departmentFilter === 'all' || request.department === departmentFilter
    return matchesSearch && matchesDepartment
  })

  const handleApprove = (id: string) => {
    setRequests(requests.map(r =>
      r.id === id ? { ...r, status: 'approved' as const } : r
    ))
    setSelectedRequest(null)
    setComment('')
    alert('International travel request approved successfully!')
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
    alert('International travel request rejected')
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
        <div className="flex items-center space-x-3 mb-2">
          <Globe className="w-8 h-8 text-purple-600" />
          <h1 className="text-3xl font-bold text-gray-900">ITR Approval Management</h1>
        </div>
        <p className="text-gray-600">Review and approve international travel requests from all employees</p>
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
                  <div className="flex items-center space-x-1">
                    <Globe className="w-4 h-4 text-purple-600" />
                    <span className="text-gray-900">{request.toCountry}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Date:</span>{' '}
                    <span className="text-gray-900">{request.travelDate}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Duration:</span>{' '}
                    <span className="text-gray-900">{request.accommodationDays} days</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Est. Cost:</span>{' '}
                    <span className="text-gray-900">₹{request.estimatedCost.toLocaleString()}</span>
                  </div>
                </div>
                {request.visaRequired && request.visaStatus === 'pending' && (
                  <div className="mt-2 flex items-center space-x-1 text-yellow-600 text-sm">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Visa pending</span>
                  </div>
                )}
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

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-500">Estimated Cost</label>
                  <p className="font-medium text-gray-900">₹{selectedRequest.estimatedCost.toLocaleString()}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Accommodation</label>
                  <p className="font-medium text-gray-900">{selectedRequest.accommodationDays} nights</p>
                </div>
              </div>

              {/* Checklist */}
              <div className="border border-gray-200 rounded-lg p-3">
                <h4 className="font-semibold text-gray-900 mb-2">Pre-Travel Checklist</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Passport Valid</span>
                    {selectedRequest.passportValid ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-600" />
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Visa Status</span>
                    <span className={`capitalize ${
                      selectedRequest.visaStatus === 'approved' ? 'text-green-600' :
                      selectedRequest.visaStatus === 'pending' ? 'text-yellow-600' : 'text-gray-600'
                    }`}>
                      {selectedRequest.visaRequired ? selectedRequest.visaStatus : 'Not Required'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Travel Insurance</span>
                    {selectedRequest.travelInsurance ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-600" />
                    )}
                  </div>
                </div>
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
