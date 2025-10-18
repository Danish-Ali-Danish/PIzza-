
import React, { useState } from 'react';
import Sidebar, { View } from './components/Sidebar';
import Header from './components/Header';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { SearchContext, SearchContextType } from './contexts/SearchContext';
import ToastContainer from './components/ui/Toast';
import ProfileModal from './components/views/ProfileModal';

// Import all view components
import DashboardView from './components/views/DashboardView';
import MenuManagementView from './components/views/MenuManagementView';
import OrdersView from './components/views/OrdersView';
import CategoriesView from './components/views/CategoriesView';
import OffersView from './components/views/OffersView';
import ImageGalleryView from './components/views/ImageGalleryView';
import UsersView from './components/views/UsersView';
import RolesPermissionsView from './components/views/RolesPermissionsView';
import CustomRolesView from './components/views/CustomRolesView';
import ReviewsView from './components/views/ReviewsView';
import EmployeeManagementView from './components/views/EmployeeManagementView';
import InventoryView from './components/views/InventoryView';
import ReportsView from './components/views/ReportsView';
import LiveMapView from './components/views/LiveMapView';
import SettingsView from './components/views/SettingsView';
import FinanceView from './components/views/FinanceView';
import DesignSystemView from './components/views/DesignSystemView';


const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [isProfileModalOpen, setProfileModalOpen] = useState(false);

  const searchContextValue: SearchContextType = { searchQuery, setSearchQuery };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'menu':
        return <MenuManagementView />;
      case 'orders':
        return <OrdersView />;
      case 'categories':
        return <CategoriesView />;
      case 'offers':
        return <OffersView />;
      case 'gallery':
        return <ImageGalleryView />;
      case 'users':
        return <UsersView />;
      case 'roles':
        return <RolesPermissionsView />;
      case 'customRoles':
          return <CustomRolesView />;
      case 'reviews':
        return <ReviewsView />;
      case 'employees':
        return <EmployeeManagementView />;
      case 'inventory':
        return <InventoryView />;
      case 'reports':
        return <ReportsView />;
      case 'liveMap':
        return <LiveMapView />;
      case 'settings':
        return <SettingsView />;
      case 'finance':
        return <FinanceView />;
      case 'designSystem':
        return <DesignSystemView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <ThemeProvider>
      <AuthProvider>
        <SearchContext.Provider value={searchContextValue}>
          <div className="flex h-screen bg-brand-light dark:bg-brand-dark text-brand-text-light dark:text-brand-text font-sans">
            <Sidebar activeView={activeView} setActiveView={setActiveView} />
            <div className="flex-1 flex flex-col overflow-hidden">
              <Header onProfileClick={() => setProfileModalOpen(true)} />
              <main className="flex-1 overflow-y-auto p-8">
                {renderView()}
              </main>
            </div>
            <ToastContainer />
            <ProfileModal isOpen={isProfileModalOpen} onClose={() => setProfileModalOpen(false)} />
          </div>
        </SearchContext.Provider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
