import React, { useState, useEffect } from 'react';
import { 
  Download, 
  Database, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  RefreshCw,
  ArrowRight,
  Copy,
  ExternalLink,
  AlertTriangle,
  Shield
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { migrateFromDatabaseToJSON, initializeJSONWithDefaults } from '../../utils/migrateToJSON';
import { STORAGE_CONFIG } from '../../config/storage';
import { jsonStorage } from '../../lib/jsonStorage';
import { supabase } from '../../lib/supabase';

interface MigrationStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  current: boolean;
}

const DataExportPage: React.FC = () => {
  const { user, logout } = useAuth();
  const [migrationStatus, setMigrationStatus] = useState<'idle' | 'migrating' | 'success' | 'error'>('idle');
  const [migrationResult, setMigrationResult] = useState<any>(null);
  const [showEnvInstructions, setShowEnvInstructions] = useState(false);
  const [bucketStatus, setBucketStatus] = useState<{ ready: boolean; error?: string }>({ ready: false });
  const [checkingBucket, setCheckingBucket] = useState(true);

  // Check bucket status on component mount
  useEffect(() => {
    const checkBucket = async () => {
      setCheckingBucket(true);
      try {
        const storageStatus = await jsonStorage.isStorageReady();
        setBucketStatus(storageStatus);
      } catch (error) {
        console.error('Error checking bucket:', error);
        setBucketStatus({ 
          ready: false, 
          error: `Error checking storage bucket: ${error instanceof Error ? error.message : 'Unknown error'}` 
        });
      } finally {
        setCheckingBucket(false);
      }
    };
    
    checkBucket();
  }, []);

  const handleMigration = async () => {
    setMigrationStatus('migrating');
    setMigrationResult(null);
    
    try {
      const result = await migrateFromDatabaseToJSON();
      setMigrationResult(result);
      
      if (result.success) {
        setMigrationStatus('success');
      } else {
        setMigrationStatus('error');
      }
    } catch (error) {
      setMigrationStatus('error');
      setMigrationResult({
        success: false,
        message: error instanceof Error ? error.message : 'Migration failed',
        migratedTables: [],
        errors: [error instanceof Error ? error.message : 'Unknown error']
      });
    }
  };

  const handleInitializeJSON = async () => {
    setMigrationStatus('migrating');
    setMigrationResult(null);
    
    try {
      const result = await initializeJSONWithDefaults();
      
      if (result.success) {
        setMigrationStatus('success');
        setMigrationResult({
          success: true,
          message: 'JSON storage initialized successfully with default data',
          migratedTables: ['defaults'],
          errors: []
        });
      } else {
        setMigrationStatus('error');
        setMigrationResult({
          success: false,
          message: result.error || 'Failed to initialize JSON storage',
          migratedTables: [],
          errors: [result.error || 'Initialization failed'],
          storageError: result.error
        });
      }
    } catch (error) {
      setMigrationStatus('error');
      setMigrationResult({
        success: false,
        message: error instanceof Error ? error.message : 'Initialization failed',
        migratedTables: [],
        errors: [error instanceof Error ? error.message : 'Unknown error']
      });
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const migrationSteps: MigrationStep[] = [
    {
      id: 'export',
      title: 'Export Database Content',
      description: 'Export all your database content to JSON files',
      completed: migrationStatus === 'success',
      current: migrationStatus === 'idle' || migrationStatus === 'migrating'
    },
    {
      id: 'env',
      title: 'Update Environment Variable',
      description: 'Set VITE_STORAGE_MODE=json in your .env file',
      completed: false,
      current: migrationStatus === 'success'
    },
    {
      id: 'restart',
      title: 'Restart Development Server',
      description: 'Restart your dev server to apply the new storage mode',
      completed: false,
      current: false
    },
    {
      id: 'verify',
      title: 'Verify JSON Mode',
      description: 'Confirm that the CMS is now using JSON storage',
      completed: false,
      current: false
    }
  ];

  // Check if the error is related to storage bucket
  const isStorageBucketError = migrationResult?.storageError || 
    migrationResult?.errors?.some((error: string) => 
      error.includes('Storage bucket') || error.includes('not found')
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Link to="/admin" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
                <ArrowRight className="h-5 w-5 rotate-180" />
                <span className="text-sm font-medium">Back to Dashboard</span>
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <div className="flex items-center space-x-3">
                <div className="bg-teal-600 p-2 rounded-full">
                  <Database className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Database Export</h1>
                  <p className="text-sm text-gray-600">Migrate to JSON storage</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                <p className="text-xs text-gray-600">{user?.role}</p>
              </div>
              <button
                onClick={logout}
                className="text-gray-600 hover:text-red-600 transition-colors text-sm font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Storage Bucket Status */}
        {checkingBucket ? (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
            <div className="flex items-center space-x-3">
              <RefreshCw className="h-6 w-6 text-blue-600 animate-spin" />
              <div>
                <h3 className="text-lg font-semibold text-blue-900">Checking Storage Bucket...</h3>
                <p className="text-blue-700">Verifying if the "content" storage bucket is properly configured.</p>
              </div>
            </div>
          </div>
        ) : !bucketStatus.ready ? (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-8">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-amber-900 mb-2">Storage Bucket Configuration Required</h3>
                <p className="text-amber-800 mb-4">
                  {bucketStatus.error || "The 'content' storage bucket is not properly configured."}
                </p>
                
                <div className="bg-amber-100 rounded-lg p-4 mb-4">
                  <h4 className="font-semibold text-amber-900 mb-2">Steps to create and configure the storage bucket:</h4>
                  <ol className="list-decimal list-inside space-y-1 text-amber-800 text-sm">
                    <li>Go to your <a href="https://supabase.com/dashboard" target="_blank" rel="noopener noreferrer" className="underline hover:text-amber-900">Supabase Dashboard</a></li>
                    <li>Navigate to the "Storage" section in the left sidebar</li>
                    <li>Click "Create new bucket"</li>
                    <li>Enter "content" as the bucket name (all lowercase)</li>
                    <li>Set the bucket to "Public" if you want the files to be publicly accessible</li>
                    <li>Click "Create bucket"</li>
                    <li>After creating the bucket, click on it to open its settings</li>
                    <li>Go to the "Policies" tab</li>
                    <li>Add a policy that allows authenticated users to read and write files</li>
                    <li>Return here and click "Refresh" to check again</li>
                  </ol>
                </div>

                <div className="bg-amber-100 rounded-lg p-4 mb-4">
                  <h4 className="font-semibold text-amber-900 mb-2">Example Storage Policy for Authenticated Users:</h4>
                  <div className="font-mono text-xs text-amber-800 bg-amber-50 p-3 rounded border border-amber-200 overflow-x-auto">
                    <pre>{`CREATE POLICY "Allow full access for authenticated users" 
ON storage.objects 
FOR ALL 
TO authenticated 
USING (bucket_id = 'content')
WITH CHECK (bucket_id = 'content');`}</pre>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <a
                    href="https://supabase.com/dashboard"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Open Supabase Dashboard</span>
                  </a>
                  <button
                    onClick={() => window.location.reload()}
                    className="inline-flex items-center space-x-2 bg-white hover:bg-gray-50 text-amber-700 border border-amber-300 px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    <RefreshCw className="h-4 w-4" />
                    <span>Refresh Page</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-8">
            <div className="flex items-start space-x-3">
              <Shield className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-green-900 mb-2">Storage Bucket Ready</h3>
                <p className="text-green-800">
                  The "content" storage bucket is properly configured and ready to use. You can now proceed with the migration.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Current Storage Mode */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Database className="h-6 w-6 text-blue-600" />
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Current Storage Mode</h2>
              <p className="text-sm text-gray-600">You are currently using database storage</p>
            </div>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-blue-800 text-sm">
              Your content is stored in Supabase database tables. This export tool will help you migrate to JSON file storage for easier backup, version control, and portability.
            </p>
          </div>
        </div>

        {/* Migration Steps */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Migration Process</h2>
          
          <div className="space-y-4">
            {migrationSteps.map((step, index) => (
              <div key={step.id} className="flex items-start space-x-4">
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  step.completed ? 'bg-green-100 text-green-600' :
                  step.current ? 'bg-blue-100 text-blue-600' :
                  'bg-gray-100 text-gray-400'
                }`}>
                  {step.completed ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    <span className="text-sm font-medium">{index + 1}</span>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className={`font-medium ${
                    step.completed ? 'text-green-900' :
                    step.current ? 'text-blue-900' :
                    'text-gray-500'
                  }`}>
                    {step.title}
                  </h3>
                  <p className={`text-sm ${
                    step.completed ? 'text-green-600' :
                    step.current ? 'text-blue-600' :
                    'text-gray-400'
                  }`}>
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Export Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Export Your Data</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Download className="h-6 w-6 text-teal-600" />
                <h3 className="font-semibold text-gray-900">Export Database Content</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Export all your existing database content to JSON files. This preserves all your data including hero slides, about cards, team members, events, class times, and settings.
              </p>
              <button
                onClick={handleMigration}
                disabled={migrationStatus === 'migrating'}
                className="w-full bg-teal-600 hover:bg-teal-700 disabled:bg-gray-400 text-white px-4 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
              >
                {migrationStatus === 'migrating' ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Exporting...</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    <span>Export Database Content</span>
                  </>
                )}
              </button>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-4">
                <FileText className="h-6 w-6 text-green-600" />
                <h3 className="font-semibold text-gray-900">Start Fresh with Defaults</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Initialize JSON storage with default content instead of migrating existing data. This creates a clean starting point with sample content.
              </p>
              <button
                onClick={handleInitializeJSON}
                disabled={migrationStatus === 'migrating'}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-4 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
              >
                {migrationStatus === 'migrating' ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Initializing...</span>
                  </>
                ) : (
                  <>
                    <FileText className="h-4 w-4" />
                    <span>Initialize with Defaults</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Migration Results */}
        {migrationResult && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
            <div className="flex items-center space-x-3 mb-4">
              {migrationResult.success ? (
                <CheckCircle className="h-6 w-6 text-green-600" />
              ) : (
                <AlertCircle className="h-6 w-6 text-red-600" />
              )}
              <h2 className={`text-lg font-semibold ${
                migrationResult.success ? 'text-green-900' : 'text-red-900'
              }`}>
                {migrationResult.success ? 'Export Successful!' : 'Export Failed'}
              </h2>
            </div>

            <div className={`p-4 rounded-lg border ${
              migrationResult.success 
                ? 'bg-green-50 border-green-200' 
                : 'bg-red-50 border-red-200'
            }`}>
              <p className={`text-sm ${
                migrationResult.success ? 'text-green-800' : 'text-red-800'
              }`}>
                {migrationResult.message}
              </p>
            </div>

            {migrationResult.migratedTables.length > 0 && (
              <div className="mt-4">
                <h4 className="font-medium text-gray-900 mb-2">Successfully Exported:</h4>
                <div className="flex flex-wrap gap-2">
                  {migrationResult.migratedTables.map((table: string) => (
                    <span key={table} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                      {table}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {migrationResult.errors.length > 0 && (
              <div className="mt-4">
                <h4 className="font-medium text-gray-900 mb-2">Errors:</h4>
                <div className="space-y-1">
                  {migrationResult.errors.map((error: string, index: number) => (
                    <p key={index} className="text-sm text-red-600">• {error}</p>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Next Steps */}
        {migrationStatus === 'success' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Next Steps</h2>
            
            <div className="space-y-6">
              <div className="border border-amber-200 bg-amber-50 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-amber-100 p-2 rounded-full">
                    <span className="text-amber-600 font-bold text-sm">1</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-amber-900 mb-2">Update Environment Variable</h3>
                    <p className="text-amber-800 text-sm mb-3">
                      Add this line to your <code className="bg-amber-100 px-1 rounded">.env</code> file:
                    </p>
                    <div className="bg-amber-100 p-3 rounded-lg font-mono text-sm text-amber-900 flex items-center justify-between">
                      <span>VITE_STORAGE_MODE=json</span>
                      <button
                        onClick={() => copyToClipboard('VITE_STORAGE_MODE=json')}
                        className="text-amber-600 hover:text-amber-700 p-1"
                        title="Copy to clipboard"
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-blue-200 bg-blue-50 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <span className="text-blue-600 font-bold text-sm">2</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-blue-900 mb-2">Restart Development Server</h3>
                    <p className="text-blue-800 text-sm mb-3">
                      Stop your current dev server and restart it to apply the new storage mode:
                    </p>
                    <div className="bg-blue-100 p-3 rounded-lg font-mono text-sm text-blue-900">
                      <div>Ctrl+C (to stop)</div>
                      <div>npm run dev (to restart)</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-green-200 bg-green-50 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-green-100 p-2 rounded-full">
                    <span className="text-green-600 font-bold text-sm">3</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-green-900 mb-2">Verify JSON Mode</h3>
                    <p className="text-green-800 text-sm mb-3">
                      After restarting, check your browser console. You should see:
                    </p>
                    <div className="bg-green-100 p-3 rounded-lg font-mono text-sm text-green-900">
                      Using json storage mode
                    </div>
                    <p className="text-green-800 text-sm mt-3">
                      Your CMS will now save changes to JSON files in your Supabase storage bucket instead of database tables.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-purple-200 bg-purple-50 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-purple-100 p-2 rounded-full">
                    <ExternalLink className="h-4 w-4 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-purple-900 mb-2">Verify Your JSON Files</h3>
                    <p className="text-purple-800 text-sm">
                      Go to your Supabase dashboard → Storage → content bucket to see your exported JSON files. 
                      You can download and inspect them to verify your data was exported correctly.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Benefits of JSON Storage */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Benefits of JSON Storage</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Easy Backup & Version Control</h3>
              <p className="text-gray-600 text-sm">JSON files can be easily backed up, versioned with Git, and shared between environments.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">No Database Limits</h3>
              <p className="text-gray-600 text-sm">Avoid database row limits and costs while maintaining all CMS functionality.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Portable & Human-Readable</h3>
              <p className="text-gray-600 text-sm">JSON files are portable across platforms and can be edited directly if needed.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Identical Functionality</h3>
              <p className="text-gray-600 text-sm">All CMS features work exactly the same - only the storage backend changes.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataExportPage;