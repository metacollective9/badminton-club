import React, { useState } from 'react';
import { Settings, Save, Plus, Trash2, Edit3 } from 'lucide-react';
import { useContentData } from '../../hooks/useContentData';
import ImagePicker from '../../components/ImagePicker';

const isPrimitive = (val: any) => typeof val === 'string' || typeof val === 'number' || typeof val === 'boolean';

const SiteSettingsManagement: React.FC = () => {
  const { siteSettings, updateSiteSetting, updateSiteSettingFull, isLoading } = useContentData();
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState<any>('');
  const [editingType, setEditingType] = useState<string>('text');
  const [editingCategory, setEditingCategory] = useState<string>('general');
  const [editingDescription, setEditingDescription] = useState<string>('');
  const [newSetting, setNewSetting] = useState({ key: '', value: '', data_type: 'text', category: 'general', description: '' });
  const [showAddForm, setShowAddForm] = useState(false);
  const [saving, setSaving] = useState(false);

  // Only show active settings
  const activeSettings = siteSettings.filter((s: any) => s.is_active);

  // --- Site Logo Special Section ---
  const siteLogoSetting = siteSettings.find((s: any) => s.key === 'site_logo');
  const [logoValue, setLogoValue] = useState(siteLogoSetting?.value || '');
  const [logoSaving, setLogoSaving] = useState(false);

  const handleLogoSave = async () => {
    setLogoSaving(true);
    try {
      if (siteLogoSetting) {
        await updateSiteSettingFull('site_logo', logoValue, 'text', 'branding', 'Site logo image URL');
      } else {
        await updateSiteSetting('site_logo', logoValue);
      }
    } catch (e) {
      // handle error
    } finally {
      setLogoSaving(false);
    }
  };

  // Keep logoValue in sync if siteLogoSetting changes
  React.useEffect(() => {
    setLogoValue(siteLogoSetting?.value || '');
  }, [siteLogoSetting?.value]);

  const handleEdit = (setting: any) => {
    setEditingKey(setting.key);
    setEditingValue(setting.value);
    setEditingType(setting.data_type || 'text');
    setEditingCategory(setting.category || 'general');
    setEditingDescription(setting.description || '');
  };

  const handleSave = async (key: string) => {
    setSaving(true);
    try {
      // Use full update for robust editing
      await updateSiteSettingFull(key, editingValue, editingType, editingCategory, editingDescription);
      setEditingKey(null);
      setEditingValue('');
      setEditingType('text');
      setEditingCategory('general');
      setEditingDescription('');
    } catch (error) {
      console.error('Error updating setting:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleAdd = async () => {
    if (!newSetting.key.trim()) return;
    setSaving(true);
    try {
      // Only key and value can be set with current API
      await updateSiteSetting(newSetting.key, newSetting.value);
      setNewSetting({ key: '', value: '', data_type: 'text', category: 'general', description: '' });
      setShowAddForm(false);
    } catch (error) {
      console.error('Error adding setting:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (key: string) => {
    if (!confirm('Are you sure you want to delete this setting?')) return;
    setSaving(true);
    try {
      await updateSiteSetting(key, '');
    } catch (error) {
      console.error('Error deleting setting:', error);
    } finally {
      setSaving(false);
    }
  };

  if (isLoading) {
    return <div className="p-6">Loading site settings...</div>;
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Settings className="w-6 h-6" /> Site Settings
      </h2>
      {/* Site Logo Special Section */}
      <div className="mb-8 p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col md:flex-row items-center gap-6">
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-2">Site Logo</h3>
          <p className="text-gray-600 mb-2">This logo will appear in the header and footer. Recommended: transparent PNG, square or round.</p>
          <ImagePicker value={logoValue} onChange={setLogoValue} label="Logo URL" />
          <div className="flex gap-2 mt-2">
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 disabled:opacity-50"
              onClick={handleLogoSave}
              disabled={logoSaving || !logoValue}
            >
              Save Logo
            </button>
            {logoValue && (
              <button
                className="bg-red-600 text-white px-4 py-2 rounded flex items-center gap-2 disabled:opacity-50"
                onClick={() => { setLogoValue(''); handleLogoSave(); }}
                disabled={logoSaving}
              >
                Remove Logo
              </button>
            )}
          </div>
        </div>
        {logoValue && (
          <div className="flex-shrink-0">
            <img src={logoValue} alt="Logo Preview" className="h-24 w-24 object-contain rounded-full border" />
          </div>
        )}
      </div>
      <div className="mb-6">
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          <Plus className="w-4 h-4" /> Add New Setting
        </button>
      </div>
      {showAddForm && (
        <div className="mb-6 flex gap-2 items-center">
          <input
            type="text"
            placeholder="Key"
            value={newSetting.key}
            onChange={e => setNewSetting({ ...newSetting, key: e.target.value })}
            className="border rounded px-2 py-1"
          />
          {newSetting.data_type === 'color' ? (
            <input
              type="color"
              value={newSetting.value || '#000000'}
              onChange={e => setNewSetting({ ...newSetting, value: e.target.value })}
              className="border rounded px-2 py-1 w-16 h-10"
            />
          ) : (
            <input
              type="text"
              placeholder="Value"
              value={newSetting.value}
              onChange={e => setNewSetting({ ...newSetting, value: e.target.value })}
              className="border rounded px-2 py-1"
            />
          )}
          <select
            value={newSetting.data_type}
            onChange={e => setNewSetting({ ...newSetting, data_type: e.target.value })}
            className="border rounded px-2 py-1"
          >
            <option value="text">Text</option>
            <option value="color">Color</option>
            <option value="number">Number</option>
            <option value="boolean">Boolean</option>
            <option value="json">JSON</option>
          </select>
          <input
            type="text"
            placeholder="Category"
            value={newSetting.category}
            onChange={e => setNewSetting({ ...newSetting, category: e.target.value })}
            className="border rounded px-2 py-1"
          />
          <input
            type="text"
            placeholder="Description"
            value={newSetting.description}
            onChange={e => setNewSetting({ ...newSetting, description: e.target.value })}
            className="border rounded px-2 py-1"
          />
          <button
            className="bg-green-600 text-white px-3 py-1 rounded flex items-center gap-1"
            onClick={handleAdd}
            disabled={saving}
          >
            <Save className="w-4 h-4" /> Save
          </button>
        </div>
      )}
      <table className="min-w-full bg-white border rounded">
        <thead>
          <tr>
            <th className="border px-4 py-2">Key</th>
            <th className="border px-4 py-2">Value</th>
            <th className="border px-4 py-2">Type</th>
            <th className="border px-4 py-2">Category</th>
            <th className="border px-4 py-2">Description</th>
            <th className="border px-4 py-2 sticky right-0 bg-white z-10">Actions</th>
          </tr>
        </thead>
        <tbody>
          {activeSettings.map((setting: any) => (
            <tr key={setting.key}>
              <td className="border px-4 py-2 font-mono">{String(setting.key)}</td>
              <td className="border px-4 py-2">
                {editingKey === setting.key ? (
                  setting.key === 'site_logo' ? (
                    <ImagePicker value={editingValue} onChange={setEditingValue} label="Logo URL" />
                  ) : setting.key === 'site_title' ? (
                    <input
                      type="text"
                      value={String(editingValue)}
                      onChange={e => setEditingValue(e.target.value)}
                      className="border rounded px-2 py-1"
                    />
                  ) : editingType === 'color' ? (
                    <input
                      type="color"
                      value={editingValue || '#000000'}
                      onChange={e => setEditingValue(e.target.value)}
                      className="border rounded px-2 py-1 w-16 h-10"
                    />
                  ) : (
                    <input
                      type="text"
                      value={String(editingValue)}
                      onChange={e => setEditingValue(e.target.value)}
                      className="border rounded px-2 py-1"
                    />
                  )
                ) : (
                  isPrimitive(setting.value) ? (
                    setting.data_type === 'color' ? (
                      <span style={{ background: setting.value, padding: '0 12px', borderRadius: 4, color: '#222' }}>{String(setting.value)}</span>
                    ) : (
                      <span>{String(setting.value)}</span>
                    )
                  ) : (
                    <pre className="bg-gray-100 rounded p-2 text-xs overflow-x-auto max-w-xs">{JSON.stringify(setting.value, null, 2)}</pre>
                  )
                )}
              </td>
              <td className="border px-4 py-2">
                {editingKey === setting.key ? (
                  <select
                    value={editingType}
                    onChange={e => setEditingType(e.target.value)}
                    className="border rounded px-2 py-1"
                  >
                    <option value="text">Text</option>
                    <option value="color">Color</option>
                  </select>
                ) : (
                  <span>{setting.data_type || 'text'}</span>
                )}
              </td>
              <td className="border px-4 py-2">
                {editingKey === setting.key ? (
                  <input
                    type="text"
                    value={editingCategory}
                    onChange={e => setEditingCategory(e.target.value)}
                    className="border rounded px-2 py-1"
                  />
                ) : (
                  <span>{setting.category || 'general'}</span>
                )}
              </td>
              <td className="border px-4 py-2">
                {editingKey === setting.key ? (
                  <input
                    type="text"
                    value={editingDescription}
                    onChange={e => setEditingDescription(e.target.value)}
                    className="border rounded px-2 py-1"
                  />
                ) : (
                  <span>{setting.description || ''}</span>
                )}
              </td>
              <td className="border px-4 py-2 flex gap-2 sticky right-0 bg-white z-10">
                {editingKey === setting.key ? (
                  <button
                    className="bg-green-600 text-white px-2 py-1 rounded flex items-center gap-1"
                    onClick={() => handleSave(setting.key)}
                    disabled={saving}
                  >
                    <Save className="w-4 h-4" /> Save
                  </button>
                ) : (
                  <button
                    className="bg-blue-600 text-white px-2 py-1 rounded flex items-center gap-1"
                    onClick={() => handleEdit(setting)}
                  >
                    <Edit3 className="w-4 h-4" /> Edit
                  </button>
                )}
                <button
                  className="bg-red-600 text-white px-2 py-1 rounded flex items-center gap-1"
                  onClick={() => handleDelete(setting.key)}
                  disabled={saving}
                >
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SiteSettingsManagement;