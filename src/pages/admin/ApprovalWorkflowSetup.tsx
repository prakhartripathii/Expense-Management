import { useState } from 'react'
import { Save, Plus, Trash2 } from 'lucide-react'

interface WorkflowRule {
  id: string
  condition: string
  amount: string
  approvals: string[]
}

export default function ApprovalWorkflowSetup() {
  const [workflows, setWorkflows] = useState<WorkflowRule[]>([
    {
      id: '1',
      condition: 'amount',
      amount: '5000',
      approvals: ['Manager'],
    },
    {
      id: '2',
      condition: 'amount',
      amount: '50000',
      approvals: ['Manager', 'Finance', 'Accounts'],
    },
  ])

  const [newWorkflow, setNewWorkflow] = useState({
    condition: 'amount',
    amount: '',
    approvals: [] as string[],
  })

  const availableApprovers = ['Manager', 'L1 Manager', 'L2 Manager', 'Finance', 'Accounts', 'CEO']

  const handleAddWorkflow = () => {
    if (!newWorkflow.amount || newWorkflow.approvals.length === 0) return

    const workflow: WorkflowRule = {
      id: Date.now().toString(),
      ...newWorkflow,
    }

    setWorkflows([...workflows, workflow])
    setNewWorkflow({
      condition: 'amount',
      amount: '',
      approvals: [],
    })
  }

  const handleDelete = (id: string) => {
    setWorkflows(workflows.filter(w => w.id !== id))
  }

  const toggleApprover = (approver: string) => {
    setNewWorkflow(prev => ({
      ...prev,
      approvals: prev.approvals.includes(approver)
        ? prev.approvals.filter(a => a !== approver)
        : [...prev.approvals, approver]
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Approval Workflows:', workflows)
    alert('Approval workflow saved successfully!')
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Approval Workflow Builder</h1>
        <p className="text-gray-600">Build multi-level approvals, role-based routing, and escalation rules</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Add New Workflow Rule</h2>
            <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Condition Type
                  </label>
                  <select
                    value={newWorkflow.condition}
                    onChange={(e) => setNewWorkflow(prev => ({ ...prev, condition: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="amount">Amount Based</option>
                    <option value="department">Department Based</option>
                    <option value="category">Category Based</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {newWorkflow.condition === 'amount' ? 'Amount Threshold (≥ ₹)' : 'Value'}
                  </label>
                  <input
                    type="text"
                    value={newWorkflow.amount}
                    onChange={(e) => setNewWorkflow(prev => ({ ...prev, amount: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder={newWorkflow.condition === 'amount' ? '5000' : 'Enter value'}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Approval Chain (in order)
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {availableApprovers.map((approver) => (
                    <label
                      key={approver}
                      className="flex items-center space-x-2 p-2 border border-gray-300 rounded hover:bg-gray-50 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={newWorkflow.approvals.includes(approver)}
                        onChange={() => toggleApprover(approver)}
                        className="w-4 h-4 text-purple-600"
                      />
                      <span className="text-sm text-gray-700">{approver}</span>
                    </label>
                  ))}
                </div>
                {newWorkflow.approvals.length > 0 && (
                  <div className="mt-2">
                    <span className="text-sm text-gray-600">Approval Order: </span>
                    <span className="text-sm font-medium text-purple-600">
                      {newWorkflow.approvals.join(' → ')}
                    </span>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleAddWorkflow}
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Add Workflow Rule</span>
              </button>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Existing Workflow Rules</h2>
            <div className="space-y-4">
              {workflows.map((workflow) => (
                <div key={workflow.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {workflow.condition === 'amount' && `Amount ≥ ₹${workflow.amount}`}
                        {workflow.condition === 'department' && `Department: ${workflow.amount}`}
                        {workflow.condition === 'category' && `Category: ${workflow.amount}`}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        Approval Chain: {workflow.approvals.join(' → ')}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDelete(workflow.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <Save className="w-5 h-5" />
              <span>Save Workflow Configuration</span>
            </button>
          </div>
        </form>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-semibold text-blue-900 mb-2">Examples:</h3>
        <ul className="list-disc list-inside text-sm text-blue-800 space-y-1">
          <li>Expense &lt; ₹5,000 → Manager</li>
          <li>Expense ≥ ₹5,000 → Manager → Finance → Accounts</li>
          <li>Expense ≥ ₹50,000 → Manager → Finance → Accounts → CEO</li>
        </ul>
      </div>
    </div>
  )
}
