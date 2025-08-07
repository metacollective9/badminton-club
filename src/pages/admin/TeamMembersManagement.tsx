import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X, Users, Mail, Phone } from 'lucide-react';
import { useContentData } from '../../hooks/useContentData';
import type { TeamMember as TeamMemberType } from '../../hooks/useContentDataJSON';
import ImagePicker from '../../components/ImagePicker';
import { LucideIconPicker } from '../../components/ImagePicker';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string | null;
  image_url: string | null;
  email: string | null;
  phone: string | null;
  icon_name: string | null;
  specialties: string[];
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

const TeamMembersManagement: React.FC = () => {
  const { teamMembers, createTeamMember, updateTeamMember, deleteTeamMember, isLoading } = useContentData();
  const [editingMember, setEditingMember] = useState<TeamMemberType | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const emptyMember: Omit<TeamMemberType, 'id'> = {
    name: '',
    role: '',
    bio: '',
    image_url: '',
    email: '',
    phone: '',
    icon_name: '',
    specialties: [],
    sort_order: 0,
    is_active: true
  };

  const handleSave = async (memberData: Omit<TeamMemberType, 'id'>) => {
    const cleanData = {
      ...memberData,
      bio: memberData.bio || '',
      image_url: memberData.image_url || '',
      email: memberData.email || '',
      phone: memberData.phone || '',
      icon_name: memberData.icon_name || '',
    };
    try {
      if (editingMember && editingMember.id) {
        await updateTeamMember(editingMember.id, cleanData);
      } else {
        await createTeamMember(cleanData);
      }
      setEditingMember(null);
      setIsCreating(false);
    } catch (error) {
      console.error('Error saving team member:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this team member?')) return;
    try {
      await deleteTeamMember(id);
    } catch (error) {
      console.error('Error deleting team member:', error);
    }
  };

  const toggleActive = async (member: TeamMemberType) => {
    try {
      await updateTeamMember(member.id, { is_active: !member.is_active });
    } catch (error) {
      console.error('Error toggling member status:', error);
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
          <h2 className="text-2xl font-bold text-gray-900">Team Members Management</h2>
          <p className="text-gray-600">Manage your team members and their information</p>
        </div>
        <button
          onClick={() => setIsCreating(true)}
          className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Member</span>
        </button>
      </div>

      {(isCreating || editingMember) && (
        <MemberForm
          member={editingMember ? {
            ...emptyMember,
            ...editingMember,
            bio: editingMember.bio || '',
            image_url: editingMember.image_url || '',
            email: editingMember.email || '',
            phone: editingMember.phone || '',
            icon_name: editingMember.icon_name || '',
            name: editingMember.name || '',
            role: editingMember.role || '',
            specialties: editingMember.specialties || [],
            sort_order: editingMember.sort_order ?? 0,
            is_active: typeof editingMember.is_active === 'boolean' ? editingMember.is_active : true,
          } : emptyMember}
          onSave={handleSave}
          onCancel={() => {
            setEditingMember(null);
            setIsCreating(false);
          }}
        />
      )}

      <div className="grid gap-4">
        {teamMembers.map((member) => (
          <div
            key={member.id}
            className={`bg-white border rounded-lg p-6 ${
              member.is_active ? 'border-gray-200' : 'border-gray-300 bg-gray-50'
            }`}
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                  <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                    {member.role}
                  </span>
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      member.is_active
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {member.is_active ? 'Active' : 'Inactive'}
                  </span>
                  <span className="px-2 py-1 text-xs bg-purple-100 text-purple-800 rounded-full">
                    Order: {member.sort_order}
                  </span>
                </div>
                {member.bio && (
                  <p className="text-gray-600 mb-3">{member.bio}</p>
                )}
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-2">
                  {member.email && (
                    <div className="flex items-center space-x-1">
                      <Mail className="h-4 w-4" />
                      <span>{member.email}</span>
                    </div>
                  )}
                  {member.phone && (
                    <div className="flex items-center space-x-1">
                      <Phone className="h-4 w-4" />
                      <span>{member.phone}</span>
                    </div>
                  )}
                </div>
                {member.specialties.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {member.specialties.map((specialty, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 text-xs bg-teal-100 text-teal-800 rounded-full"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => toggleActive(member)}
                  className={`px-3 py-1 text-sm rounded-md transition-colors ${
                    member.is_active
                      ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                      : 'bg-green-100 text-green-800 hover:bg-green-200'
                  }`}
                >
                  {member.is_active ? 'Deactivate' : 'Activate'}
                </button>
                <button
                  onClick={() => setEditingMember(member)}
                  className="text-blue-600 hover:text-blue-800 p-2"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(member.id)}
                  className="text-red-600 hover:text-red-800 p-2"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {teamMembers.length === 0 && (
        <div className="text-center py-12">
          <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No team members</h3>
          <p className="text-gray-600 mb-4">Get started by adding your first team member.</p>
          <button
            onClick={() => setIsCreating(true)}
            className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors"
          >
            Add First Member
          </button>
        </div>
      )}
    </div>
  );
};

interface MemberFormProps {
  member: Omit<TeamMemberType, 'id'>;
  onSave: (member: Omit<TeamMemberType, 'id'>) => void;
  onCancel: () => void;
}

const MemberForm: React.FC<MemberFormProps> = ({ member, onSave, onCancel }) => {
  const [formData, setFormData] = useState(member);
  const [specialtyInput, setSpecialtyInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (field: keyof typeof formData, value: string | number | boolean | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addSpecialty = (): void => {
    if (specialtyInput.trim() && !formData.specialties.includes(specialtyInput.trim())) {
      setFormData(prev => ({
        ...prev,
        specialties: [...prev.specialties, specialtyInput.trim()]
      }));
      setSpecialtyInput('');
    }
  };

  const removeSpecialty = (index: number): void => {
    setFormData(prev => ({
      ...prev,
      specialties: prev.specialties.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          {member.name ? 'Edit Team Member' : 'Create New Team Member'}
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
              Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role *
            </label>
            <input
              type="text"
              value={formData.role}
              onChange={(e) => handleChange('role', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Bio
          </label>
          <textarea
            value={formData.bio || ''}
            onChange={(e) => handleChange('bio', e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={formData.email || ''}
              onChange={(e) => handleChange('email', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone
            </label>
            <input
              type="tel"
              value={formData.phone || ''}
              onChange={(e) => handleChange('phone', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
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

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Specialties
          </label>
          <div className="flex space-x-2 mb-2">
            <input
              type="text"
              value={specialtyInput}
              onChange={(e) => setSpecialtyInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSpecialty())}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="Add a specialty"
            />
            <button
              type="button"
              onClick={addSpecialty}
              className="px-3 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 transition-colors"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.specialties.map((specialty: string, index: number) => (
              <span
                key={index}
                className="px-2 py-1 text-sm bg-teal-100 text-teal-800 rounded-full flex items-center space-x-1"
              >
                <span>{specialty}</span>
                <button
                  type="button"
                  onClick={() => removeSpecialty(index)}
                  className="text-teal-600 hover:text-teal-800"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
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
            <span>Save Member</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default TeamMembersManagement;