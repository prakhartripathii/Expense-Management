import { useState } from 'react'
import { Save } from 'lucide-react'

export default function SetupPage() {
  const [formData, setFormData] = useState({
    employeeDepartment: '',
    l1Approval: '',
    l2Approval: '',
    financeApproval: '',
    payment: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Setup submitted:', formData)
    alert('Setup saved successfully!')
  }

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-white">Setup</h1>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Configuration</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Employee Department
            </label>
            <select
              value={formData.employeeDepartment}
              onChange={(e) => handleChange('employeeDepartment', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="">Select</option>
              <option value="IT">IT</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
              <option value="Sales">Sales</option>
              <option value="Marketing">Marketing</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              L1 Approval
            </label>
            <div className="flex space-x-6">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="l1Approval"
                  value="yes"
                  checked={formData.l1Approval === 'yes'}
                  onChange={(e) => handleChange('l1Approval', e.target.value)}
                  className="mr-2 w-4 h-4 text-purple-600"
                />
                <span className="text-gray-700">Yes</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="l1Approval"
                  value="no"
                  checked={formData.l1Approval === 'no'}
                  onChange={(e) => handleChange('l1Approval', e.target.value)}
                  className="mr-2 w-4 h-4 text-purple-600"
                />
                <span className="text-gray-700">No</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              L2 Approval
            </label>
            <div className="flex space-x-6">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="l2Approval"
                  value="yes"
                  checked={formData.l2Approval === 'yes'}
                  onChange={(e) => handleChange('l2Approval', e.target.value)}
                  className="mr-2 w-4 h-4 text-purple-600"
                />
                <span className="text-gray-700">Yes</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="l2Approval"
                  value="no"
                  checked={formData.l2Approval === 'no'}
                  onChange={(e) => handleChange('l2Approval', e.target.value)}
                  className="mr-2 w-4 h-4 text-purple-600"
                />
                <span className="text-gray-700">No</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Finance Approval
            </label>
            <div className="flex space-x-6">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="financeApproval"
                  value="yes"
                  checked={formData.financeApproval === 'yes'}
                  onChange={(e) => handleChange('financeApproval', e.target.value)}
                  className="mr-2 w-4 h-4 text-purple-600"
                />
                <span className="text-gray-700">Yes</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="financeApproval"
                  value="no"
                  checked={formData.financeApproval === 'no'}
                  onChange={(e) => handleChange('financeApproval', e.target.value)}
                  className="mr-2 w-4 h-4 text-purple-600"
                />
                <span className="text-gray-700">No</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Payment
            </label>
            <div className="flex space-x-6">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="payment"
                  value="yes"
                  checked={formData.payment === 'yes'}
                  onChange={(e) => handleChange('payment', e.target.value)}
                  className="mr-2 w-4 h-4 text-purple-600"
                />
                <span className="text-gray-700">Yes</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="payment"
                  value="no"
                  checked={formData.payment === 'no'}
                  onChange={(e) => handleChange('payment', e.target.value)}
                  className="mr-2 w-4 h-4 text-purple-600"
                />
                <span className="text-gray-700">No</span>
              </label>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <Save className="w-5 h-5" />
              <span>Add</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
