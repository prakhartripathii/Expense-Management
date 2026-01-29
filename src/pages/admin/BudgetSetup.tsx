import { useState } from 'react'
import { Save, Plus, Trash2 } from 'lucide-react'

interface Budget {
  id: string
  type: 'department' | 'project'
  name: string
  amount: string
  period: 'monthly' | 'quarterly' | 'yearly'
}

interface AdvancePolicy {
  enabled: boolean
  eligibilityBands: string[]
  maxAmount: string
  settlementDays: string
  autoBlockEnabled: boolean
}

export default function BudgetSetup() {
  const [budgets, setBudgets] = useState<Budget[]>([
    { id: '1', type: 'department', name: 'IT', amount: '500000', period: 'monthly' },
    { id: '2', type: 'project', name: 'Project Alpha', amount: '1000000', period: 'quarterly' },
  ])

  const [newBudget, setNewBudget] = useState<Budget>({
    id: '',
    type: 'department',
    name: '',
    amount: '',
    period: 'monthly',
  })

  const [advancePolicy, setAdvancePolicy] = useState<AdvancePolicy>({
    enabled: true,
    eligibilityBands: ['A', 'B', 'C'],
    maxAmount: '50000',
    settlementDays: '30',
    autoBlockEnabled: true,
  })

  const handleAddBudget = () => {
    if (!newBudget.name || !newBudget.amount) return

    const budget: Budget = {
      ...newBudget,
      id: Date.now().toString(),
    }

    setBudgets([...budgets, budget])
    setNewBudget({
      id: '',
      type: 'department',
      name: '',
      amount: '',
      period: 'monthly',
    })
  }

  const handleDelete = (id: string) => {
    setBudgets(budgets.filter(b => b.id !== id))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Budget Setup:', { budgets, advancePolicy })
    alert('Budget configuration saved successfully!')
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Budget & Advance Setup</h1>
        <p className="text-gray-600">Set department budgets, advance eligibility, and settlement timelines</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Budget Configuration</h2>
        <div className="space-y-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
              <select
                value={newBudget.type}
                onChange={(e) => setNewBudget(prev => ({ ...prev, type: e.target.value as 'department' | 'project' }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="department">Department</option>
                <option value="project">Project</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input
                type="text"
                value={newBudget.name}
                onChange={(e) => setNewBudget(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="IT / Project Alpha"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Amount (₹)</label>
              <input
                type="number"
                value={newBudget.amount}
                onChange={(e) => setNewBudget(prev => ({ ...prev, amount: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="500000"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Period</label>
              <select
                value={newBudget.period}
                onChange={(e) => setNewBudget(prev => ({ ...prev, period: e.target.value as 'monthly' | 'quarterly' | 'yearly' }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>
          </div>
          <button
            type="button"
            onClick={handleAddBudget}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Add Budget</span>
          </button>
        </div>

        <div className="space-y-3">
          {budgets.map((budget) => (
            <div key={budget.id} className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900 capitalize">{budget.type}: {budget.name}</h3>
                <p className="text-sm text-gray-600">
                  ₹{budget.amount} per {budget.period}
                </p>
              </div>
              <button
                onClick={() => handleDelete(budget.id)}
                className="text-red-600 hover:text-red-800"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Advance Policy</h2>

          <div className="flex items-center space-x-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={advancePolicy.enabled}
                onChange={(e) => setAdvancePolicy(prev => ({ ...prev, enabled: e.target.checked }))}
                className="mr-2 w-4 h-4 text-purple-600"
              />
              <span className="text-sm font-medium text-gray-700">Enable Advance System</span>
            </label>
          </div>

          {advancePolicy.enabled && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Eligibility Bands (comma-separated)
                </label>
                <input
                  type="text"
                  value={advancePolicy.eligibilityBands.join(', ')}
                  onChange={(e) => setAdvancePolicy(prev => ({
                    ...prev,
                    eligibilityBands: e.target.value.split(',').map(b => b.trim()).filter(b => b)
                  }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="A, B, C"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Maximum Advance Amount (₹)
                  </label>
                  <input
                    type="number"
                    value={advancePolicy.maxAmount}
                    onChange={(e) => setAdvancePolicy(prev => ({ ...prev, maxAmount: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Settlement Timeline (days)
                  </label>
                  <input
                    type="number"
                    value={advancePolicy.settlementDays}
                    onChange={(e) => setAdvancePolicy(prev => ({ ...prev, settlementDays: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={advancePolicy.autoBlockEnabled}
                    onChange={(e) => setAdvancePolicy(prev => ({ ...prev, autoBlockEnabled: e.target.checked }))}
                    className="mr-2 w-4 h-4 text-purple-600"
                  />
                  <span className="text-sm text-gray-700">Auto-block for unsettled advances</span>
                </label>
              </div>
            </div>
          )}

          <div className="pt-4">
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <Save className="w-5 h-5" />
              <span>Save Budget Configuration</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
