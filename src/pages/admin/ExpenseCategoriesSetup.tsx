import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'

interface ExpenseCategory {
  id: string
  name: string
  subCategories: string[]
  receiptMandatory: boolean
  taxApplicable: boolean
  status: 'allowed' | 'blocked'
}

export default function ExpenseCategoriesSetup() {
  const [categories, setCategories] = useState<ExpenseCategory[]>([
    { id: '1', name: 'Travel', subCategories: ['Flight', 'Hotel', 'Taxi'], receiptMandatory: true, taxApplicable: true, status: 'allowed' },
    { id: '2', name: 'Food', subCategories: ['Meals', 'Snacks'], receiptMandatory: true, taxApplicable: true, status: 'allowed' },
  ])

  const [newCategory, setNewCategory] = useState({
    name: '',
    subCategories: '',
    receiptMandatory: true,
    taxApplicable: true,
    status: 'allowed' as 'allowed' | 'blocked',
  })

  const handleAddCategory = () => {
    if (!newCategory.name) return
    
    const category: ExpenseCategory = {
      id: Date.now().toString(),
      name: newCategory.name,
      subCategories: newCategory.subCategories.split(',').map(s => s.trim()).filter(s => s),
      receiptMandatory: newCategory.receiptMandatory,
      taxApplicable: newCategory.taxApplicable,
      status: newCategory.status,
    }
    
    setCategories([...categories, category])
    setNewCategory({
      name: '',
      subCategories: '',
      receiptMandatory: true,
      taxApplicable: true,
      status: 'allowed',
    })
  }

  const handleDelete = (id: string) => {
    setCategories(categories.filter(c => c.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Expense Category Configuration</h1>
        <p className="text-gray-600">Define expense heads, sub-categories, receipt rules, and tax applicability</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Add New Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="Category Name (e.g., Travel, Food, Hotel)"
            value={newCategory.name}
            onChange={(e) => setNewCategory(prev => ({ ...prev, name: e.target.value }))}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
          <input
            type="text"
            placeholder="Sub-categories (comma-separated)"
            value={newCategory.subCategories}
            onChange={(e) => setNewCategory(prev => ({ ...prev, subCategories: e.target.value }))}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
          <div className="flex items-center space-x-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={newCategory.receiptMandatory}
                onChange={(e) => setNewCategory(prev => ({ ...prev, receiptMandatory: e.target.checked }))}
                className="mr-2 w-4 h-4 text-purple-600"
              />
              <span className="text-sm text-gray-700">Receipt Mandatory</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={newCategory.taxApplicable}
                onChange={(e) => setNewCategory(prev => ({ ...prev, taxApplicable: e.target.checked }))}
                className="mr-2 w-4 h-4 text-purple-600"
              />
              <span className="text-sm text-gray-700">Tax Applicable (GST/VAT)</span>
            </label>
          </div>
          <div>
            <select
              value={newCategory.status}
              onChange={(e) => setNewCategory(prev => ({ ...prev, status: e.target.value as 'allowed' | 'blocked' }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="allowed">Allowed</option>
              <option value="blocked">Blocked</option>
            </select>
          </div>
        </div>
        <button
          onClick={handleAddCategory}
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Category</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Existing Categories</h2>
        <div className="space-y-4">
          {categories.map((category) => (
            <div key={category.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
                <button
                  onClick={() => handleDelete(category.id)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-2">
                <div>
                  <span className="text-sm text-gray-600">Sub-categories: </span>
                  <span className="text-sm font-medium">{category.subCategories.join(', ') || 'None'}</span>
                </div>
                <div className="flex space-x-4">
                  <span className={`text-sm px-2 py-1 rounded ${category.status === 'allowed' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {category.status === 'allowed' ? 'Allowed' : 'Blocked'}
                  </span>
                  {category.receiptMandatory && (
                    <span className="text-sm px-2 py-1 rounded bg-blue-100 text-blue-800">Receipt Required</span>
                  )}
                  {category.taxApplicable && (
                    <span className="text-sm px-2 py-1 rounded bg-purple-100 text-purple-800">Tax Applicable</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
