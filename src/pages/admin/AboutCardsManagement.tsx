import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X, Heart } from 'lucide-react';
import { useContentData } from '../../hooks/useContentData';
import type { AboutCard as AboutCardType } from '../../hooks/useContentDataJSON';
import ImagePicker from '../../components/ImagePicker';
import { LucideIconPicker } from '../../components/ImagePicker';

interface AboutCard {
  id: string;
  title: string;
  description: string;
  icon_emoji: string | null;
  icon_name: string | null;
  gradient_from: string;
  gradient_to: string;
  icon_bg_color: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  image_url?: string;
}

const AboutCardsManagement: React.FC = () => {
  const { aboutCards, createAboutCard, updateAboutCard, isLoading, error } = useContentData();
  const [editingCard, setEditingCard] = useState<AboutCardType | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const emptyCard: Omit<AboutCardType, 'id' | 'created_at' | 'updated_at'> = {
    title: '',
    description: '',
    icon_emoji: '',
    icon_name: '',
    gradient_from: 'teal-50',
    gradient_to: 'blue-50',
    icon_bg_color: 'teal-100',
    sort_order: 0,
    is_active: true
  };

  const handleSave = async (cardData: Omit<AboutCardType, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      if (editingCard) {
        await updateAboutCard(editingCard.id, cardData);
      } else {
        await createAboutCard(cardData);
      }
      setEditingCard(null);
      setIsCreating(false);
    } catch (error) {
      console.error('Error saving about card:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this about card?')) return;
    try {
      if (typeof (useContentData() as any).deleteAboutCard === 'function') {
        await (useContentData() as any).deleteAboutCard(id);
      } else {
        // fallback: set is_active to false
        await updateAboutCard(id, { is_active: false });
      }
    } catch (error) {
      console.error('Error deleting about card:', error);
    }
  };

  const toggleActive = async (card: AboutCardType) => {
    try {
      await updateAboutCard(card.id, { is_active: !card.is_active });
    } catch (error) {
      console.error('Error toggling card status:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">About Cards Management</h2>
          <p className="text-gray-600">Manage the about section cards on your homepage</p>
        </div>
        <button
          onClick={() => setIsCreating(true)}
          className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Card</span>
        </button>
      </div>

      {(isCreating || editingCard) && (
        <CardForm
          card={editingCard || emptyCard}
          onSave={handleSave}
          onCancel={() => {
            setEditingCard(null);
            setIsCreating(false);
          }}
        />
      )}

      <div className="grid gap-4">
        {aboutCards.map((card) => (
          <div
            key={card.id}
            className={`bg-white border rounded-lg p-6 ${
              card.is_active ? 'border-gray-200' : 'border-gray-300 bg-gray-50'
            }`}
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="flex items-center space-x-2">
                    {card.image_url && (
                      <img src={card.image_url} alt="Card visual" className="h-8 w-8 rounded-full object-cover mr-2" />
                    )}
                    <h3 className="text-lg font-semibold text-gray-900">{card.title}</h3>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      card.is_active
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {card.is_active ? 'Active' : 'Inactive'}
                  </span>
                  <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                    Order: {card.sort_order}
                  </span>
                </div>
                <p className="text-gray-600 mb-3">{card.description}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>Gradient: {card.gradient_from} → {card.gradient_to}</span>
                  <span>Icon BG: {card.icon_bg_color}</span>
                  {card.icon_name && <span>Icon: {card.icon_name}</span>}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => toggleActive(card)}
                  className={`px-3 py-1 text-sm rounded-md transition-colors ${
                    card.is_active
                      ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                      : 'bg-green-100 text-green-800 hover:bg-green-200'
                  }`}
                >
                  {card.is_active ? 'Deactivate' : 'Activate'}
                </button>
                <button
                  onClick={() => setEditingCard(card)}
                  className="text-blue-600 hover:text-blue-800 p-2"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(card.id)}
                  className="text-red-600 hover:text-red-800 p-2"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {aboutCards.length === 0 && (
        <div className="text-center py-12">
          <Heart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No about cards</h3>
          <p className="text-gray-600 mb-4">Get started by creating your first about card.</p>
          <button
            onClick={() => setIsCreating(true)}
            className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors"
          >
            Add First Card
          </button>
        </div>
      )}
    </div>
  );
};

interface CardFormProps {
  card: Omit<AboutCardType, 'id' | 'created_at' | 'updated_at'>;
  onSave: (card: Omit<AboutCardType, 'id' | 'created_at' | 'updated_at'>) => void;
  onCancel: () => void;
}

const CardForm: React.FC<CardFormProps> = ({ card, onSave, onCancel }) => {
  const [formData, setFormData] = useState(card);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (field: keyof typeof formData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const colorOptions = [
    'teal-50', 'teal-100', 'teal-200',
    'blue-50', 'blue-100', 'blue-200',
    'green-50', 'green-100', 'green-200',
    'purple-50', 'purple-100', 'purple-200',
    'pink-50', 'pink-100', 'pink-200',
    'yellow-50', 'yellow-100', 'yellow-200',
    'red-50', 'red-100', 'red-200',
    'gray-50', 'gray-100', 'gray-200'
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          {card.title ? 'Edit About Card' : 'Create New About Card'}
        </h3>
        <button
          onClick={onCancel}
          className="text-gray-400 hover:text-gray-600"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              required
            />
          </div>
          <div>
            <ImagePicker
              value={formData.image_url || ''}
              onChange={val => handleChange('image_url', val)}
              label="Card Image"
              placeholder="Paste image URL or search Unsplash"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description *
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Gradient From
            </label>
            <select
              value={formData.gradient_from}
              onChange={(e) => handleChange('gradient_from', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              {colorOptions.map(color => (
                <option key={color} value={color}>{color}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Gradient To
            </label>
            <select
              value={formData.gradient_to}
              onChange={(e) => handleChange('gradient_to', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              {colorOptions.map(color => (
                <option key={color} value={color}>{color}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Icon Background
            </label>
            <select
              value={formData.icon_bg_color}
              onChange={(e) => handleChange('icon_bg_color', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              {colorOptions.map(color => (
                <option key={color} value={color}>{color}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Icon Name
            </label>
            <LucideIconPicker
              value={formData.icon_name || ''}
              onChange={val => handleChange('icon_name', val)}
              label={undefined}
              placeholder="Search icons..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Sort Order
            </label>
            <input
              type="number"
              value={formData.sort_order}
              onChange={(e) => handleChange('sort_order', parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              value={formData.is_active ? 'active' : 'inactive'}
              onChange={(e) => handleChange('is_active', e.target.value === 'active')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 transition-colors flex items-center space-x-2"
          >
            <Save className="h-4 w-4" />
            <span>Save Card</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default AboutCardsManagement;