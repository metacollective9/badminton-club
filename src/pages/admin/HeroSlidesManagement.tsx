import React, { useState } from 'react';
import { Plus, Edit, Trash2, Save, X, Image, ExternalLink } from 'lucide-react';
import ImagePicker from '../../components/ImagePicker';
import { LucideIconPicker } from '../../components/ImagePicker';
import { useContentData } from '../../hooks/useContentData';

const HeroSlidesManagement: React.FC = () => {
  const { heroSlides, createHeroSlide, updateHeroSlide, isLoading } = useContentData();
  const [editingSlide, setEditingSlide] = useState<any | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const emptySlide = {
    title: '',
    subtitle: '',
    description: '',
    image_url: '',
    primary_button_text: 'Learn More',
    primary_button_action: '',
    secondary_button_text: '',
    secondary_button_action: '',
    icon_name: '',
    sort_order: 0,
    is_active: true
  };

  const handleSave = async (slideData: any) => {
    if (editingSlide && editingSlide.id) {
      await updateHeroSlide(editingSlide.id, slideData);
    } else {
      await createHeroSlide(slideData);
    }
    setEditingSlide(null);
    setIsCreating(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this hero slide?')) return;
    await updateHeroSlide(id, { is_active: false });
  };

  const toggleActive = async (slide: any) => {
    await updateHeroSlide(slide.id, { is_active: !slide.is_active });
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
          <h2 className="text-2xl font-bold text-gray-900">Hero Slides Management</h2>
          <p className="text-gray-600">Manage the hero slider content on your homepage</p>
        </div>
        <button
          onClick={() => setIsCreating(true)}
          className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Slide</span>
        </button>
      </div>

      {(isCreating || editingSlide) && (
        <SlideForm
          slide={editingSlide || emptySlide}
          onSave={handleSave}
          onCancel={() => {
            setEditingSlide(null);
            setIsCreating(false);
          }}
        />
      )}

      <div className="grid gap-4">
        {heroSlides.map((slide: any) => (
          <div
            key={slide.id}
            className={`bg-white border rounded-lg p-6 ${
              slide.is_active ? 'border-gray-200' : 'border-gray-300 bg-gray-50'
            }`}
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{slide.title}</h3>
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      slide.is_active
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {slide.is_active ? 'Active' : 'Inactive'}
                  </span>
                  <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                    Order: {slide.sort_order}
                  </span>
                </div>
                {slide.subtitle && (
                  <p className="text-gray-600 mb-2">{slide.subtitle}</p>
                )}
                {slide.description && (
                  <p className="text-gray-500 text-sm mb-3">{slide.description}</p>
                )}
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  {slide.image_url && (
                    <div className="flex items-center space-x-1">
                      <Image className="h-4 w-4" />
                      <span>Has image</span>
                    </div>
                  )}
                  {slide.primary_button_text && (
                    <div className="flex items-center space-x-1">
                      <ExternalLink className="h-4 w-4" />
                      <span>Primary: {slide.primary_button_text}</span>
                    </div>
                  )}
                  {slide.secondary_button_text && (
                    <div className="flex items-center space-x-1">
                      <ExternalLink className="h-4 w-4" />
                      <span>Secondary: {slide.secondary_button_text}</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => toggleActive(slide)}
                  className={`px-3 py-1 text-sm rounded-md transition-colors ${
                    slide.is_active
                      ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                      : 'bg-green-100 text-green-800 hover:bg-green-200'
                  }`}
                >
                  {slide.is_active ? 'Deactivate' : 'Activate'}
                </button>
                <button
                  onClick={() => setEditingSlide(slide)}
                  className="text-blue-600 hover:text-blue-800 p-2"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(slide.id)}
                  className="text-red-600 hover:text-red-800 p-2"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {heroSlides.length === 0 && (
        <div className="text-center py-12">
          <Image className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No hero slides</h3>
          <p className="text-gray-600 mb-4">Get started by creating your first hero slide.</p>
          <button
            onClick={() => setIsCreating(true)}
            className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors"
          >
            Add First Slide
          </button>
        </div>
      )}
    </div>
  );
};

interface SlideFormProps {
  slide: any;
  onSave: (slide: any) => void;
  onCancel: () => void;
}

const SlideForm: React.FC<SlideFormProps> = ({ slide, onSave, onCancel }) => {
  const [formData, setFormData] = useState(slide);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (field: keyof typeof formData, value: any) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          {slide.title ? 'Edit Hero Slide' : 'Create New Hero Slide'}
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
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Subtitle
            </label>
            <input
              type="text"
              value={formData.subtitle || ''}
              onChange={(e) => handleChange('subtitle', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            value={formData.description || ''}
            onChange={(e) => handleChange('description', e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Image
          </label>
          <ImagePicker
            value={formData.image_url || ''}
            onChange={url => handleChange('image_url', url)}
            label={undefined}
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Primary Button Text
            </label>
            <input
              type="text"
              value={formData.primary_button_text || ''}
              onChange={(e) => handleChange('primary_button_text', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Primary Button Action
            </label>
            <input
              type="text"
              value={formData.primary_button_action || ''}
              onChange={(e) => handleChange('primary_button_action', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="/about or https://example.com"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Secondary Button Text
            </label>
            <input
              type="text"
              value={formData.secondary_button_text || ''}
              onChange={(e) => handleChange('secondary_button_text', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Secondary Button Action
            </label>
            <input
              type="text"
              value={formData.secondary_button_action || ''}
              onChange={(e) => handleChange('secondary_button_action', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="/contact or https://example.com"
            />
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
            <span>Save Slide</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default HeroSlidesManagement;