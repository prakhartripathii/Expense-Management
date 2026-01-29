import { useState } from 'react'
import { Save } from 'lucide-react'

export default function PolicySetup() {
  const [policy, setPolicy] = useState({
    dailyLimit: '',
    monthlyLimit: '',
    categoryLimits: [] as { category: string; limit: string }[],
    employeeLimits: [] as { band: string; limit: string }[],
    perDiemRules: {
      enabled: false,
      domestic: '',
      international: '',
    },
    mileageRates: {
      enabled: false,
      car: '',
      bike: '',
    },
    duplicateDetection: {
      enabled: true,
      daysWindow: '30',
    },
  })

  const handleAddCategoryLimit = () => {
    setPolicy(prev => ({
      ...prev,
      categoryLimits: [...prev.categoryLimits, { category: '', limit: '' }]
    }))
  }

  const handleAddEmployeeLimit = () => {
    setPolicy(prev => ({
      ...prev,
      employeeLimits: [...prev.employeeLimits, { band: '', limit: '' }]
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Policy Setup:', policy)
    alert('Policy configuration saved successfully!')
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Policy & Compliance Engine</h1>
        <p className="text-gray-600">Configure amount limits, category caps, per-diem rules, and duplicate detection</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">General Limits</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Daily Limit (₹)
                </label>
                <input
                  type="number"
                  value={policy.dailyLimit}
                  onChange={(e) => setPolicy(prev => ({ ...prev, dailyLimit: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="5000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Monthly Limit (₹)
                </label>
                <input
                  type="number"
                  value={policy.monthlyLimit}
                  onChange={(e) => setPolicy(prev => ({ ...prev, monthlyLimit: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="50000"
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Category-wise Caps</h2>
            <div className="space-y-3">
              {policy.categoryLimits.map((limit, index) => (
                <div key={index} className="flex space-x-3">
                  <input
                    type="text"
                    placeholder="Category"
                    value={limit.category}
                    onChange={(e) => {
                      const updated = [...policy.categoryLimits]
                      updated[index].category = e.target.value
                      setPolicy(prev => ({ ...prev, categoryLimits: updated }))
                    }}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <input
                    type="number"
                    placeholder="Limit (₹)"
                    value={limit.limit}
                    onChange={(e) => {
                      const updated = [...policy.categoryLimits]
                      updated[index].limit = e.target.value
                      setPolicy(prev => ({ ...prev, categoryLimits: updated }))
                    }}
                    className="w-40 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={handleAddCategoryLimit}
                className="text-purple-600 hover:text-purple-700 text-sm font-medium"
              >
                + Add Category Limit
              </button>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Employee-level Limits</h2>
            <div className="space-y-3">
              {policy.employeeLimits.map((limit, index) => (
                <div key={index} className="flex space-x-3">
                  <input
                    type="text"
                    placeholder="Employee Band (A, B, C, etc.)"
                    value={limit.band}
                    onChange={(e) => {
                      const updated = [...policy.employeeLimits]
                      updated[index].band = e.target.value
                      setPolicy(prev => ({ ...prev, employeeLimits: updated }))
                    }}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <input
                    type="number"
                    placeholder="Limit (₹)"
                    value={limit.limit}
                    onChange={(e) => {
                      const updated = [...policy.employeeLimits]
                      updated[index].limit = e.target.value
                      setPolicy(prev => ({ ...prev, employeeLimits: updated }))
                    }}
                    className="w-40 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={handleAddEmployeeLimit}
                className="text-purple-600 hover:text-purple-700 text-sm font-medium"
              >
                + Add Employee Limit
              </button>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Per-Diem Rules</h2>
            <div className="flex items-center space-x-4 mb-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={policy.perDiemRules.enabled}
                  onChange={(e) => setPolicy(prev => ({
                    ...prev,
                    perDiemRules: { ...prev.perDiemRules, enabled: e.target.checked }
                  }))}
                  className="mr-2 w-4 h-4 text-purple-600"
                />
                <span className="text-sm text-gray-700">Enable Per-Diem Rules</span>
              </label>
            </div>
            {policy.perDiemRules.enabled && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Domestic (₹)
                  </label>
                  <input
                    type="number"
                    value={policy.perDiemRules.domestic}
                    onChange={(e) => setPolicy(prev => ({
                      ...prev,
                      perDiemRules: { ...prev.perDiemRules, domestic: e.target.value }
                    }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    International (₹)
                  </label>
                  <input
                    type="number"
                    value={policy.perDiemRules.international}
                    onChange={(e) => setPolicy(prev => ({
                      ...prev,
                      perDiemRules: { ...prev.perDiemRules, international: e.target.value }
                    }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
            )}
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Mileage Rates</h2>
            <div className="flex items-center space-x-4 mb-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={policy.mileageRates.enabled}
                  onChange={(e) => setPolicy(prev => ({
                    ...prev,
                    mileageRates: { ...prev.mileageRates, enabled: e.target.checked }
                  }))}
                  className="mr-2 w-4 h-4 text-purple-600"
                />
                <span className="text-sm text-gray-700">Enable Mileage Rates</span>
              </label>
            </div>
            {policy.mileageRates.enabled && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Car (₹ per km)
                  </label>
                  <input
                    type="number"
                    value={policy.mileageRates.car}
                    onChange={(e) => setPolicy(prev => ({
                      ...prev,
                      mileageRates: { ...prev.mileageRates, car: e.target.value }
                    }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bike (₹ per km)
                  </label>
                  <input
                    type="number"
                    value={policy.mileageRates.bike}
                    onChange={(e) => setPolicy(prev => ({
                      ...prev,
                      mileageRates: { ...prev.mileageRates, bike: e.target.value }
                    }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
            )}
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Duplicate Detection Rules</h2>
            <div className="flex items-center space-x-4 mb-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={policy.duplicateDetection.enabled}
                  onChange={(e) => setPolicy(prev => ({
                    ...prev,
                    duplicateDetection: { ...prev.duplicateDetection, enabled: e.target.checked }
                  }))}
                  className="mr-2 w-4 h-4 text-purple-600"
                />
                <span className="text-sm text-gray-700">Enable Duplicate Detection</span>
              </label>
            </div>
            {policy.duplicateDetection.enabled && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Detection Window (days)
                </label>
                <input
                  type="number"
                  value={policy.duplicateDetection.daysWindow}
                  onChange={(e) => setPolicy(prev => ({
                    ...prev,
                    duplicateDetection: { ...prev.duplicateDetection, daysWindow: e.target.value }
                  }))}
                  className="w-40 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            )}
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <Save className="w-5 h-5" />
              <span>Save Policy Configuration</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
