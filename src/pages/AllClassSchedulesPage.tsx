import React, { useState, useMemo } from 'react';
import { useContentData } from '../hooks/useContentData';
import { Download, Search, ArrowLeft } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

function toCSV(rows: any[], columns: string[]): string {
  const header = columns.join(',');
  const csvRows = rows.map(row =>
    columns.map(col => `"${(row[col] ?? '').toString().replace(/"/g, '""')}"`).join(',')
  );
  return [header, ...csvRows].join('\n');
}

function downloadCSV(filename: string, csv: string) {
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  window.URL.revokeObjectURL(url);
}

const AllClassSchedulesPage: React.FC = () => {
  const { classSchedule, isLoading } = useContentData();
  const [search, setSearch] = useState('');

  const columns = [
    'date',
    'morning_yoga',
    'hiit',
    'cardio',
    'evening_stretch',
    'is_active'
  ];

  const filtered = useMemo(() => {
    if (!search) return classSchedule;
    const s = search.toLowerCase();
    return classSchedule.filter(
      entry =>
        entry.date.includes(s) ||
        entry.morning_yoga.toLowerCase().includes(s) ||
        entry.hiit.toLowerCase().includes(s) ||
        entry.cardio.toLowerCase().includes(s) ||
        entry.evening_stretch.toLowerCase().includes(s)
    );
  }, [classSchedule, search]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col">
      <Header />
      <main className="flex-1 max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center mb-8">
          <button
            onClick={() => window.location.href = '/'}
            className="flex items-center text-teal-600 hover:text-teal-800 font-medium mr-4"
          >
            <ArrowLeft className="h-5 w-5 mr-1" /> Back to Home
          </button>
          <h1 className="text-3xl font-bold text-gray-900 flex-1">All Class Schedules</h1>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-3 text-gray-400 h-5 w-5" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by date or class name..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => downloadCSV('class-schedule.csv', toCSV(filtered, columns))}
              className="flex items-center bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg font-medium"
            >
              <Download className="h-4 w-4 mr-2" /> Download CSV
            </button>
          </div>
        </div>
        <div className="overflow-x-auto bg-white rounded-xl shadow border">
          <table id="class-schedule-table" className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Morning Yoga</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">HIIT</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cardio</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Evening Stretch</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Active</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {isLoading ? (
                <tr><td colSpan={6} className="text-center py-8 text-gray-400">Loading...</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-8 text-gray-400">No class schedules found.</td></tr>
              ) : (
                filtered.map(entry => (
                  <tr key={entry.id}>
                    <td className="px-6 py-4 whitespace-nowrap">{entry.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{entry.morning_yoga}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{entry.hiit}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{entry.cardio}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{entry.evening_stretch}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{entry.is_active ? 'Yes' : 'No'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <p className="text-gray-400 text-xs mt-4">Download as CSV for offline use or printing.</p>
      </main>
      <Footer />
    </div>
  );
};

export default AllClassSchedulesPage; 