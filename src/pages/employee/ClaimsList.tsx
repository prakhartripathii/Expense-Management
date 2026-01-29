import { useState } from 'react'
import { Search, Filter, Eye, Download } from 'lucide-react'

interface Claim {
  id: string
  category: string
  amount: string
  date: string
  status: 'pending' | 'approved' | 'rejected' | 'processing'
  description: string
  submittedDate: string
}

export default function ClaimsList() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const claims: Claim[] = [
    {
      id: '1',
      category: 'Travel',
      amount: '₹5,000',
      date: '2024-01-15',
      status: 'pending',
      description: 'Flight tickets for Mumbai trip',
      submittedDate: '2024-01-15',
    },
    {
      id: '2',
      category: 'Food',
      amount: '₹1,200',
      date: '2024-01-14',
      status: 'approved',
      description: 'Team lunch meeting',
      submittedDate: '2024-01-14',
    },
    {
      id: '3',
      category: 'Hotel',
      amount: '₹8,500',
      date: '2024-01-13',
      status: 'approved',
      description: 'Hotel stay for client visit',
      submittedDate: '2024-01-13',
    },
    {
      id: '4',
      category: 'Mobile',
      amount: '₹800',
      date: '2024-01-12',
      status: 'processing',
      description: 'Monthly mobile bill',
      submittedDate: '2024-01-12',
    },
    {
      id: '5',
      category: 'Transport',
      amount: '₹500',
      date: '2024-01-11',
      status: 'rejected',
      description: 'Cab fare',
      submittedDate: '2024-01-11',
    },
  ]

  const filteredClaims = claims.filter(claim => {
    const matchesSearch = claim.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         claim.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || claim.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'rejected':
        return 'bg-red-100 text-red-800'
      case 'processing':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Claims</h1>
        <p className="text-gray-600">View and track all your expense claims</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search claims..."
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
              <option value="approved">Approved</option>
              <option value="processing">Processing</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">ID</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Category</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Description</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Amount</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredClaims.map((claim) => (
                <tr key={claim.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-900">#{claim.id}</td>
                  <td className="py-3 px-4 text-sm text-gray-900">{claim.category}</td>
                  <td className="py-3 px-4 text-sm text-gray-600 max-w-xs truncate">{claim.description}</td>
                  <td className="py-3 px-4 text-sm font-semibold text-gray-900">{claim.amount}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{claim.date}</td>
                  <td className="py-3 px-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(claim.status)}`}>
                      {claim.status.charAt(0).toUpperCase() + claim.status.slice(1)}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <button className="text-purple-600 hover:text-purple-700" title="View">
                        <Eye className="w-5 h-5" />
                      </button>
                      <button className="text-gray-600 hover:text-gray-700" title="Download">
                        <Download className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredClaims.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No claims found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}
