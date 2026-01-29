import { useState } from 'react'
import { Save, Plus, Trash2 } from 'lucide-react'

interface CorporateCard {
  id: string
  employeeName: string
  employeeId: string
  cardNumber: string
  limit: string
  categories: string[]
}

export default function CorporateCardSetup() {
  const [cards, setCards] = useState<CorporateCard[]>([
    {
      id: '1',
      employeeName: 'John Doe',
      employeeId: 'EMP001',
      cardNumber: '****1234',
      limit: '100000',
      categories: ['Travel', 'Food'],
    },
  ])

  const [newCard, setNewCard] = useState<CorporateCard>({
    id: '',
    employeeName: '',
    employeeId: '',
    cardNumber: '',
    limit: '',
    categories: [],
  })

  const availableCategories = ['Travel', 'Food', 'Hotel', 'Mobile', 'Fuel', 'Misc']

  const handleAddCard = () => {
    if (!newCard.employeeName || !newCard.employeeId || !newCard.cardNumber || !newCard.limit) return

    const card: CorporateCard = {
      ...newCard,
      id: Date.now().toString(),
    }

    setCards([...cards, card])
    setNewCard({
      id: '',
      employeeName: '',
      employeeId: '',
      cardNumber: '',
      limit: '',
      categories: [],
    })
  }

  const handleDelete = (id: string) => {
    setCards(cards.filter(c => c.id !== id))
  }

  const toggleCategory = (category: string) => {
    setNewCard(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Corporate Cards:', cards)
    alert('Corporate card setup saved successfully!')
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Corporate Card Setup</h1>
        <p className="text-gray-600">Assign cards to employees, set limits, and configure allowed categories</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Add New Corporate Card</h2>
          <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Employee Name *
                </label>
                <input
                  type="text"
                  value={newCard.employeeName}
                  onChange={(e) => setNewCard(prev => ({ ...prev, employeeName: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Employee ID *
                </label>
                <input
                  type="text"
                  value={newCard.employeeId}
                  onChange={(e) => setNewCard(prev => ({ ...prev, employeeId: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="EMP001"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Card Number *
                </label>
                <input
                  type="text"
                  value={newCard.cardNumber}
                  onChange={(e) => setNewCard(prev => ({ ...prev, cardNumber: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="****1234"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Card Limit (₹) *
                </label>
                <input
                  type="number"
                  value={newCard.limit}
                  onChange={(e) => setNewCard(prev => ({ ...prev, limit: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="100000"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Allowed Categories
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {availableCategories.map((category) => (
                  <label
                    key={category}
                    className="flex items-center space-x-2 p-2 border border-gray-300 rounded hover:bg-gray-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={newCard.categories.includes(category)}
                      onChange={() => toggleCategory(category)}
                      className="w-4 h-4 text-purple-600"
                    />
                    <span className="text-sm text-gray-700">{category}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddCard}
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add Corporate Card</span>
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Assigned Corporate Cards</h2>
        <div className="space-y-4">
          {cards.map((card) => (
            <div key={card.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-gray-900">{card.employeeName}</h3>
                  <p className="text-sm text-gray-600">{card.employeeId} • Card: {card.cardNumber}</p>
                  <p className="text-sm text-gray-600 mt-1">Limit: ₹{card.limit}</p>
                  <div className="mt-2">
                    <span className="text-sm text-gray-600">Allowed Categories: </span>
                    <span className="text-sm font-medium text-purple-600">
                      {card.categories.join(', ') || 'None'}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(card.id)}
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
          onClick={handleSubmit}
          className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Save className="w-5 h-5" />
          <span>Save Corporate Card Configuration</span>
        </button>
      </div>
    </div>
  )
}
