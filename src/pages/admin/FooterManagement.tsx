import React, { useState } from 'react';
import { 
  Save, 
  RefreshCw, 
  AlertCircle, 
  CheckCircle, 
  Plus, 
  Trash2, 
  Edit3,
  Link as LinkIcon,
  Facebook,
  Twitter,
  Instagram,
  Youtube
} from 'lucide-react';
import { useContentData } from '../../hooks/useContentData';

const FooterManagement: React.FC = () => {
  const { footerContent, isLoading, error, updateFooterContent, createFooterContent } = useContentData();
  const [editingSection, setEditingSection] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [savingId, setSavingId] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState<string>('');

  const iconMap = {
    Facebook,
    Twitter,
    Instagram,
    Youtube,
    LinkIcon
  };

  const footerSections = [
    {
      id: 'quick_links',
      title: 'Quick Links',
      description: 'Navigation links for the footer',
      type: 'links'
    },
    {
      id: 'services',
      title: 'Our Services',
      description: 'List of sports club services',
      type: 'links'
    },
    {
      id: 'social_links',
      title: 'Social Media',
      description: 'Social media links with icons',
      type: 'social'
    },
    {
      id: 'sports_club_info',
      title: 'Sports Club Information',
      description: 'Basic sports club information',
      type: 'info'
    }
  ];

  const handleEditSection = (sectionId: string) => {
    const section = footerContent.find(fc => fc.section === sectionId);
    const sectionConfig = footerSections.find(fs => fs.id === sectionId);
    
    if (section) {
      setEditingSection({
        ...section,
        type: sectionConfig?.type || 'links'
      });
    } else {
      // Create new section
      setEditingSection({
        id: '',
        section: sectionId,
        title: sectionConfig?.title || '',
        items: sectionConfig?.type === 'social' ? [] : 
               sectionConfig?.type === 'info' ? {} : [],
        type: sectionConfig?.type || 'links',
        is_active: true,
        sort_order: 0
      });
    }
    setIsModalOpen(true);
  };

  const handleSaveSection = async () => {
    if (!editingSection) return;

    setSavingId(editingSection.id || 'new');
    
    try {
      let success = false;
      
      if (editingSection.id) {
        // Update existing
        success = await updateFooterContent(editingSection.id, {
          title: editingSection.title,
          items: editingSection.items,
          is_active: editingSection.is_active
        });
      } else {
        // Create new
        success = await createFooterContent({
          section: editingSection.section,
          title: editingSection.title,
          items: editingSection.items,
          is_active: editingSection.is_active,
          sort_order: editingSection.sort_order
        });
      }

      if (success) {
        setSuccessMessage(`${editingSection.title} updated successfully`);
        setIsModalOpen(false);
        setEditingSection(null);
        setTimeout(() => setSuccessMessage(''), 3000);
      }
    } finally {
      setSavingId('');
    }
  };

  const addItem = () => {
    if (!editingSection) return;
    
    const newItem = editingSection.type === 'social' 
      ? { name: '', href: '', icon: 'Facebook' }
      : { name: '', href: '' };
    
    setEditingSection({
      ...editingSection,
      items: [...(editingSection.items || []), newItem]
    });
  };

  const updateItem = (index: number, field: string, value: string) => {
    if (!editingSection) return;
    
    const updatedItems = [...(editingSection.items || [])];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    
    setEditingSection({
      ...editingSection,
      items: updatedItems
    });
  };

  const removeItem = (index: number) => {
    if (!editingSection) return;
    
    const updatedItems = [...(editingSection.items || [])];
    updatedItems.splice(index, 1);
    
    setEditingSection({
      ...editingSection,
      items: updatedItems
    });
  };

  const updateInfoField = (field: string, value: string) => {
    if (!editingSection) return;
    
    setEditingSection({
      ...editingSection,
      items: {
        ...editingSection.items,
        [field]: value
      }
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin text-teal-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading footer content...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Footer Management</h1>
          <p className="text-gray-600 mt-2">Manage footer sections, links, and content</p>
        </div>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center">
          <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
          <p className="text-green-700">{successMessage}</p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center">
          <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {/* Footer Sections */}
      <div className="grid md:grid-cols-2 gap-6">
        {footerSections.map((sectionConfig) => {
          const section = footerContent.find(fc => fc.section === sectionConfig.id);
          
          return (
            <div key={sectionConfig.id} className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{sectionConfig.title}</h3>
                    <p className="text-sm text-gray-600">{sectionConfig.description}</p>
                  </div>
                  <button
                    onClick={() => handleEditSection(sectionConfig.id)}
                    className="flex items-center space-x-2 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    <Edit3 className="h-4 w-4" />
                    <span>{section ? 'Edit' : 'Create'}</span>
                  </button>
                </div>

                {section ? (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700">Current Content:</p>
                    {sectionConfig.type === 'info' ? (
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-sm text-gray-600">
                          {section.items?.description || 'No description set'}
                        </p>
                      </div>
                    ) : (
                      <div className="bg-gray-50 p-3 rounded-lg max-h-32 overflow-y-auto">
                        {Array.isArray(section.items) && section.items.length > 0 ? (
                          <ul className="space-y-1">
                            {section.items.slice(0, 5).map((item: any, index: number) => (
                              <li key={index} className="text-sm text-gray-600 flex items-center">
                                {sectionConfig.type === 'social' && item.icon && (
                                  <span className="mr-2">
                                    {React.createElement(iconMap[item.icon as keyof typeof iconMap] || LinkIcon, { className: "h-3 w-3" })}
                                  </span>
                                )}
                                <span>{item.name}</span>
                              </li>
                            ))}
                            {section.items.length > 5 && (
                              <li className="text-xs text-gray-500">
                                +{section.items.length - 5} more items
                              </li>
                            )}
                          </ul>
                        ) : (
                          <p className="text-sm text-gray-500">No items configured</p>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="bg-gray-50 p-4 rounded-lg text-center">
                    <p className="text-sm text-gray-500">Section not configured</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit Modal */}
      {isModalOpen && editingSection && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">
                Edit {editingSection.title}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-gray-600 hover:text-gray-900 rounded-lg transition-colors"
              >
                <Edit3 className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Section Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Section Title</label>
                <input
                  type="text"
                  value={editingSection.title}
                  onChange={(e) => setEditingSection({ ...editingSection, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="Section title"
                />
              </div>

              {/* Content based on type */}
              {editingSection.type === 'info' ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                      value={editingSection.items?.description || ''}
                      onChange={(e) => updateInfoField('description', e.target.value)}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
                      placeholder="Sports club description"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="block text-sm font-medium text-gray-700">Items</label>
                    <button
                      onClick={addItem}
                      className="flex items-center space-x-2 bg-teal-600 hover:bg-teal-700 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Add Item</span>
                    </button>
                  </div>

                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {(editingSection.items || []).map((item: any, index: number) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <div className="flex-1 grid grid-cols-2 gap-3">
                          <input
                            type="text"
                            value={item.name || ''}
                            onChange={(e) => updateItem(index, 'name', e.target.value)}
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                            placeholder="Name"
                          />
                          <input
                            type="text"
                            value={item.href || ''}
                            onChange={(e) => updateItem(index, 'href', e.target.value)}
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                            placeholder="URL"
                          />
                        </div>
                        
                        {editingSection.type === 'social' && (
                          <select
                            value={item.icon || 'Facebook'}
                            onChange={(e) => updateItem(index, 'icon', e.target.value)}
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                          >
                            <option value="Facebook">Facebook</option>
                            <option value="Twitter">Twitter</option>
                            <option value="Instagram">Instagram</option>
                            <option value="Youtube">YouTube</option>
                          </select>
                        )}
                        
                        <button
                          onClick={() => removeItem(index)}
                          className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Active Toggle */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="is_active"
                  checked={editingSection.is_active}
                  onChange={(e) => setEditingSection({ ...editingSection, is_active: e.target.checked })}
                  className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                />
                <label htmlFor="is_active" className="ml-2 block text-sm text-gray-700">
                  Section is active and visible
                </label>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-4 p-6 border-t border-gray-200">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-2 text-gray-700 hover:text-gray-900 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveSection}
                disabled={savingId !== ''}
                className="flex items-center space-x-2 bg-teal-600 hover:bg-teal-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
              >
                {savingId !== '' ? (
                  <RefreshCw className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                <span>{savingId !== '' ? 'Saving...' : 'Save Section'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FooterManagement;