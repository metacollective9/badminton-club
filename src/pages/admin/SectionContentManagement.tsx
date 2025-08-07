import React, { useState } from 'react';
import { 
  Save, 
  RefreshCw, 
  AlertCircle, 
  CheckCircle, 
  Edit3,
  FileText,
  X
} from 'lucide-react';
import { useContentData } from '../../hooks/useContentData';

const SectionContentManagement: React.FC = () => {
  const { contentSections, isLoading, error, updateContentSection } = useContentData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingContent, setEditingContent] = useState('');
  const [savingId, setSavingId] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState<string>('');

  // Group content sections by page and section
  const groupedSections = contentSections.reduce((acc, section) => {
    const key = `${section.page}_${section.section}`;
    if (!acc[key]) {
      acc[key] = {
        page: section.page,
        section: section.section,
        items: []
      };
    }
    acc[key].items.push(section);
    return acc;
  }, {} as Record<string, { page: string; section: string; items: any[] }>);

  const handleEdit = (section: any) => {
    setEditingId(section.id);
    setEditingContent(section.content || '');
  };

  const handleSave = async () => {
    if (!editingId) return;

    setSavingId(editingId);
    
    try {
      const success = await updateContentSection(editingId, {
        content: editingContent
      });

      if (success) {
        setSuccessMessage('Content updated successfully');
        setEditingId(null);
        setEditingContent('');
        setTimeout(() => setSuccessMessage(''), 3000);
      }
    } finally {
      setSavingId('');
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditingContent('');
  };

  const getSectionDisplayName = (page: string, section: string) => {
    const names = {
      'homepage_about': 'About Section',
      'homepage_events': 'Events Section',
      'homepage_team': 'Team Section',
      'homepage_contact': 'Contact Section',
      'homepage_hero': 'Hero Section',
      'homepage_class-times': 'Classes Section'
    };
    return names[`${page}_${section}` as keyof typeof names] || `${section} Section`;
  };

  const getContentTypeLabel = (key: string) => {
    const labels = {
      'main_title': 'Main Title',
      'subtitle': 'Subtitle/Description',
      'title': 'Title',
      'description': 'Description'
    };
    return labels[key as keyof typeof labels] || key;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin text-teal-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading section content...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Section Content Management</h1>
          <p className="text-gray-600 mt-2">Edit titles, descriptions, and text content for website sections</p>
        </div>
        <div className="flex items-center space-x-2">
          <FileText className="h-6 w-6 text-teal-600" />
          <span className="text-sm font-medium text-gray-700">Content Editor</span>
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

      {/* Content Sections */}
      <div className="space-y-6">
        {Object.values(groupedSections).map((group) => (
          <div key={`${group.page}_${group.section}`} className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <h2 className="text-xl font-semibold text-gray-900 capitalize">
                {getSectionDisplayName(group.page, group.section)}
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Edit the text content that appears in this section
              </p>
            </div>
            
            <div className="divide-y divide-gray-200">
              {group.items.map((section) => (
                <div key={section.id} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {getContentTypeLabel(section.key)}
                      </h3>
                      <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full font-medium">
                        {section.key}
                      </span>
                      {!section.is_active && (
                        <span className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
                          Inactive
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {editingId === section.id ? (
                        <>
                          <button
                            onClick={handleSave}
                            disabled={savingId === section.id}
                            className="flex items-center space-x-2 bg-teal-600 hover:bg-teal-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                          >
                            {savingId === section.id ? (
                              <RefreshCw className="h-4 w-4 animate-spin" />
                            ) : (
                              <Save className="h-4 w-4" />
                            )}
                            <span>{savingId === section.id ? 'Saving...' : 'Save'}</span>
                          </button>
                          <button
                            onClick={handleCancel}
                            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                            title="Cancel editing"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => handleEdit(section)}
                          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                          title="Edit content"
                        >
                          <Edit3 className="h-4 w-4" />
                          <span>Edit</span>
                        </button>
                      )}
                    </div>
                  </div>
                  
                  {editingId === section.id ? (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Content
                      </label>
                      <textarea
                        value={editingContent}
                        onChange={(e) => setEditingContent(e.target.value)}
                        rows={section.key.includes('title') ? 2 : 4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
                        placeholder="Enter content..."
                      />
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="bg-gray-50 rounded-lg p-4 border">
                        <p className="text-gray-900 whitespace-pre-wrap">
                          {section.content || (
                            <span className="text-gray-500 italic">No content set</span>
                          )}
                        </p>
                      </div>
                      <div className="text-xs text-gray-500">
                        Last updated: {new Date(section.updated_at).toLocaleDateString()}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {Object.keys(groupedSections).length === 0 && (
        <div className="text-center py-12">
          <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">No Content Sections Found</h3>
          <p className="text-gray-500">Content sections will appear here once they are created in the database</p>
        </div>
      )}

      {/* Instructions */}
      <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
        <h3 className="text-lg font-semibold text-blue-800 mb-2">How to Use</h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Click the "Edit" button next to any content item to modify it</li>
          <li>• Click "Save" to apply your changes to the website</li>
          <li>• Click "Cancel" (X) to discard changes</li>
          <li>• Changes are applied immediately to the frontend when saved</li>
          <li>• Main titles are typically short headings for sections</li>
          <li>• Subtitles/descriptions are longer explanatory text</li>
        </ul>
      </div>
    </div>
  );
};

export default SectionContentManagement;