import React, { useState } from 'react';
import { 
  Layout, 
  ArrowUp, 
  ArrowDown, 
  Eye, 
  EyeOff, 
  Edit3, 
  Save, 
  X,
  RefreshCw,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { usePageSections } from '../../hooks/usePageSections';

const PageLayoutManagement: React.FC = () => {
  const { sections, isLoading, error, updateSectionOrder, toggleSectionVisibility, updateSectionTitle, updateSectionMeta } = usePageSections('homepage');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [editingType, setEditingType] = useState('');
  const [savingId, setSavingId] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState<string>('');

  const handleMoveUp = async (sectionId: string, currentOrder: number) => {
    const targetSection = sections.find(s => s.sort_order === currentOrder - 1);
    if (!targetSection) return;

    setSavingId(sectionId);
    
    // Swap sort orders
    await updateSectionOrder(sectionId, currentOrder - 1);
    await updateSectionOrder(targetSection.id, currentOrder);
    
    setSavingId('');
    setSuccessMessage('Section moved up successfully');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleMoveDown = async (sectionId: string, currentOrder: number) => {
    const targetSection = sections.find(s => s.sort_order === currentOrder + 1);
    if (!targetSection) return;

    setSavingId(sectionId);
    
    // Swap sort orders
    await updateSectionOrder(sectionId, currentOrder + 1);
    await updateSectionOrder(targetSection.id, currentOrder);
    
    setSavingId('');
    setSuccessMessage('Section moved down successfully');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleToggleVisibility = async (sectionId: string, currentVisibility: boolean) => {
    setSavingId(sectionId);
    const success = await toggleSectionVisibility(sectionId, !currentVisibility);
    setSavingId('');
    
    if (success) {
      setSuccessMessage(`Section ${!currentVisibility ? 'shown' : 'hidden'} successfully`);
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const handleEditTitle = (section: any) => {
    setEditingId(section.id);
    setEditingTitle(section.section_title);
    setEditingType(section.section_type);
  };

  const handleSaveTitle = async () => {
    if (!editingId) return;
    setSavingId(editingId);
    const success = await updateSectionMeta(editingId, editingTitle, editingType);
    setSavingId('');
    if (success) {
      setEditingId(null);
      setEditingTitle('');
      setEditingType('');
      setSuccessMessage('Section updated successfully');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditingTitle('');
    setEditingType('');
  };

  const getSectionIcon = (sectionType: string) => {
    const icons = {
      'hero': '🎯',
      'class-schedule': '🕌',
      'about': 'ℹ️',
      'events': '📅',
      'team': '👥',
      'contact': '📞'
    };
    return icons[sectionType as keyof typeof icons] || '📄';
  };

  const getSectionDescription = (sectionType: string) => {
    const descriptions = {
      'hero': 'Main banner with slides and call-to-action buttons',
      'class-schedule': 'Today\'s class schedule display',
      'about': 'Mission, education, and community information cards',
      'events': 'Featured upcoming events showcase',
      'team': 'Team members and leadership information',
      'contact': 'Contact form and sports club information'
    };
    return descriptions[sectionType as keyof typeof descriptions] || 'Page section';
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin text-teal-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading page layout...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Page Layout Management</h1>
          <p className="text-gray-600 mt-2">Reorder and manage homepage sections</p>
        </div>
        <div className="flex items-center space-x-2">
          <Layout className="h-6 w-6 text-teal-600" />
          <span className="text-sm font-medium text-gray-700">Homepage Layout</span>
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

      {/* Sections List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Homepage Sections</h2>
          <p className="text-sm text-gray-600 mt-1">Drag sections to reorder or use the arrow buttons</p>
        </div>
        
        <div className="divide-y divide-gray-200">
          {sections.map((section, index) => (
            <div key={section.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {/* Move Controls */}
                  <div className="flex flex-col space-y-1">
                    <button
                      onClick={() => handleMoveUp(section.id, section.sort_order)}
                      disabled={index === 0 || savingId === section.id}
                      className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      title="Move up"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleMoveDown(section.id, section.sort_order)}
                      disabled={index === sections.length - 1 || savingId === section.id}
                      className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      title="Move down"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Section Info */}
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{getSectionIcon(section.section_type)}</div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-1">
                        {editingId === section.id ? (
                          <div className="flex items-center space-x-2">
                            <input
                              type="text"
                              value={editingTitle}
                              onChange={(e) => setEditingTitle(e.target.value)}
                              className="text-lg font-semibold text-gray-900 border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-teal-500"
                              onKeyPress={(e) => e.key === 'Enter' && handleSaveTitle()}
                              placeholder="Section name"
                            />
                            <input
                              type="text"
                              value={editingType}
                              onChange={(e) => setEditingType(e.target.value)}
                              className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                              onKeyPress={(e) => e.key === 'Enter' && handleSaveTitle()}
                              placeholder="Section tag (e.g. class-schedule)"
                            />
                            <button
                              onClick={handleSaveTitle}
                              disabled={savingId === section.id}
                              className="p-1 text-green-600 hover:text-green-700 transition-colors"
                              title="Save"
                            >
                              <Save className="h-4 w-4" />
                            </button>
                            <button
                              onClick={handleCancelEdit}
                              className="p-1 text-gray-600 hover:text-gray-700 transition-colors"
                              title="Cancel"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        ) : (
                          <>
                            <h3 className="text-lg font-semibold text-gray-900">{section.section_title}</h3>
                            <button
                              onClick={() => handleEditTitle(section)}
                              className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                              title="Edit title"
                            >
                              <Edit3 className="h-4 w-4" />
                            </button>
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {section.section_type}
                            </span>
                          </>
                        )}
                        
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          Order: {section.sort_order}
                        </span>
                      </div>
                      
                      <p className="text-sm text-gray-600">{getSectionDescription(section.section_type)}</p>
                    </div>
                  </div>
                </div>

                {/* Action Controls */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleToggleVisibility(section.id, section.is_active)}
                    disabled={savingId === section.id}
                    className={`p-2 rounded-lg transition-colors ${
                      section.is_active
                        ? 'text-green-600 hover:text-green-700 hover:bg-green-50'
                        : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
                    }`}
                    title={section.is_active ? 'Hide section' : 'Show section'}
                  >
                    {savingId === section.id ? (
                      <RefreshCw className="h-5 w-5 animate-spin" />
                    ) : section.is_active ? (
                      <Eye className="h-5 w-5" />
                    ) : (
                      <EyeOff className="h-5 w-5" />
                    )}
                  </button>
                  
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    section.is_active
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {section.is_active ? 'Visible' : 'Hidden'}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Instructions */}
      <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
        <h3 className="text-lg font-semibold text-blue-800 mb-2">How to Use</h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Use the ↑ ↓ arrows to move sections up or down</li>
          <li>• Click the eye icon to show/hide sections on the homepage</li>
          <li>• Click the edit icon next to section titles to rename them</li>
          <li>• Changes are applied immediately and visible on the frontend</li>
          <li>• Hidden sections won't appear on the homepage but can be re-enabled anytime</li>
        </ul>
      </div>
    </div>
  );
};

export default PageLayoutManagement;