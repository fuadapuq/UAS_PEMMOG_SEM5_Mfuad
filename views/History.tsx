import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { db } from '../services/firebaseConfig';
import { collection, query, orderBy, onSnapshot, limit } from 'firebase/firestore';
import { Calendar, Award, Info, CheckCircle, X } from 'lucide-react-native';

const History: React.FC<any> = () => {
  const [scans, setScans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<any | null>(null); // State untuk detail

  useEffect(() => {
    const q = query(
      collection(db, "scans"),
      orderBy("timestamp", "desc"),
      limit(50)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setScans(data);
      setLoading(false);
    }, (error) => {
      console.error("Firestore Error:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}><ActivityIndicator size="large" color="#22c55e" /></View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Riwayat Kontribusi Publik</Text>
      
      <FlatList
        data={scans}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card} 
            onPress={() => setSelectedItem(item)} // Klik untuk detail
          >
            <View style={styles.cardHeader}>
              <Text style={styles.objectName}>{item.objectName}</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.category}</Text>
              </View>
            </View>
            <View style={styles.cardFooter}>
              <View style={styles.infoRow}>
                <Calendar size={14} color="#6b7280" />
                <Text style={styles.dateText}>
                  {item.timestamp?.toDate ? item.timestamp.toDate().toLocaleDateString('id-ID') : 'Baru saja'}
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Award size={14} color="#22c55e" />
                <Text style={styles.pointsText}>+{item.points} Poin</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Belum ada data scan publik.</Text>}
      />

      {/* Modal Detail */}
      <Modal
        visible={!!selectedItem}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectedItem(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Detail Sampah</Text>
              <TouchableOpacity onPress={() => setSelectedItem(null)}>
                <X size={24} color="#1f2937" />
              </TouchableOpacity>
            </View>

            {selectedItem && (
              <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={styles.detailName}>{selectedItem.objectName}</Text>
                
                {/* Kategori & Potensi */}
                <View style={styles.detailRow}>
                  <View style={styles.detailInfoBox}>
                    <Text style={styles.infoLabel}>KATEGORI</Text>
                    <Text style={styles.infoValue}>{selectedItem.category}</Text>
                  </View>
                  <View style={styles.detailInfoBox}>
                    <Text style={styles.infoLabel}>POTENSI DAUR ULANG</Text>
                    <Text style={[styles.infoValue, { color: selectedItem.recyclingPotential === 'HIGH' ? '#16a34a' : '#ca8a04' }]}>
                      {selectedItem.recyclingPotential || 'MEDIUM'}
                    </Text>
                  </View>
                </View>

                {/* Tips Penanganan */}
                <View style={styles.section}>
                  <View style={styles.sectionTitleRow}>
                    <CheckCircle size={18} color="#22c55e" />
                    <Text style={styles.sectionTitle}>Saran Penanganan</Text>
                  </View>
                  {selectedItem.handlingTips?.map((tip: string, index: number) => (
                    <View key={index} style={styles.tipItem}>
                      <Text style={styles.tipText}>• {tip}</Text>
                    </View>
                  ))}
                </View>

                <View style={styles.pointFooter}>
                  <Award size={20} color="#22c55e" />
                  <Text style={styles.pointFooterText}>Kontribusi ini menghasilkan {selectedItem.points} poin</Text>
                </View>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb', padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16, color: '#1f2937' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: { backgroundColor: 'white', padding: 16, borderRadius: 12, marginBottom: 12, elevation: 2 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  objectName: { fontSize: 18, fontWeight: '600', textTransform: 'capitalize' },
  badge: { backgroundColor: '#dcfce7', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  badgeText: { color: '#166534', fontSize: 12, fontWeight: 'bold' },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: '#f3f4f6', paddingTop: 8 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  dateText: { color: '#6b7280', fontSize: 13 },
  pointsText: { color: '#22c55e', fontSize: 13, fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: 40, color: '#9ca3af' },
  
  // Modal Styles
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: 'white', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, maxHeight: '80%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  modalTitle: { fontSize: 16, fontWeight: 'bold', color: '#6b7280' },
  detailName: { fontSize: 28, fontWeight: 'bold', color: '#1f2937', marginBottom: 20, textTransform: 'capitalize' },
  detailRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  detailInfoBox: { flex: 1, backgroundColor: '#f3f4f6', padding: 12, borderRadius: 12 },
  infoLabel: { fontSize: 10, color: '#6b7280', fontWeight: 'bold', marginBottom: 4 },
  infoValue: { fontSize: 14, fontWeight: 'bold', color: '#1f2937' },
  section: { marginBottom: 24 },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#1f2937' },
  tipItem: { marginBottom: 8, paddingLeft: 4 },
  tipText: { fontSize: 14, color: '#4b5563', lineHeight: 20 },
  pointFooter: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#f0fdf4', padding: 16, borderRadius: 12 },
  pointFooterText: { color: '#166534', fontWeight: '600', fontSize: 14 }
});

export default History;