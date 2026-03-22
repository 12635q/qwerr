import React from 'react';
import { useSettings } from './context/SettingsContext';
import Navigation from './components/common/Navigation';
import Dashboard from './components/screens/Dashboard';
import Statistics from './components/screens/Statistics';
import WorkoutPlanner from './components/screens/WorkoutPlanner';
import Motivation from './components/screens/Motivation';
import Finance from './components/screens/Finance';
import BodyProgress from './components/screens/BodyProgress';
import WaterTracker from './components/screens/WaterTracker';
import Reminders from './components/screens/Reminders';
import Settings from './components/screens/Settings';

const AppContent: React.FC = () => {
  const { activeTab, theme, navItems } = useSettings();

  // Check if tab is enabled
  const isTabEnabled = (tab: string): boolean => {
    const item = navItems.find(n => n.id === tab);
    return item?.enabled ?? true;
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'statistics':
        return isTabEnabled('statistics') ? <Statistics /> : <Dashboard />;
      case 'workout':
        return isTabEnabled('workout') ? <WorkoutPlanner /> : <Dashboard />;
      case 'motivation':
        return isTabEnabled('motivation') ? <Motivation /> : <Dashboard />;
      case 'finance':
        return isTabEnabled('finance') ? <Finance /> : <Dashboard />;
      case 'body':
        return isTabEnabled('body') ? <BodyProgress /> : <Dashboard />;
      case 'water':
        return isTabEnabled('water') ? <WaterTracker /> : <Dashboard />;
      case 'reminders':
        return isTabEnabled('reminders') ? <Reminders /> : <Dashboard />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div 
      className="min-h-screen bg-dark-950"
      style={{ 
        backgroundColor: theme.background,
      }}
    >
      {/* Desktop sidebar offset */}
      <div className="hidden md:block md:w-16 lg:w-64" />
      
      {/* Main content */}
      <main className="min-h-screen">
        {renderContent()}
      </main>
      
      {/* Mobile navigation spacer */}
      <div className="md:hidden h-16" />
      
      {/* Navigation */}
      <Navigation />
    </div>
  );
};

const App: React.FC = () => {
  return <AppContent />;
};

export default App;
