import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Navigation from './components/Navigation';
import Dashboard from './views/Dashboard';
import Scanner from './views/Scanner';
import Education from './views/Education';
import MapView from './views/MapView';
import Login from './views/Login';
import Register from './views/Register';
import { AppView, UserStats } from './types';
import { User, Settings, LogOut } from 'lucide-react-native';
import History from './views/History';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<AppView>(AppView.LOGIN);
  
  // State for user stats (persisted in a real app)
  const [stats, setStats] = useState<UserStats>({
    totalPoints: 1250,
    itemsScanned: 42,
    streakDays: 5,
    level: 'Ranger Lingkungan'
  });

  const handlePointsEarned = (points: number) => {
    setStats(prev => ({
      ...prev,
      totalPoints: prev.totalPoints + points,
      itemsScanned: prev.itemsScanned + 1
    }));
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentView(AppView.DASHBOARD);
  };

  const handleRegister = () => {
    setIsAuthenticated(true);
    setCurrentView(AppView.DASHBOARD);
  };

  const handleLogout = () => {
    Alert.alert(
      "Keluar",
      "Apakah Anda yakin ingin keluar?",
      [
        { text: "Batal", style: "cancel" },
        { 
          text: "Keluar", 
          style: "destructive", 
          onPress: () => {
            setIsAuthenticated(false);
            setCurrentView(AppView.LOGIN);
          }
        }
      ]
    );
  };

  const renderView = () => {
    switch (currentView) {
      case AppView.LOGIN:
        return <Login onLogin={handleLogin} onNavigateToRegister={() => setCurrentView(AppView.REGISTER)} />;
      case AppView.REGISTER:
        return <Register onRegister={handleRegister} onNavigateToLogin={() => setCurrentView(AppView.LOGIN)} />;
      case AppView.DASHBOARD:
        return <Dashboard stats={stats} onNavigate={setCurrentView} />;
      case AppView.HISTORY:
        return <History stats={stats} onNavigate={setCurrentView} />;
      case AppView.SCANNER:
        return <Scanner onPointsEarned={handlePointsEarned} />;
      case AppView.EDUCATION:
        return <Education />;
      case AppView.MAP:
        return <MapView />;
      case AppView.PROFILE:
        return <ProfileView stats={stats} onLogout={handleLogout} />;
      default:
        return <Dashboard stats={stats} onNavigate={setCurrentView} />;
    }
  };

  const showNavigation = isAuthenticated && currentView !== AppView.LOGIN && currentView !== AppView.REGISTER;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <View style={styles.mainContent}>
          {renderView()}
        </View>
        {showNavigation && (
          <Navigation currentView={currentView} onNavigate={setCurrentView} />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

// Simple Profile View Component
const ProfileView: React.FC<{ stats: UserStats, onLogout: () => void }> = ({ stats, onLogout }) => (
  <View style={styles.profileContainer}>
    <ScrollView contentContainerStyle={styles.profileContent}>
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <User size={48} color="#16a34a" />
        </View>
      </View>
      
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Status Akun</Text>
        </View>
        <View style={styles.cardBody}>
          <View style={styles.row}>
            <Text style={styles.label}>Level</Text>
            <Text style={styles.valueHighlight}>{stats.level}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Total Poin</Text>
            <Text style={styles.value}>{stats.totalPoints}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Bergabung</Text>
            <Text style={styles.value}>Jan 2024</Text>
          </View>
        </View>
      </View>

      <View style={styles.buttonGroup}>
        <TouchableOpacity style={styles.button}>
          <View style={styles.buttonContent}>
            <Settings size={20} color="#9ca3af" />
            <Text style={styles.buttonText}>Pengaturan</Text>
          </View>
        </TouchableOpacity>
         <TouchableOpacity style={styles.button} onPress={onLogout}>
          <View style={styles.buttonContent}>
            <LogOut size={20} color="#dc2626" />
            <Text style={styles.buttonTextDestructive}>Keluar</Text>
          </View>
        </TouchableOpacity>
      </View>
      
      <Text style={styles.version}>E-Pil v1.0.0 (Beta)</Text>
    </ScrollView>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  mainContent: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  profileContainer: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  profileContent: {
    padding: 24,
    paddingBottom: 100,
  },
  avatarContainer: {
    alignItems: 'center',
    marginVertical: 32,
  },
  avatar: {
    width: 96,
    height: 96,
    backgroundColor: '#dcfce7',
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#f3f4f6',
    marginBottom: 24,
    overflow: 'hidden',
  },
  cardHeader: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f9fafb',
  },
  cardTitle: {
    fontWeight: 'bold',
    color: '#1f2937',
    fontSize: 16,
  },
  cardBody: {
    padding: 16,
    gap: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    color: '#6b7280',
    fontSize: 14,
  },
  value: {
    fontWeight: '500',
    color: '#1f2937',
    fontSize: 14,
  },
  valueHighlight: {
    fontWeight: '600',
    color: '#16a34a',
    fontSize: 14,
  },
  buttonGroup: {
    gap: 12,
  },
  button: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  buttonTextDestructive: {
    fontSize: 14,
    fontWeight: '500',
    color: '#dc2626',
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 32,
  },
});

export default App;
