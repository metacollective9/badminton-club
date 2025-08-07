import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import { useTheme } from './hooks/useTheme';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './HomePage';
import AllEventsPage from './AllEventsPage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import ContentManagement from './pages/admin/ContentManagement';
import DataExportPage from './pages/admin/DataExportPage';
import { useContentData } from './hooks/useContentData';
import AllClassSchedulesPage from './pages/AllClassSchedulesPage';

// Theme wrapper component
const ThemeWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useTheme(); // This will apply theme colors
  return <>{children}</>;
};

function App() {
  const { getSiteSetting } = useContentData();
  React.useEffect(() => {
    const siteTitle = getSiteSetting('site_title') || 'Sports Club';
    document.title = siteTitle;
  }, [getSiteSetting]);

  return (
    <AuthProvider>
      <ThemeWrapper>
        <Router>
          <div className="min-h-screen">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/events" element={<AllEventsPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/class-schedule" element={<AllClassSchedulesPage />} />
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute requireAdmin={true}>
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />
              {/* Data Export Page */}
              <Route 
                path="/admin/export" 
                element={
                  <ProtectedRoute requireAdmin={true}>
                    <DataExportPage />
                  </ProtectedRoute>
                } 
              />
              {/* All admin content management routes now point to the unified ContentManagement */}
              <Route 
                path="/admin/content" 
                element={
                  <ProtectedRoute requireAdmin={true}>
                    <ContentManagement />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/class-times" 
                element={
                  <ProtectedRoute requireAdmin={true}>
                    <ContentManagement />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/events" 
                element={
                  <ProtectedRoute requireAdmin={true}>
                    <ContentManagement />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/footer" 
                element={
                  <ProtectedRoute requireAdmin={true}>
                    <ContentManagement />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/navigation" 
                element={
                  <ProtectedRoute requireAdmin={true}>
                    <ContentManagement />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/settings" 
                element={
                  <ProtectedRoute requireAdmin={true}>
                    <ContentManagement />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </div>
        </Router>
      </ThemeWrapper>
    </AuthProvider>
  );
}

export default App