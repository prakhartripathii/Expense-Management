import { useState } from 'react'
import { Save } from 'lucide-react'

export default function OrganizationSetup() {
  const [formData, setFormData] = useState({
    companyName: '',
    currency: 'INR',
    financialYear: '',
    timezone: 'Asia/Kolkata',
    legalEntities: '',
    departments: [] as string[],
    costCenters: [] as string[],
    locations: [] as string[],
    employeeBands: [] as string[],
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Organization Setup:', formData)
    alert('Organization setup saved successfully!')
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Organization & Master Data Setup</h1>
        <p className="text-gray-600">Configure company details, departments, cost centers, locations, and employee bands</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Company Name *
              </label>
              <input
                type="text"
                value={formData.companyName}
                onChange={(e) => setFormData(prev => ({ ...prev, companyName: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Currency *
              </label>
              <select
                value={formData.currency}
                onChange={(e) => setFormData(prev => ({ ...prev, currency: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              >
                <option value="INR">INR (₹)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Financial Year *
              </label>
              <input
                type="text"
                value={formData.financialYear}
                onChange={(e) => setFormData(prev => ({ ...prev, financialYear: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="e.g., 2024-25"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Timezone *
              </label>
              <select
                value={formData.timezone}
                onChange={(e) => setFormData(prev => ({ ...prev, timezone: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              >
                <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                <option value="America/New_York">America/New_York (EST)</option>
                <option value="Europe/London">Europe/London (GMT)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Legal Entities (comma-separated)
            </label>
            <input
              type="text"
              value={formData.legalEntities}
              onChange={(e) => setFormData(prev => ({ ...prev, legalEntities: e.target.value }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Entity 1, Entity 2, Entity 3"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Departments (one per line)
              </label>
              <textarea
                value={formData.departments.join('\n')}
                onChange={(e) => setFormData(prev => ({ ...prev, departments: e.target.value.split('\n').filter(d => d.trim()) }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent h-32"
                placeholder="IT&#10;HR&#10;Finance&#10;Sales"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cost Centers (one per line)
              </label>
              <textarea
                value={formData.costCenters.join('\n')}
                onChange={(e) => setFormData(prev => ({ ...prev, costCenters: e.target.value.split('\n').filter(c => c.trim()) }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent h-32"
                placeholder="CC001&#10;CC002&#10;CC003"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Locations & Branches (one per line)
              </label>
              <textarea
                value={formData.locations.join('\n')}
                onChange={(e) => setFormData(prev => ({ ...prev, locations: e.target.value.split('\n').filter(l => l.trim()) }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent h-32"
                placeholder="Mumbai&#10;Delhi&#10;Bangalore"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Employee Grades/Bands (one per line)
              </label>
              <textarea
                value={formData.employeeBands.join('\n')}
                onChange={(e) => setFormData(prev => ({ ...prev, employeeBands: e.target.value.split('\n').filter(b => b.trim()) }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent h-32"
                placeholder="A&#10;B&#10;C&#10;D&#10;E"
              />
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <Save className="w-5 h-5" />
              <span>Save Configuration</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
