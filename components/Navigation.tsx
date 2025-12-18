import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Home, Scan, Map, MessageCircle, User, BrickWall, ChartArea, ChartBar, ArrowUpDown } from 'lucide-react-native';
import { AppView } from '../types';

interface NavigationProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, onNavigate }) => {
  const navItems = [
    { view: AppView.DASHBOARD, icon: Home, label: 'Home' },
    { view: AppView.HISTORY, icon: ArrowUpDown, label: 'History' },
    { view: AppView.MAP, icon: Map, label: 'Peta' },
    { view: AppView.SCANNER, icon: Scan, label: 'Scan' },
    { view: AppView.EDUCATION, icon: MessageCircle, label: 'Edukasi' },
    { view: AppView.PROFILE, icon: User, label: 'Profil' },
  ];

  return (
    <View style={styles.container}>
      {navItems.map((item) => {
        const isActive = currentView === item.view;
        const Icon = item.icon;

        return (
          <TouchableOpacity
            key={item.view}
            onPress={() => onNavigate(item.view)}
            style={styles.navItem}
          >
            <Icon size={24} color={isActive ? '#16a34a' : '#9ca3af'} />
            <Text style={[styles.navLabel, { color: isActive ? '#16a34a' : '#9ca3af' }]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    height: Platform.OS === 'ios' ? 85 : 65,
    paddingBottom: Platform.OS === 'ios' ? 25 : 10,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 60,
  },
  navLabel: {
    fontSize: 10,
    marginTop: 4,
    fontWeight: '500',
  },
  primaryButtonWrapper: {
    top: -20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  primaryActive: {
    backgroundColor: '#15803d',
  },
  primaryInactive: {
    backgroundColor: '#22c55e',
  },
  primaryLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#15803d',
    marginTop: 4,
  },
});

export default Navigation;