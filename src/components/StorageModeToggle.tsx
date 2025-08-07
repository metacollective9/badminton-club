// Component to allow users to switch between storage modes
// This can be added to the admin dashboard

import React, { useState } from 'react';
import { Database, FileText, Download, Upload, Settings, AlertCircle, CheckCircle } from 'lucide-react';
import { STORAGE_CONFIG } from '../config/storage';
import { migrateFromDatabaseToJSON, initializeJSONWithDefaults } from '../utils/migrateToJSON';

const StorageModeToggle: React.FC = () => {
  const [migrationStatus, setMigrationStatus] = useState<'idle' | 'migrating' | 'success' | 'error'>('idle');
  const [migrationMessage, setMigrationMessage] = useState('');
  const [showMigrationDetails, setShowMigrationDetails] = useState(false);

  const handleMigrateToJSON = async () => {
    setMigrationStatus('migrating');
    setMigrationMessage('');
    
    try {
      const result = await migrateFromDatabaseToJSON();
      
      if (result.success) {
        setMigrationStatus('success');
        setMigrationMessage(result.message);
      } else {
        setMigrationStatus('error');
        setMigrationMessage(result.message);
      }
    } catch (error) {
      setMigrationStatus('error');
      setMigrationMessage(error instanceof Error ? error.message : 'Migration failed');
    }
  };

  const handleInitializeJSON = async () => {
    setMigrationStatus('migrating');
    setMigrationMessage('Initializing JSON storage with default data...');
    
    try {
      const success = await initializeJSONWithDefaults();
      
      if (success) {
        setMigrationStatus('success');
        setMigrationMessage('JSON storage initialized successfully with default data');
      } else {
        setMigrationStatus('error');
        setMigrationMessage('Failed to initialize JSON storage');
      }
    } catch (error) {
      setMigrationStatus('error');
      setMigrationMessage(error instanceof Error ? error.message : 'Initialization failed');
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-3 mb-6">
        <Settings className="h-6 w-6 text-teal-600" />
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Storage Configuration</h3>
          <p className="text-sm text-gray-600">Manage how your content is stored</p>
        </div>
      </div>

      {/* Current Storage Mode */}
      <div className="mb-6">
        <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
          {STORAGE_CONFIG.mode === 'database' ? (
            <Database className="h-5 w-5 text-blue-600" />
          ) : (
            <FileText className="h-5 w-5 text-green-600" />
          )}
          <div>
            <p className="font-medium text-gray-900">
              Current Mode: {STORAGE_CONFIG.mode === 'database' ? 'Database Storage' : 'JSON Storage'}
            </p>
            <p className="text-sm text-gray-600">
              {STORAGE_CONFIG.mode === 'database' 
                ? 'Content is stored in Supabase database tables'
                : 'Content is stored in JSON files on Supabase storage'
              }
            </p>
          </div>
        </div>
      </div>

      {/* Storage Mode Options */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className={`p-4 border-2 rounded-lg ${STORAGE_CONFIG.mode === 'database' ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}>
          <div className="flex items-center space-x-3 mb-3">
            <Database className="h-5 w-5 text-blue-600" />
            <h4 className="font-semibold text-gray-900">Database Storage</h4>
          </div>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Structured data in Supabase tables</li>
            <li>• Built-in relationships and constraints</li>
            <li>• Real-time subscriptions</li>
            <li>• Advanced querying capabilities</li>
            <li>• Row Level Security (RLS)</li>
          </ul>
        </div>

        <div className={`p-4 border-2 rounded-lg ${STORAGE_CONFIG.mode === 'json' ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}>
          <div className="flex items-center space-x-3 mb-3">
            <FileText className="h-5 w-5 text-green-600" />
            <h4 className="font-semibold text-gray-900">JSON Storage</h4>
          </div>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Simple JSON files in Supabase storage</li>
            <li>• Easy to backup and version control</li>
            <li>• Portable and human-readable</li>
            <li>• No database limits or costs</li>
            <li>• Git-friendly for content versioning</li>
          </ul>
        </div>
      </div>

      {/* Migration Tools */}
      <div className="border-t border-gray-200 pt-6">
        <h4 className="font-semibold text-gray-900 mb-4">Migration Tools</h4>
        
        <div className="space-y-4">
          {STORAGE_CONFIG.mode === 'database' && (
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Migrate to JSON Storage</p>
                <p className="text-sm text-gray-600">Export all database content to JSON files</p>
              </div>
              <button
                onClick={handleMigrateToJSON}
                disabled={migrationStatus === 'migrating'}
                className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>{migrationStatus === 'migrating' ? 'Migrating...' : 'Migrate to JSON'}</span>
              </button>
            </div>
          )}

          {STORAGE_CONFIG.mode === 'json' && (
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Initialize JSON Storage</p>
                <p className="text-sm text-gray-600">Set up JSON files with default content</p>
              </div>
              <button
                onClick={handleInitializeJSON}
                disabled={migrationStatus === 'migrating'}
                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <Upload className="h-4 w-4" />
                <span>{migrationStatus === 'migrating' ? 'Initializing...' : 'Initialize JSON'}</span>
              </button>
            </div>
          )}
        </div>

        {/* Migration Status */}
        {migrationStatus !== 'idle' && (
          <div className={`mt-4 p-4 rounded-lg ${
            migrationStatus === 'success' ? 'bg-green-50 border border-green-200' :
            migrationStatus === 'error' ? 'bg-red-50 border border-red-200' :
            'bg-blue-50 border border-blue-200'
          }`}>
            <div className="flex items-center space-x-2">
              {migrationStatus === 'success' && <CheckCircle className="h-5 w-5 text-green-600" />}
              {migrationStatus === 'error' && <AlertCircle className="h-5 w-5 text-red-600" />}
              {migrationStatus === 'migrating' && <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>}
              <p className={`font-medium ${
                migrationStatus === 'success' ? 'text-green-800' :
                migrationStatus === 'error' ? 'text-red-800' :
                'text-blue-800'
              }`}>
                {migrationMessage}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Instructions */}
      <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
        <h5 className="font-semibold text-amber-800 mb-2">How to Switch Storage Modes</h5>
        <ol className="text-sm text-amber-700 space-y-1 list-decimal list-inside">
          <li>Set the environment variable: <code className="bg-amber-100 px-1 rounded">VITE_STORAGE_MODE=json</code> or <code className="bg-amber-100 px-1 rounded">VITE_STORAGE_MODE=database</code></li>
          <li>Restart your development server</li>
          <li>Use migration tools above to transfer data if needed</li>
          <li>All existing functionality will work identically</li>
        </ol>
      </div>
    </div>
  );
};

export default StorageModeToggle;