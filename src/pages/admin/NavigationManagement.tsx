import React, { useState } from 'react';
import { 
  Save, 
  RefreshCw, 
  AlertCircle, 
  CheckCircle, 
  Plus, 
  Trash2, 
  Edit3,
  Menu,
  ExternalLink,
  Lock,
  Shield,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { useContentData } from '../../hooks/useContentData';
import { LucideIconPicker } from '../../components/ImagePicker';

const NavigationManagement: React.FC = () => {
  const { navigationItems, isLoading, error, updateNavigationItem, createNavigationItem, deleteNavigationItem } = useContentData();
  const [editingItem, setEditingItem] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [savingId, setSavingId] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState<string>('');

  const handleCreateItem = () => {
    setEditingItem({
      id: '',
      name: '',
      href: '',
      icon_name: '',
      is_external: false,
      requires_auth: false,
      admin_only: false,
      sort_order: navigationItems.length + 1,
      is_active: true
    });
    setIsModalOpen(true);
  };

  const handleEditItem = (item: any) => {
    setEditingItem({ ...item });
    setIsModalOpen(true);
  };

  const handleDeleteItem = async (itemId: string) => {
    if (!confirm('Are you sure you want to delete this navigation item?')) return;

    setSavingId(itemId);
    try {
      const success = await deleteNavigationItem(itemId);
      if (success) {
        setSuccessMessage('Navigation item deleted successfully');
        setTimeout(() => setSuccessMessage(''), 3000);
      }
    } finally {
      setSavingId('');
    }
  };

  const handleSaveItem = async () => {
    if (!editingItem) return;

    setSavingId(editingItem.id || 'new');
    
    try {
      let success = false;
      
      if (editingItem.id) {
        // Update existing
        success = await updateNavigationItem(editingItem.id, {
          name: editingItem.name,
          href: editingItem.href,
          icon_name: editingItem.icon_name,
          is_external: editingItem.is_external,
          requires_auth: editingItem.requires_auth,
          admin_only: editingItem.admin_only,
          sort_order: editingItem.sort_order,
          is_active: editingItem.is_active
        });
      } else {
        // Create new
        success = await createNavigationItem({
          name: editingItem.name,
          href: editingItem.href,
          icon_name: editingItem.icon_name,
          is_external: editingItem.is_external,
          requires_auth: editingItem.requires_auth,
          admin_only: editingItem.admin_only,
          sort_order: editingItem.sort_order,
          is_active: editingItem.is_active
        });
      }

      if (success) {
        setSuccessMessage(`Navigation item ${editingItem.id ? 'updated' : 'created'} successfully`);
        setIsModalOpen(false);
        setEditingItem(null);
        setTimeout(() => setSuccessMessage(''), 3000);
      }
    } finally {
      setSavingId('');
    }
  };

  const handleMoveItem = async (itemId: string, direction: 'up' | 'down') => {
    const currentItem = navigationItems.find(item => item.id === itemId);
    if (!currentItem) return;

    const sortedItems = [...navigationItems].sort((a, b) => a.sort_order - b.sort_order);
    const currentIndex = sortedItems.findIndex(item => item.id === itemId);
    
    if (direction === 'up' && currentIndex > 0) {
      const targetItem = sortedItems[currentIndex - 1];
      await updateNavigationItem(currentItem.id, { sort_order: targetItem.sort_order });
      await updateNavigationItem(targetItem.id, { sort_order: currentItem.sort_order });
    } else if (direction === 'down' && currentIndex < sortedItems.length - 1) {
      const targetItem = sortedItems[currentIndex + 1];
      await updateNavigationItem(currentItem.id, { sort_order: targetItem.sort_order });
      await updateNavigationItem(targetItem.id, { sort_order: currentItem.sort_order });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin text-teal-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading navigation items...</p>
        </div>
      </div>
    );
  }

  const sortedItems = [...navigationItems].sort((a, b) => a.sort_order - b.sort_order);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Navigation Management</h1>
          <p className="text-gray-600 mt-2">Manage website navigation menu items and their order</p>
        </div>
        <button
          onClick={handleCreateItem}
          className="flex items-center space-x-2 bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>Add Navigation Item</span>
        </button>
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

      {/* Navigation Items List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Navigation Items</h2>
          <p className="text-sm text-gray-600 mt-1">Drag to reorder or use the arrow buttons</p>
        </div>
        <div className="divide-y divide-gray-200">
          {sortedItems.map((item, index) => (
            <div key={item.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex flex-col space-y-1">
                    <button
                      onClick={() => handleMoveItem(item.id, 'up')}
                      disabled={index === 0}
                      className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <ArrowUp className="h-3 w-3" />
                    </button>
                    <button
                      onClick={() => handleMoveItem(item.id, 'down')}
                      disabled={index === sortedItems.length - 1}
                      className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <ArrowDown className="h-3 w-3" />
                    </button>
                  </div>
                  
                  <div className="bg-gray-100 p-2 rounded-lg">
                    <Menu className="h-5 w-5 text-gray-600" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                      <div className="flex items-center space-x-2">
                        {item.is_external && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            <ExternalLink className="h-3 w-3 mr-1" />
                            External
                          </span>
                        )}
                        {item.requires_auth && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                            <Lock className="h-3 w-3 mr-1" />
                            Auth Required
                          </span>
                        )}
                        {item.admin_only && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            <Shield className="h-3 w-3 mr-1" />
                            Admin Only
                          </span>
                        )}
                        {!item.is_active && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            Inactive
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>URL: {item.href}</span>
                      <span>Order: {item.sort_order}</span>
                      {item.icon_name && <span>Icon: {item.icon_name}</span>}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleEditItem(item)}
                    className="p-2 text-gray-600 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteItem(item.id)}
                    disabled={savingId === item.id}
                    className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                  >
                    {savingId === item.id ? (
                      <RefreshCw className="h-4 w-4 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          {sortedItems.length === 0 && (
            <div className="text-center py-12">
              <Menu className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">No Navigation Items</h3>
              <p className="text-gray-500">Create your first navigation item to get started</p>
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {isModalOpen && editingItem && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">
                {editingItem.id ? 'Edit Navigation Item' : 'Create Navigation Item'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-gray-600 hover:text-gray-900 rounded-lg transition-colors"
              >
                <Edit3 className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                <input
                  type="text"
                  value={editingItem.name}
                  onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="Navigation item name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">URL/Href *</label>
                <input
                  type="text"
                  value={editingItem.href}
                  onChange={(e) => setEditingItem({ ...editingItem, href: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="/#home, /events, https://example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Icon Name (optional)</label>
                <LucideIconPicker
                  value={editingItem.icon_name || ''}
                  onChange={val => setEditingItem({ ...editingItem, icon_name: val })}
                  label={undefined}
                  placeholder="Search icons..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sort Order</label>
                <input
                  type="number"
                  value={editingItem.sort_order}
                  onChange={(e) => setEditingItem({ ...editingItem, sort_order: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="1"
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="is_external"
                    checked={editingItem.is_external}
                    onChange={(e) => setEditingItem({ ...editingItem, is_external: e.target.checked })}
                    className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                  />
                  <label htmlFor="is_external" className="ml-2 block text-sm text-gray-700">
                    External link (opens in new tab)
                  </label>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="requires_auth"
                    checked={editingItem.requires_auth}
                    onChange={(e) => setEditingItem({ ...editingItem, requires_auth: e.target.checked })}
                    className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                  />
                  <label htmlFor="requires_auth" className="ml-2 block text-sm text-gray-700">
                    Requires authentication
                  </label>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="admin_only"
                    checked={editingItem.admin_only}
                    onChange={(e) => setEditingItem({ ...editingItem, admin_only: e.target.checked })}
                    className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                  />
                  <label htmlFor="admin_only" className="ml-2 block text-sm text-gray-700">
                    Admin only
                  </label>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="is_active"
                    checked={editingItem.is_active}
                    onChange={(e) => setEditingItem({ ...editingItem, is_active: e.target.checked })}
                    className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                  />
                  <label htmlFor="is_active" className="ml-2 block text-sm text-gray-700">
                    Item is active and visible
                  </label>
                </div>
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
                onClick={handleSaveItem}
                disabled={savingId !== '' || !editingItem.name || !editingItem.href}
                className="flex items-center space-x-2 bg-teal-600 hover:bg-teal-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
              >
                {savingId !== '' ? (
                  <RefreshCw className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                <span>{savingId !== '' ? 'Saving...' : 'Save Item'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavigationManagement;