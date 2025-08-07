import React, { useState, useEffect } from 'react';
import { useContentData } from '../../hooks/useContentData';
import { Plus, Trash2, Edit3, Save } from 'lucide-react';

interface ClassScheduleEntry {
  id: string;
  date: string;
  morning_yoga: string;
  hiit: string;
  cardio: string;
  evening_stretch: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

const defaultForm: Omit<ClassScheduleEntry, 'id' | 'created_at' | 'updated_at'> = {
  date: '',
  morning_yoga: '',
  hiit: '',
  cardio: '',
  evening_stretch: '',
  is_active: true,
};

const ClassScheduleManagement: React.FC = () => {
  const { classSchedule, createClassScheduleEntry, updateClassScheduleEntry, deleteClassScheduleEntry, isLoading } = useContentData();
  const [form, setForm] = useState(defaultForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [entries, setEntries] = useState<ClassScheduleEntry[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setEntries(classSchedule || []);
  }, [classSchedule]);

  const handleInputChange = (field: keyof typeof defaultForm, value: string | boolean) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleEdit = (entry: ClassScheduleEntry) => {
    setForm({
      date: entry.date,
      morning_yoga: entry.morning_yoga,
      hiit: entry.hiit,
      cardio: entry.cardio,
      evening_stretch: entry.evening_stretch,
      is_active: entry.is_active,
    });
    setEditingId(entry.id);
  };

  const handleCancel = () => {
    setForm(defaultForm);
    setEditingId(null);
  };

  const handleCreate = async () => {
    setSaving(true);
    await createClassScheduleEntry(form);
    setForm(defaultForm);
    setSaving(false);
  };

  const handleUpdate = async () => {
    if (!editingId) return;
    setSaving(true);
    await updateClassScheduleEntry(editingId, form);
    setForm(defaultForm);
    setEditingId(null);
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    setSaving(true);
    await deleteClassScheduleEntry(id);
    setSaving(false);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Class Schedule Management</h2>
      {isLoading && <div className="text-gray-500 mb-4">Loading...</div>}
      <form className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-6">
        <input type="date" value={form.date} onChange={e => handleInputChange('date', e.target.value)} className="border rounded p-2" />
        <input type="text" placeholder="Morning Yoga" value={form.morning_yoga} onChange={e => handleInputChange('morning_yoga', e.target.value)} className="border rounded p-2" />
        <input type="text" placeholder="HIIT" value={form.hiit} onChange={e => handleInputChange('hiit', e.target.value)} className="border rounded p-2" />
        <input type="text" placeholder="Cardio" value={form.cardio} onChange={e => handleInputChange('cardio', e.target.value)} className="border rounded p-2" />
        <input type="text" placeholder="Evening Stretch" value={form.evening_stretch} onChange={e => handleInputChange('evening_stretch', e.target.value)} className="border rounded p-2" />
        <div className="flex space-x-2">
          {editingId ? (
            <>
              <button type="button" className="bg-green-600 text-white px-3 py-2 rounded flex items-center" onClick={handleUpdate} disabled={saving}><Save className="w-4 h-4 mr-1" />Save</button>
              <button type="button" className="bg-gray-400 text-white px-3 py-2 rounded" onClick={handleCancel} disabled={saving}>Cancel</button>
            </>
          ) : (
            <button type="button" className="bg-blue-600 text-white px-3 py-2 rounded flex items-center" onClick={handleCreate} disabled={saving}><Plus className="w-4 h-4 mr-1" />Add</button>
          )}
        </div>
      </form>
      <table className="min-w-full bg-white border rounded">
        <thead>
          <tr>
            <th className="border px-4 py-2">Date</th>
            <th className="border px-4 py-2">Morning Yoga</th>
            <th className="border px-4 py-2">HIIT</th>
            <th className="border px-4 py-2">Cardio</th>
            <th className="border px-4 py-2">Evening Stretch</th>
            <th className="border px-4 py-2">Active</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {entries.map(entry => (
            <tr key={entry.id}>
              <td className="border px-4 py-2">{entry.date}</td>
              <td className="border px-4 py-2">{entry.morning_yoga}</td>
              <td className="border px-4 py-2">{entry.hiit}</td>
              <td className="border px-4 py-2">{entry.cardio}</td>
              <td className="border px-4 py-2">{entry.evening_stretch}</td>
              <td className="border px-4 py-2">{entry.is_active ? 'Yes' : 'No'}</td>
              <td className="border px-4 py-2 flex space-x-2">
                <button className="text-blue-600" onClick={() => handleEdit(entry)} disabled={saving}><Edit3 className="w-4 h-4" /></button>
                <button className="text-red-600" onClick={() => handleDelete(entry.id)} disabled={saving}><Trash2 className="w-4 h-4" /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ClassScheduleManagement; 