import { useState } from 'react'
import { Plus, Save, Trash2, Calendar, MapPin, Globe, FileText } from 'lucide-react'

interface InternationalTravelRequest {
  id: string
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
  status: 'draft' | 'submitted' | 'approved' | 'rejected'
}

export default function ITRRequest() {
  const [requests, setRequests] = useState<InternationalTravelRequest[]>([
    {
      id: '1',
      travelDate: '2024-03-01',
      returnDate: '2024-03-07',
      fromCountry: 'India',
      toCountry: 'USA',
      cities: 'San Francisco, New York',
      purpose: 'Client Conference',
      travelMode: 'flight',
      estimatedCost: 250000,
      currency: 'INR',
      accommodation: true,
      accommodationDays: 6,
      visaRequired: true,
      visaStatus: 'approved',
      travelInsurance: true,
      status: 'approved'
    },
    {
      id: '2',
      travelDate: '2024-04-10',
      returnDate: '2024-04-15',
      fromCountry: 'India',
      toCountry: 'Singapore',
      cities: 'Singapore',
      purpose: 'Tech Summit',
      travelMode: 'flight',
      estimatedCost: 120000,
      currency: 'INR',
      accommodation: true,
      accommodationDays: 5,
      visaRequired: false,
      visaStatus: 'not_required',
      travelInsurance: true,
      status: 'submitted'
    },
  ])

  const [showForm, setShowForm] = useState(false)
  const [newRequest, setNewRequest] = useState<Omit<InternationalTravelRequest, 'id' | 'status'>>({
    travelDate: '',
    returnDate: '',
    fromCountry: 'India',
    toCountry: '',
    cities: '',
    purpose: '',
    travelMode: 'flight',
    estimatedCost: 0,
    currency: 'INR',
    accommodation: true,
    accommodationDays: 0,
    visaRequired: false,
    visaStatus: 'pending',
    travelInsurance: true,
  })

  const handleSubmit = () => {
    if (!newRequest.travelDate || !newRequest.toCountry || !newRequest.purpose) {
      alert('Please fill all required fields')
      return
    }

    const request: InternationalTravelRequest = {
      ...newRequest,
      id: Date.now().toString(),
      status: 'submitted',
    }

    setRequests([request, ...requests])
    setNewRequest({
      travelDate: '',
      returnDate: '',
      fromCountry: 'India',
      toCountry: '',
      cities: '',
      purpose: '',
      travelMode: 'flight',
      estimatedCost: 0,
      currency: 'INR',
      accommodation: true,
      accommodationDays: 0,
      visaRequired: false,
      visaStatus: 'pending',
      travelInsurance: true,
    })
    setShowForm(false)
    alert('International Travel Request submitted successfully!')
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

  const getVisaStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'text-green-600'
      case 'pending': return 'text-yellow-600'
      case 'not_required': return 'text-gray-600'
      default: return 'text-gray-600'
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center space-x-3 mb-2">
          <Globe className="w-8 h-8 text-purple-600" />
          <h1 className="text-3xl font-bold text-gray-900">International Travel Request (ITR)</h1>
        </div>
        <p className="text-gray-600">Create and manage your international travel requests</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">My International Travel Requests</h2>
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
            <h3 className="font-semibold text-gray-900 mb-4">New International Travel Request</h3>

            {/* Travel Dates & Destination */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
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
                  From Country
                </label>
                <input
                  type="text"
                  value={newRequest.fromCountry}
                  onChange={(e) => setNewRequest(prev => ({ ...prev, fromCountry: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Globe className="w-4 h-4 inline mr-1" />
                  To Country *
                </label>
                <input
                  type="text"
                  value={newRequest.toCountry}
                  onChange={(e) => setNewRequest(prev => ({ ...prev, toCountry: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="USA, UK, Singapore, etc."
                />
              </div>
            </div>

            {/* Cities & Purpose */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cities to Visit</label>
                <input
                  type="text"
                  value={newRequest.cities}
                  onChange={(e) => setNewRequest(prev => ({ ...prev, cities: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="San Francisco, New York"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Purpose of Travel *</label>
                <input
                  type="text"
                  value={newRequest.purpose}
                  onChange={(e) => setNewRequest(prev => ({ ...prev, purpose: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Client Conference, Tech Summit, etc."
                />
              </div>
            </div>

            {/* Travel Mode & Cost */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Travel Mode</label>
                <select
                  value={newRequest.travelMode}
                  onChange={(e) => setNewRequest(prev => ({ ...prev, travelMode: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="flight">Flight</option>
                  <option value="ship">Ship/Cruise</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Estimated Cost</label>
                <input
                  type="number"
                  value={newRequest.estimatedCost || ''}
                  onChange={(e) => setNewRequest(prev => ({ ...prev, estimatedCost: parseFloat(e.target.value) || 0 }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="250000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
                <select
                  value={newRequest.currency}
                  onChange={(e) => setNewRequest(prev => ({ ...prev, currency: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="INR">INR (₹)</option>
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>
            </div>

            {/* Additional Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="space-y-3">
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
                  <div className="ml-6 flex items-center space-x-2">
                    <label className="text-sm text-gray-700">Number of Nights:</label>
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
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={newRequest.visaRequired}
                    onChange={(e) => setNewRequest(prev => ({ ...prev, visaRequired: e.target.checked }))}
                    className="mr-2 w-4 h-4 text-purple-600"
                  />
                  <span className="text-sm text-gray-700">Visa Required</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={newRequest.travelInsurance}
                    onChange={(e) => setNewRequest(prev => ({ ...prev, travelInsurance: e.target.checked }))}
                    className="mr-2 w-4 h-4 text-purple-600"
                  />
                  <span className="text-sm text-gray-700">Travel Insurance Required</span>
                </label>
              </div>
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
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Destination</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Purpose</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Est. Cost</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Visa</th>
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
                    <div className="flex items-center space-x-1">
                      <Globe className="w-4 h-4 text-purple-600" />
                      <span>{request.toCountry}</span>
                    </div>
                    <span className="text-gray-500 text-xs">{request.cities}</span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">{request.purpose}</td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {request.currency === 'INR' ? '₹' : request.currency === 'USD' ? '$' : '€'}
                    {request.estimatedCost.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <span className={`capitalize ${getVisaStatusColor(request.visaStatus)}`}>
                      {request.visaRequired ? request.visaStatus.replace('_', ' ') : 'Not Required'}
                    </span>
                  </td>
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

      {/* Important Information */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <FileText className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-2">Important Information</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Submit international travel requests at least 2 weeks in advance</li>
              <li>• Ensure valid passport (6+ months validity)</li>
              <li>• Check visa requirements for destination country</li>
              <li>• Travel insurance is mandatory for international travel</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
