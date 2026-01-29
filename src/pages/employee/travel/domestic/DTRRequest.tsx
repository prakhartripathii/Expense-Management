import { useState } from 'react'
import { Plus, Save, Trash2, Calendar, MapPin } from 'lucide-react'

interface TravelRequest {
  id: string
  travelDate: string
  returnDate: string
  fromCity: string
  toCity: string
  purpose: string
  travelMode: string
  estimatedCost: number
  accommodation: boolean
  accommodationDays: number
  status: 'draft' | 'submitted' | 'approved' | 'rejected'
}

export default function DTRRequest() {
  const [requests, setRequests] = useState<TravelRequest[]>([
    {
      id: '1',
      travelDate: '2024-02-01',
      returnDate: '2024-02-03',
      fromCity: 'Mumbai',
      toCity: 'Delhi',
      purpose: 'Client Meeting',
      travelMode: 'flight',
      estimatedCost: 25000,
      accommodation: true,
      accommodationDays: 2,
      status: 'approved'
    },
    {
      id: '2',
      travelDate: '2024-02-15',
      returnDate: '2024-02-16',
      fromCity: 'Mumbai',
      toCity: 'Pune',
      purpose: 'Team Workshop',
      travelMode: 'train',
      estimatedCost: 5000,
      accommodation: true,
      accommodationDays: 1,
      status: 'submitted'
    },
  ])

  const [showForm, setShowForm] = useState(false)
  const [newRequest, setNewRequest] = useState<Omit<TravelRequest, 'id' | 'status'>>({
    travelDate: '',
    returnDate: '',
    fromCity: '',
    toCity: '',
    purpose: '',
    travelMode: 'flight',
    estimatedCost: 0,
    accommodation: false,
    accommodationDays: 0,
  })

  const handleSubmit = () => {
    if (!newRequest.travelDate || !newRequest.fromCity || !newRequest.toCity || !newRequest.purpose) {
      alert('Please fill all required fields')
      return
    }

    const request: TravelRequest = {
      ...newRequest,
      id: Date.now().toString(),
      status: 'submitted',
    }

    setRequests([request, ...requests])
    setNewRequest({
      travelDate: '',
      returnDate: '',
      fromCity: '',
      toCity: '',
      purpose: '',
      travelMode: 'flight',
      estimatedCost: 0,
      accommodation: false,
      accommodationDays: 0,
    })
    setShowForm(false)
    alert('Domestic Travel Request submitted successfully!')
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800'
      case 'rejected': return 'bg-red-100 text-red-800'
      case 'submitted': return 'bg-blue-100 text-blue-800'
      case 'draft': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Domestic Travel Request (DTR)</h1>
        <p className="text-gray-600">Create and manage your domestic travel requests</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">My Travel Requests</h2>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>New Request</span>
          </button>
        </div>

        {showForm && (
          <div className="mb-6 p-6 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">New Domestic Travel Request</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Travel Date *
                </label>
                <input
                  type="date"
                  value={newRequest.travelDate}
                  onChange={(e) => setNewRequest(prev => ({ ...prev, travelDate: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Return Date *
                </label>
                <input
                  type="date"
                  value={newRequest.returnDate}
                  onChange={(e) => setNewRequest(prev => ({ ...prev, returnDate: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  From City *
                </label>
                <input
                  type="text"
                  value={newRequest.fromCity}
                  onChange={(e) => setNewRequest(prev => ({ ...prev, fromCity: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Mumbai"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  To City *
                </label>
                <input
                  type="text"
                  value={newRequest.toCity}
                  onChange={(e) => setNewRequest(prev => ({ ...prev, toCity: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Delhi"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Travel Mode</label>
                <select
                  value={newRequest.travelMode}
                  onChange={(e) => setNewRequest(prev => ({ ...prev, travelMode: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="flight">Flight</option>
                  <option value="train">Train</option>
                  <option value="bus">Bus</option>
                  <option value="car">Car/Taxi</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Estimated Cost (₹)</label>
                <input
                  type="number"
                  value={newRequest.estimatedCost || ''}
                  onChange={(e) => setNewRequest(prev => ({ ...prev, estimatedCost: parseFloat(e.target.value) || 0 }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="25000"
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Purpose of Travel *</label>
              <textarea
                value={newRequest.purpose}
                onChange={(e) => setNewRequest(prev => ({ ...prev, purpose: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                rows={2}
                placeholder="Client meeting, team workshop, etc."
              />
            </div>
            <div className="flex items-center space-x-4 mb-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={newRequest.accommodation}
                  onChange={(e) => setNewRequest(prev => ({ ...prev, accommodation: e.target.checked }))}
                  className="mr-2 w-4 h-4 text-purple-600"
                />
                <span className="text-sm text-gray-700">Accommodation Required</span>
              </label>
              {newRequest.accommodation && (
                <div className="flex items-center space-x-2">
                  <label className="text-sm text-gray-700">Days:</label>
                  <input
                    type="number"
                    value={newRequest.accommodationDays || ''}
                    onChange={(e) => setNewRequest(prev => ({ ...prev, accommodationDays: parseInt(e.target.value) || 0 }))}
                    className="w-20 px-2 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    min="1"
                  />
                </div>
              )}
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleSubmit}
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
              >
                <Save className="w-5 h-5" />
                <span>Submit Request</span>
              </button>
              <button
                onClick={() => setShowForm(false)}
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
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Travel Date</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Route</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Purpose</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Mode</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Est. Cost</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Status</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((request) => (
                <tr key={request.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {request.travelDate}
                    <br />
                    <span className="text-gray-500 text-xs">to {request.returnDate}</span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {request.fromCity} → {request.toCity}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">{request.purpose}</td>
                  <td className="py-3 px-4 text-sm text-gray-900 capitalize">{request.travelMode}</td>
                  <td className="py-3 px-4 text-sm text-gray-900">₹{request.estimatedCost.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(request.status)}`}>
                      {request.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button className="text-red-600 hover:text-red-800">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
