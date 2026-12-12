import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Landing } from './pages/Landing';
import { Register } from './pages/Register';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { UploadRoom } from './pages/UploadRoom';
import { WallSelectionStudio } from './pages/WallSelectionStudio';
import { PaintColourStudio } from './pages/PaintColourStudio';
import { PaintPreviewStudio } from './pages/PaintPreviewStudio';
import { SavedDesigns } from './pages/SavedDesigns';
import { AdminDashboard } from './pages/AdminDashboard';
import { UserProfile } from './pages/UserProfile';
import { ProjectReportModal } from './components/ProjectReportModal';
import { User, Project, ColorItem, WallSelection } from './types';
import { getCurrentUser, setCurrentUser, removeAuthToken, api, DEFAULT_COLORS } from './services/api';

export default function App() {
  const [currentUser, setCurrentUserState] = useState<User | null>(getCurrentUser());
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [currentProject, setCurrentProject] = useState<{
    originalImage: string;
    projectName: string;
    wallSelections: WallSelection[];
  }>({
    originalImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1000',
    projectName: 'My Living Room Design',
    wallSelections: []
  });
  const [colors, setColors] = useState<ColorItem[]>(DEFAULT_COLORS);
  const [showReportModal, setShowReportModal] = useState<boolean>(false);

  useEffect(() => {
    api.colors.list().then(data => {
      if (data && data.length > 0) setColors(data);
    }).catch(() => {});
  }, []);

  const handleLogout = () => {
    removeAuthToken();
    setCurrentUser(null);
    setCurrentUserState(null);
    setActiveTab('landing');
  };

  const handleAuthSuccess = (user: User) => {
    setCurrentUserState(user);
    setActiveTab('dashboard');
  };

  const handleStartVisualizing = () => {
    if (!currentUser) {
      setActiveTab('login');
    } else {
      setActiveTab('upload');
    }
  };

  const handleImageSelected = (imageUrl: string, projectName: string) => {
    setCurrentProject({
      originalImage: imageUrl,
      projectName,
      wallSelections: []
    });
    setActiveTab('select');
  };

  const handleSaveSelections = (selections: WallSelection[]) => {
    setCurrentProject(prev => ({
      ...prev,
      wallSelections: selections
    }));
    setActiveTab('preview');
  };

  const handleOpenProject = (proj: Project) => {
    setCurrentProject({
      originalImage: proj.originalImage,
      projectName: proj.projectName,
      wallSelections: proj.wallSelections || []
    });
    setActiveTab('preview');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#2D4A3E] flex flex-col font-sans selection:bg-[#2D4A3E] selection:text-white">
      <Navbar
        currentUser={currentUser}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
        onOpenReport={() => setShowReportModal(true)}
      />

      <main className="flex-1">
        {activeTab === 'landing' && (
          <Landing
            onStart={handleStartVisualizing}
            colors={colors}
          />
        )}
        {activeTab === 'register' && (
          <Register
            onSuccess={handleAuthSuccess}
            switchToLogin={() => setActiveTab('login')}
          />
        )}
        {activeTab === 'login' && (
          <Login
            onSuccess={handleAuthSuccess}
            switchToRegister={() => setActiveTab('register')}
          />
        )}
        {activeTab === 'dashboard' && currentUser && (
          <Dashboard
            currentUser={currentUser}
            onStartNewDesign={() => setActiveTab('upload')}
            onViewProjects={() => setActiveTab('projects')}
            onOpenProject={handleOpenProject}
            onViewColors={() => setActiveTab('colors')}
            onOpenProfile={() => setActiveTab('profile')}
          />
        )}
        {activeTab === 'upload' && (
          <UploadRoom
            onImageSelected={handleImageSelected}
          />
        )}
        {activeTab === 'select' && (
          <WallSelectionStudio
            originalImage={currentProject.originalImage}
            projectName={currentProject.projectName}
            existingSelections={currentProject.wallSelections}
            onSaveSelections={handleSaveSelections}
            onBack={() => setActiveTab('upload')}
          />
        )}
        {activeTab === 'colors' && (
          <PaintColourStudio />
        )}
        {activeTab === 'preview' && (
          <PaintPreviewStudio
            originalImage={currentProject.originalImage}
            projectName={currentProject.projectName}
            wallSelections={currentProject.wallSelections}
            colors={colors}
            onSaveProject={(projData) => {
              if (projData.wallSelections) {
                setCurrentProject(prev => ({ ...prev, wallSelections: projData.wallSelections! }));
              }
            }}
          />
        )}
        {activeTab === 'projects' && (
          <SavedDesigns
            onOpenProject={handleOpenProject}
            onStartNew={() => setActiveTab('upload')}
          />
        )}
        {activeTab === 'profile' && currentUser && (
          <UserProfile
            currentUser={currentUser}
            onBack={() => setActiveTab('dashboard')}
            onUpdateUser={(updated) => setCurrentUserState(updated)}
          />
        )}
        {activeTab === 'admin' && currentUser && (
          <AdminDashboard
            currentUser={currentUser}
          />
        )}
      </main>

      <Footer onOpenReport={() => setShowReportModal(true)} />

      {showReportModal && (
        <ProjectReportModal onClose={() => setShowReportModal(false)} />
      )}
    </div>
  );
}
