import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X, Mail, Phone, MapPin } from 'lucide-react';
import { useContentData } from '../../hooks/useContentData';
import type { ContactInfo as ContactInfoType } from '../../hooks/useContentDataJSON';
import { LucideIconPicker } from '../../components/ImagePicker';

interface ContactInfo {
  id: string;
  key: string;
  title: string | null;
  value: string | null;
  link: string | null;
  icon_name: string | null;
  description: string | null;
  additional_data: any;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

const ContactInfoManagement: React.FC = () => {
  const { contactInfo, createContactInfo, updateContactInfo, deleteContactInfo, isLoading } = useContentData();
  const [editingContact, setEditingContact] = useState<ContactInfoType | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const emptyContact: Omit<ContactInfoType, 'id'> = {
    key: '',
    title: '',
    value: '',
    link: '',
    icon_name: '',
    description: '',
    additional_data: {},
    is_active: true,
    sort_order: 0
  };

  const handleSave = async (contactData: Omit<ContactInfoType, 'id'>) => {
    // Convert nulls to empty strings for all string fields and fill in all required fields
    const cleanData = {
      ...emptyContact,
      ...contactData,
      title: contactData.title || '',
      value: contactData.value || '',
      link: contactData.link || '',
      icon_name: contactData.icon_name || '',
      description: contactData.description || '',
      additional_data: contactData.additional_data || {},
      key: contactData.key || '',
      is_active: typeof contactData.is_active === 'boolean' ? contactData.is_active : true,
      sort_order: contactData.sort_order ?? 0,
    };
    try {
      if (editingContact && editingContact.id) {
        await updateContactInfo(editingContact.id, cleanData);
      } else {
        await createContactInfo(cleanData);
      }
      setEditingContact(null);
      setIsCreating(false);
    } catch (error) {
      console.error('Error saving contact info:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this contact info?')) return;
    try {
      await deleteContactInfo(id);
    } catch (error) {
      console.error('Error deleting contact info:', error);
    }
  };

  const toggleActive = async (contact: ContactInfoType) => {
    try {
      await updateContactInfo(contact.id, { is_active: !contact.is_active });
    } catch (error) {
      console.error('Error toggling contact status:', error);
    }
  };

  const getIconComponent = (iconName: string | null) => {
    switch (iconName) {
      case 'mail':
        return <Mail className="h-4 w-4" />;
      case 'phone':
        return <Phone className="h-4 w-4" />;
      case 'map-pin':
        return <MapPin className="h-4 w-4" />;
      default:
        return <Mail className="h-4 w-4" />;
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
          <h2 className="text-2xl font-bold text-gray-900">Contact Info Management</h2>
          <p className="text-gray-600">Manage your contact information and details</p>
        </div>
        <button
          onClick={() => setIsCreating(true)}
          className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Contact Info</span>
        </button>
      </div>

      {(isCreating || editingContact) && (
        <ContactForm
          contact={editingContact ? {
            ...emptyContact,
            ...editingContact,
            title: editingContact.title || '',
            value: editingContact.value || '',
            link: editingContact.link || '',
            icon_name: editingContact.icon_name || '',
            description: editingContact.description || '',
            additional_data: editingContact.additional_data || {},
            key: editingContact.key || '',
            is_active: typeof editingContact.is_active === 'boolean' ? editingContact.is_active : true,
            sort_order: editingContact.sort_order ?? 0,
          } : emptyContact}
          onSave={handleSave}
          onCancel={() => {
            setEditingContact(null);
            setIsCreating(false);
          }}
        />
      )}

      <div className="grid gap-4">
        {contactInfo.map((contact) => {
          const safeContact = {
            ...emptyContact,
            ...contact,
            title: contact.title || '',
            value: contact.value || '',
            link: contact.link || '',
            icon_name: contact.icon_name || '',
            description: contact.description || '',
            additional_data: contact.additional_data || {},
            key: contact.key || '',
            is_active: typeof contact.is_active === 'boolean' ? contact.is_active : true,
            sort_order: contact.sort_order ?? 0,
          };
          return (
            <div
              key={safeContact.id}
              className={`bg-white border rounded-lg p-6 ${
                safeContact.is_active ? 'border-gray-200' : 'border-gray-300 bg-gray-50'
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    {safeContact.icon_name && getIconComponent(safeContact.icon_name)}
                    <h3 className="text-lg font-semibold text-gray-900">{safeContact.title}</h3>
                    <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                      {safeContact.key}
                    </span>
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        safeContact.is_active
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {safeContact.is_active ? 'Active' : 'Inactive'}
                    </span>
                    <span className="px-2 py-1 text-xs bg-purple-100 text-purple-800 rounded-full">
                      Order: {safeContact.sort_order}
                    </span>
                  </div>
                  {safeContact.value && (
                    <p className="text-gray-600 mb-2 font-medium">{safeContact.value}</p>
                  )}
                  {safeContact.description && (
                    <p className="text-gray-500 text-sm mb-2">{safeContact.description}</p>
                  )}
                  {safeContact.link && (
                    <p className="text-blue-600 text-sm">Link: {safeContact.link}</p>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => toggleActive(safeContact)}
                    className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      safeContact.is_active
                        ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                        : 'bg-green-100 text-green-800 hover:bg-green-200'
                    }`}
                  >
                    {safeContact.is_active ? 'Deactivate' : 'Activate'}
                  </button>
                  <button
                    onClick={() => setEditingContact(safeContact)}
                    className="text-blue-600 hover:text-blue-800 p-2"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(safeContact.id)}
                    className="text-red-600 hover:text-red-800 p-2"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {contactInfo.length === 0 && (
        <div className="text-center py-12">
          <Mail className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No contact information</h3>
          <p className="text-gray-600 mb-4">Get started by adding your first contact info.</p>
          <button
            onClick={() => setIsCreating(true)}
            className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors"
          >
            Add First Contact Info
          </button>
        </div>
      )}
    </div>
  );
};

interface ContactFormProps {
  contact: Omit<ContactInfoType, 'id'>;
  onSave: (contact: Omit<ContactInfoType, 'id'>) => void;
  onCancel: () => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ contact, onSave, onCancel }) => {
  const [formData, setFormData] = useState(contact);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (field: keyof typeof formData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          {contact.key ? 'Edit Contact Info' : 'Create New Contact Info'}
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
              Key *
            </label>
            <input
              type="text"
              value={formData.key}
              onChange={(e) => handleChange('key', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="email, phone, address, etc."
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input
              type="text"
              value={formData.title || ''}
              onChange={(e) => handleChange('title', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="Email Address, Phone Number, etc."
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Value
          </label>
          <input
            type="text"
            value={formData.value || ''}
            onChange={(e) => handleChange('value', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            placeholder="contact@sportsclub.com, +1 (555) 123-4567, etc."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Link
          </label>
          <input
            type="text"
            value={formData.link || ''}
            onChange={(e) => handleChange('link', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            placeholder="mailto:contact@sportsclub.com, tel:+15551234567, etc."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            value={formData.description || ''}
            onChange={(e) => handleChange('description', e.target.value)}
            rows={2}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            placeholder="Additional information about this contact method"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Icon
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
            <span>Save Contact Info</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactInfoManagement;