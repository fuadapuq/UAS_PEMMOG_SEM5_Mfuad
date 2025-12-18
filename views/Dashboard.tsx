import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { UserStats } from '../types';
import { Trophy, Leaf, MapPin, ChevronRight, Recycle } from 'lucide-react-native';

interface DashboardProps {
  stats: UserStats;
  onNavigate: (view: any) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ stats, onNavigate }) => {
  // Mock data for the chart
  const weeklyData = [
    { name: 'Sen', points: 40 },
    { name: 'Sel', points: 65 },
    { name: 'Rab', points: 30 },
    { name: 'Kam', points: 80 },
    { name: 'Jum', points: 55 },
    { name: 'Sab', points: 90 },
    { name: 'Min', points: 20 },
  ];

  const maxPoints = Math.max(...weeklyData.map(d => d.points));

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header Profile */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.greeting}>Selamat Pagi,</Text>
              <Text style={styles.username}>Warga Peduli</Text>
            </View>
            <View style={styles.levelBadge}>
              <View style={styles.levelIcon}>
                <Text style={styles.levelInitial}>{stats.level.charAt(0)}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Stats Cards - Overlapping Header */}
        <View style={styles.statsWrapper}>
          <View style={styles.statsCard}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Total Poin</Text>
              <Text style={styles.statValueBrand}>{stats.totalPoints}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Item</Text>
              <Text style={styles.statValue}>{stats.itemsScanned}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Streak</Text>
              <Text style={styles.statValueStreak}>
                {stats.streakDays} <Text style={styles.statUnit}>Hari</Text>
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.contentSection}>
          {/* Quick Action */}
          <View style={styles.quickActions}>
            <TouchableOpacity style={[styles.actionCard, { backgroundColor: '#3b82f6' }]}>
              <View style={styles.actionContent}>
                <MapPin size={32} color="white" style={styles.actionIcon} />
                <Text style={styles.actionTitle}>Cari Bank{'\n'}Sampah</Text>
              </View>
              <ChevronRight size={24} color="rgba(255,255,255,0.5)" style={styles.actionArrow} />
              <View style={styles.actionDecoration} />
            </TouchableOpacity>

            <TouchableOpacity style={[styles.actionCard, { backgroundColor: '#22c55e' }]}>
              <View style={styles.actionContent}>
                <Trophy size={32} color="white" style={styles.actionIcon} />
                <Text style={styles.actionTitle}>Tukar{'\n'}Poin</Text>
              </View>
              <ChevronRight size={24} color="rgba(255,255,255,0.5)" style={styles.actionArrow} />
              <View style={styles.actionDecoration} />
            </TouchableOpacity>
          </View>

          {/* Activity Chart (Custom Implementation) */}
          <View style={styles.chartCard}>
            <View style={styles.chartHeader}>
              <Recycle size={20} color="#22c55e" />
              <Text style={styles.chartTitle}>Aktivitas Minggu Ini</Text>
            </View>
            <View style={styles.chartContainer}>
               {weeklyData.map((data, index) => (
                 <View key={index} style={styles.barContainer}>
                    <View style={styles.barWrapper}>
                       <View style={[styles.bar, { height: `${(data.points / maxPoints) * 100}%` }]} />
                    </View>
                    <Text style={styles.barLabel}>{data.name}</Text>
                 </View>
               ))}
            </View>
          </View>

          {/* Recent Tip */}
          <View style={styles.tipCard}>
            <View style={styles.tipIconBg}>
               <Leaf size={24} color="#ea580c" />
            </View>
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>Tahukah Anda?</Text>
              <Text style={styles.tipText}>
                Botol plastik PET (kode 1) sebaiknya diremukkan sebelum dibuang untuk menghemat ruang.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    backgroundColor: '#16a34a',
    paddingTop: 48,
    paddingBottom: 96,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greeting: {
    color: '#dcfce7',
    fontSize: 14,
    fontWeight: '500',
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 4,
  },
  levelBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 8,
    borderRadius: 9999,
  },
  levelIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#facc15',
    alignItems: 'center',
    justifyContent: 'center',
  },
  levelInitial: {
    color: '#14532d',
    fontWeight: 'bold',
  },
  statsWrapper: {
    paddingHorizontal: 24,
    marginTop: -64,
    marginBottom: 24,
  },
  statsCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    height: '80%',
    backgroundColor: '#f3f4f6',
  },
  statLabel: {
    fontSize: 10,
    color: '#6b7280',
    fontWeight: '500',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  statValueBrand: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#16a34a',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  statValueStreak: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#f97316',
  },
  statUnit: {
    fontSize: 10,
    fontWeight: '400',
    color: '#9ca3af',
  },
  contentSection: {
    paddingHorizontal: 24,
    gap: 24,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 16,
  },
  actionCard: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    height: 120,
    justifyContent: 'space-between',
    overflow: 'hidden',
    position: 'relative',
  },
  actionContent: {
    zIndex: 10,
  },
  actionIcon: {
    marginBottom: 8,
  },
  actionTitle: {
    color: 'white',
    fontWeight: 'bold',
    lineHeight: 20,
  },
  actionArrow: {
    position: 'absolute',
    bottom: 16,
    right: 16,
  },
  actionDecoration: {
    position: 'absolute',
    right: -20,
    bottom: -20,
    width: 80,
    height: 80,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 40,
  },
  chartCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  chartTitle: {
    fontWeight: 'bold',
    color: '#1f2937',
    flex: 1,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 150,
    paddingTop: 20,
  },
  barContainer: {
    alignItems: 'center',
    flex: 1,
    height: '100%',
    justifyContent: 'flex-end',
  },
  barWrapper: {
    height: '85%',
    width: '100%',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  bar: {
    width: 8,
    backgroundColor: '#22c55e',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  barLabel: {
    marginTop: 8,
    fontSize: 10,
    color: '#6b7280',
  },
  tipCard: {
    backgroundColor: '#fff7ed',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ffedd5',
    flexDirection: 'row',
    gap: 16,
  },
  tipIconBg: {
    backgroundColor: '#ffedd5',
    padding: 8,
    borderRadius: 9999,
    height: 40,
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontWeight: 'bold',
    color: '#1f2937',
    fontSize: 14,
  },
  tipText: {
    fontSize: 12,
    color: '#4b5563',
    marginTop: 4,
    lineHeight: 18,
  },
});

export default Dashboard;