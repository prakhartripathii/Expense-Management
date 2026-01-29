import { useState } from 'react'
import { Upload, Save } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function ExpenseCreation() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    expenseType: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    description: '',
    receipt: null as File | null,
    project: '',
    costCenter: '',
  })

  const [validationErrors, setValidationErrors] = useState<string[]>([])

  const expenseTypes = [
    'Travel', 'Food', 'Hotel', 'Mobile', 'Fuel', 'Misc', 'Transport', 'Entertainment'
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errors: string[] = []

    if (!formData.expenseType) errors.push('Expense type is required')
    if (!formData.amount || parseFloat(formData.amount) <= 0) errors.push('Valid amount is required')
    if (!formData.date) errors.push('Date is required')
    if (!formData.description) errors.push('Description is required')
    if (!formData.receipt) errors.push('Receipt is required')

    if (errors.length > 0) {
      setValidationErrors(errors)
      return
    }

    // Simulate policy checks
    console.log('Expense submitted:', formData)
    console.log('System running policy checks...')
    
    alert('Expense submitted successfully! Policy validation completed.')
    navigate('/employee/claims')
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, receipt: e.target.files![0] }))
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Expense Claim</h1>
        <p className="text-gray-600">Fill in the details and attach receipt for your expense</p>
      </div>

      {validationErrors.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h3 className="font-semibold text-red-900 mb-2">Validation Errors:</h3>
          <ul className="list-disc list-inside text-sm text-red-800">
            {validationErrors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Expense Type *
              </label>
              <select
                value={formData.expenseType}
                onChange={(e) => setFormData(prev => ({ ...prev, expenseType: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              >
                <option value="">Select Expense Type</option>
                {expenseTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Amount (₹) *
              </label>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="0.00"
                step="0.01"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date *
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project / Cost Center
              </label>
              <input
                type="text"
                value={formData.project}
                onChange={(e) => setFormData(prev => ({ ...prev, project: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Project Alpha / CC001"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              rows={4}
              placeholder="Enter expense description..."
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Receipt / Invoice *
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-purple-500 transition-colors">
              <input
                type="file"
                id="receipt"
                onChange={handleFileChange}
                accept="image/*,.pdf"
                className="hidden"
                required
              />
              <label htmlFor="receipt" className="cursor-pointer">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-1">
                  {formData.receipt ? formData.receipt.name : 'Click to upload receipt'}
                </p>
                <p className="text-xs text-gray-500">PNG, JPG, PDF up to 10MB</p>
              </label>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">System will validate:</h3>
            <ul className="list-disc list-inside text-sm text-blue-800 space-y-1">
              <li>Policy limits (daily/monthly/category)</li>
              <li>Duplicate expenses</li>
              <li>Missing receipts</li>
              <li>Budget availability</li>
            </ul>
          </div>

          <div className="flex space-x-4 pt-4">
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <Save className="w-5 h-5" />
              <span>Submit Claim</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/employee')}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium px-6 py-3 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
