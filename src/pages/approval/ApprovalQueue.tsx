import { useState } from 'react'
import { CheckCircle, XCircle, ArrowLeft, Eye, Download } from 'lucide-react'

interface PendingApproval {
  id: string
  employeeName: string
  employeeId: string
  category: string
  amount: string
  date: string
  description: string
  submittedDate: string
  currentLevel: string
  slaStatus: 'on-time' | 'warning' | 'overdue'
  receiptUrl: string
}

export default function ApprovalQueue() {
  const [selectedClaim, setSelectedClaim] = useState<PendingApproval | null>(null)
  const [comments, setComments] = useState('')

  const pendingApprovals: PendingApproval[] = [
    {
      id: '1',
      employeeName: 'John Doe',
      employeeId: 'EMP001',
      category: 'Travel',
      amount: '₹5,000',
      date: '2024-01-15',
      description: 'Flight tickets for Mumbai trip',
      submittedDate: '2024-01-15',
      currentLevel: 'Manager Approval',
      slaStatus: 'on-time',
      receiptUrl: '#',
    },
    {
      id: '2',
      employeeName: 'Jane Smith',
      employeeId: 'EMP002',
      category: 'Hotel',
      amount: '₹12,000',
      date: '2024-01-14',
      description: 'Hotel stay for client visit',
      submittedDate: '2024-01-14',
      currentLevel: 'Finance Review',
      slaStatus: 'warning',
      receiptUrl: '#',
    },
    {
      id: '3',
      employeeName: 'Bob Johnson',
      employeeId: 'EMP003',
      category: 'Food',
      amount: '₹8,500',
      date: '2024-01-13',
      description: 'Team dinner with clients',
      submittedDate: '2024-01-13',
      currentLevel: 'Manager Approval',
      slaStatus: 'overdue',
      receiptUrl: '#',
    },
  ]

  const handleApprove = (id: string) => {
    if (selectedClaim?.id === id) {
      alert(`Claim #${id} approved! SLA tracking updated.`)
      setSelectedClaim(null)
    }
  }

  const handleReject = (id: string) => {
    if (selectedClaim?.id === id && comments.trim()) {
      alert(`Claim #${id} rejected with comments.`)
      setSelectedClaim(null)
      setComments('')
    } else {
      alert('Please provide rejection comments.')
    }
  }

  const handleSendBack = (id: string) => {
    if (selectedClaim?.id === id && comments.trim()) {
      alert(`Claim #${id} sent back to employee for corrections.`)
      setSelectedClaim(null)
      setComments('')
    } else {
      alert('Please provide comments.')
    }
  }

  const getSlaColor = (status: string) => {
    switch (status) {
      case 'on-time':
        return 'bg-green-100 text-green-800'
      case 'warning':
        return 'bg-yellow-100 text-yellow-800'
      case 'overdue':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Approval Queue</h1>
        <p className="text-gray-600">Review and approve expense claims</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {pendingApprovals.map((claim) => (
            <div
              key={claim.id}
              className={`bg-white rounded-lg shadow-md p-6 cursor-pointer transition-all ${
                selectedClaim?.id === claim.id ? 'ring-2 ring-purple-500' : 'hover:shadow-lg'
              }`}
              onClick={() => setSelectedClaim(claim)}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">#{claim.id}</h3>
                  <p className="text-sm text-gray-600">{claim.employeeName} ({claim.employeeId})</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg text-gray-900">{claim.amount}</p>
                  <span className={`text-xs px-2 py-1 rounded ${getSlaColor(claim.slaStatus)}`}>
                    {claim.slaStatus.replace('-', ' ')}
                  </span>
                </div>
              </div>
             <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Category:</span>
                  <span className="text-sm font-medium text-gray-900">{claim.category}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Date:</span>
                  <span className="text-sm text-gray-900">{claim.date}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Current Level:</span>
                  <span className="text-sm font-medium text-purple-600">{claim.currentLevel}</span>
                </div>
                <p className="text-sm text-gray-700 mt-2">{claim.description}</p>
              </div>
            </div>
          ))}
        </div>

        {selectedClaim && (
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">Review Claim</h2>
                <button
                  onClick={() => setSelectedClaim(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Claim ID</label>
                  <p className="text-gray-900">#{selectedClaim.id}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Employee</label>
                  <p className="text-gray-900">{selectedClaim.employeeName}</p>
                  <p className="text-sm text-gray-600">{selectedClaim.employeeId}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <p className="text-gray-900">{selectedClaim.category}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
                  <p className="text-xl font-bold text-gray-900">{selectedClaim.amount}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <p className="text-gray-900">{selectedClaim.description}</p>
                </div>
                <div className="flex space-x-2">
                  <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center justify-center space-x-2">
                    <Eye className="w-4 h-4" />
                    <span className="text-sm">View Receipt</span>
                  </button>
                  <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center justify-center space-x-2">
                    <Download className="w-4 h-4" />
                    <span className="text-sm">Download</span>
                  </button>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Comments
                </label>
                <textarea
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  rows={3}
                  placeholder="Add comments (required for rejection/send back)"
                />
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => handleApprove(selectedClaim.id)}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-medium px-4 py-3 rounded-lg flex items-center justify-center space-x-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span>Approve</span>
                </button>
                <button
                  onClick={() => handleSendBack(selectedClaim.id)}
                  className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-medium px-4 py-3 rounded-lg"
                >
                  Send Back
                </button>
                <button
                  onClick={() => handleReject(selectedClaim.id)}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-medium px-4 py-3 rounded-lg flex items-center justify-center space-x-2"
                >
                  <XCircle className="w-5 h-5" />
                  <span>Reject</span>
                </button>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-900">
                  <strong>Finance Checks:</strong>
                </p>
                <ul className="text-xs text-blue-800 mt-2 space-y-1 list-disc list-inside">
                  <li>Tax correctness</li>
                  <li>Policy compliance</li>
                  <li>Budget alignment</li>
                  <li>Advance adjustment</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
