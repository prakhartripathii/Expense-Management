import { useState } from 'react'
// Removed unused import Check from lucide-react

export default function LocalConveyanceSetup() {
  const [formData, setFormData] = useState({
    mode: '',
    option: '',
    bands: [] as string[],
    rate: '',
    invoiceRequired: false,
    duration: '',
    amount: '',
  })

  const [showBandModal, setShowBandModal] = useState(false)
  const availableBands = ['A', 'B', 'C', 'D', 'E']
  const selectedBandsCount = formData.bands.length

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Local Conveyance Setup:', formData)
    alert('Setup saved successfully!')
  }

  const handleBandToggle = (band: string) => {
    setFormData(prev => ({
      ...prev,
      bands: prev.bands.includes(band)
        ? prev.bands.filter(b => b !== band)
        : [...prev.bands, band]
    }))
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-white">Local conveyance Setup</h1>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">New Setup</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mode
              </label>
              <select
                value={formData.mode}
                onChange={(e) => setFormData(prev => ({ ...prev, mode: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Select</option>
                <option value="cab">Cab</option>
                <option value="auto">Auto</option>
                <option value="metro">Metro</option>
                <option value="bus">Bus</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Option
              </label>
              <select
                value={formData.option}
                onChange={(e) => setFormData(prev => ({ ...prev, option: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Select</option>
                <option value="distance">Distance Based</option>
                <option value="fixed">Fixed Amount</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bands
              </label>
              <button
                type="button"
                onClick={() => setShowBandModal(true)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg flex items-center justify-between hover:border-purple-500 transition-colors"
              >
                <span>{selectedBandsCount} selected</span>
                <span>→</span>
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rate
              </label>
              <input
                type="number"
                value={formData.rate}
                onChange={(e) => setFormData(prev => ({ ...prev, rate: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Enter rate"
              />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Invoice Required</span>
              <div className="relative inline-block w-12 h-6">
                <input
                  type="checkbox"
                  checked={formData.invoiceRequired}
                  onChange={(e) => setFormData(prev => ({ ...prev, invoiceRequired: e.target.checked }))}
                  className="sr-only"
                />
                <div
                  className={`block w-12 h-6 rounded-full transition-colors ${
                    formData.invoiceRequired ? 'bg-purple-600' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${
                      formData.invoiceRequired ? 'transform translate-x-6' : ''
                    }`}
                  />
                </div>
              </div>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Duration
              </label>
              <select
                value={formData.duration}
                onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Select</option>
                <option value="daily">Daily</option>
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Amount
              </label>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Enter amount"
              />
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-8 py-3 rounded-lg transition-colors"
            >
              Submit
            </button>
          </div>
        </form>
      </div>

      {/* Band Selection Modal */}
      {showBandModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-xl font-semibold mb-4">Select Bands</h3>
            <div className="space-y-2">
              {availableBands.map((band) => (
                <label
                  key={band}
                  className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={formData.bands.includes(band)}
                    onChange={() => handleBandToggle(band)}
                    className="w-4 h-4 text-purple-600"
                  />
                  <span className="text-gray-700">Band {band}</span>
                </label>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowBandModal(false)}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
