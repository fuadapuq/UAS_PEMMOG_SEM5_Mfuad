import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { Camera, RefreshCw, CheckCircle, Info } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { identifyWaste } from '../services/geminiService';
import { WasteAnalysisResult, WasteType } from '../types';
import { db, auth } from '../services/firebaseConfig'; // Sesuaikan path ke firebase.ts
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

interface ScannerProps {
  onPointsEarned: (points: number) => void;
}

const Scanner: React.FC<ScannerProps> = ({ onPointsEarned }) => {
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<WasteAnalysisResult | null>(null);

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Sorry, we need camera permissions to make this work!');
      return;
    }

    let result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
      base64: true,
    });

    if (!result.canceled && result.assets && result.assets[0].base64) {
      setImage(result.assets[0].uri);
      processImage(result.assets[0].base64);
    }
  };

  const processImage = async (base64: string) => {
  setAnalyzing(true);
  setResult(null);
  try {
    const data = await identifyWaste(base64);
    setResult(data);

    {
      await addDoc(collection(db, "scans"), {
        objectName: data.identifiedObject,
        category: data.category,
        points: data.pointsAwarded,
        handlingTips: data.handlingTips,
        recyclingPotential: data.recyclingPotential, 
        timestamp: serverTimestamp(),
      });
    }

    if (data.pointsAwarded > 0) {
      onPointsEarned(data.pointsAwarded);
    }
  } catch (err) {
    console.error(err);
    Alert.alert("Error", "Gagal menyimpan data.");
  } finally {
    setAnalyzing(false);
  }
};

  const resetScanner = () => {
    setImage(null);
    setResult(null);
  };

  const getCategoryColor = (cat: WasteType) => {
    switch (cat) {
      case WasteType.ORGANIC: return { bg: '#dcfce7', text: '#166534', border: '#bbf7d0' };
      case WasteType.ANORGANIC: return { bg: '#dbeafe', text: '#1e40af', border: '#bfdbfe' };
      case WasteType.B3: return { bg: '#fee2e2', text: '#991b1b', border: '#fecaca' };
      default: return { bg: '#f3f4f6', text: '#1f2937', border: '#e5e7eb' };
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Camera size={24} color="#22c55e" />
        <Text style={styles.headerTitle}>Snap & Identify</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        
        {/* Camera/Image Area */}
        <View style={styles.imageContainer}>
          {image ? (
            <Image source={{ uri: image }} style={styles.image} />
          ) : (
            <View style={styles.placeholder}>
              <View style={styles.iconCircle}>
                <Camera size={48} color="#9ca3af" />
              </View>
              <Text style={styles.placeholderText}>Ambil foto sampah untuk{'\n'}identifikasi otomatis</Text>
            </View>
          )}

          {/* Overlay Actions */}
          {!analyzing && !result && (
            <View style={styles.overlay}>
              <TouchableOpacity 
                onPress={takePhoto}
                style={styles.captureButton}
              >
                <Camera size={20} color="white" />
                <Text style={styles.captureButtonText}>Mulai Scan</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Loading State */}
        {analyzing && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#22c55e" />
            <Text style={styles.loadingTitle}>Menganalisis Sampah...</Text>
            <Text style={styles.loadingText}>AI sedang mengidentifikasi jenis dan cara penanganan terbaik.</Text>
          </View>
        )}

        {/* Result Card */}
        {result && (
          <View style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <View>
                <Text style={styles.resultTitle}>{result.identifiedObject}</Text>
                <View style={styles.confidenceBadge}>
                  <Text style={styles.confidenceText}>Confidence: {Math.round(result.confidence)}%</Text>
                </View>
              </View>
              <View style={styles.pointsBadge}>
                <Text style={styles.pointsValue}>+{result.pointsAwarded}</Text>
                <Text style={styles.pointsLabel}>Poin</Text>
              </View>
            </View>

            <View style={styles.resultBody}>
              {/* Category Badge */}
              <View style={[styles.categoryContainer, { backgroundColor: getCategoryColor(result.category).bg, borderColor: getCategoryColor(result.category).border }]}>
                <Info size={20} color={getCategoryColor(result.category).text} />
                <View style={styles.categoryTextContainer}>
                  <Text style={[styles.categoryLabel, { color: getCategoryColor(result.category).text }]}>Kategori</Text>
                  <Text style={[styles.categoryValue, { color: getCategoryColor(result.category).text }]}>{result.category}</Text>
                </View>
              </View>

              {/* Tips Section */}
              <View style={styles.tipsSection}>
                <View style={styles.sectionHeader}>
                  <CheckCircle size={20} color="#22c55e" />
                  <Text style={styles.sectionTitle}>Saran Penanganan</Text>
                </View>
                {result.handlingTips.map((tip, idx) => (
                  <View key={idx} style={styles.tipItem}>
                    <View style={styles.tipNumber}>
                      <Text style={styles.tipNumberText}>{idx + 1}</Text>
                    </View>
                    <Text style={styles.tipText}>{tip}</Text>
                  </View>
                ))}
              </View>

              {/* Recycling Potential */}
              <View style={styles.recyclingContainer}>
                <Text style={styles.recyclingLabel}>Potensi Daur Ulang</Text>
                <Text style={[
                  styles.recyclingValue,
                  result.recyclingPotential === 'HIGH' ? { color: '#16a34a' } : 
                  result.recyclingPotential === 'MEDIUM' ? { color: '#ca8a04' } : { color: '#dc2626' }
                ]}>
                  {result.recyclingPotential}
                </Text>
              </View>

              <TouchableOpacity 
                onPress={resetScanner}
                style={styles.resetButton}
              >
                <RefreshCw size={20} color="white" />
                <Text style={styles.resetButtonText}>Scan Sampah Lain</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: 'white',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  content: {
    padding: 16,
    alignItems: 'center',
    paddingBottom: 100,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#e5e7eb',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  placeholder: {
    alignItems: 'center',
  },
  iconCircle: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 50,
    marginBottom: 16,
  },
  placeholderText: {
    color: '#6b7280',
    fontWeight: '500',
    textAlign: 'center',
  },
  overlay: {
    position: 'absolute',
    bottom: 24,
    width: '100%',
    alignItems: 'center',
  },
  captureButton: {
    backgroundColor: '#22c55e',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 9999,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  captureButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  loadingContainer: {
    backgroundColor: 'white',
    width: '100%',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  loadingTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginTop: 16,
  },
  loadingText: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 8,
    textAlign: 'center',
  },
  resultCard: {
    backgroundColor: 'white',
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#f3f4f6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  resultHeader: {
    backgroundColor: '#22c55e',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textTransform: 'capitalize',
  },
  confidenceBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  confidenceText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  pointsBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    alignItems: 'center',
  },
  pointsValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  pointsLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: 'white',
    textTransform: 'uppercase',
  },
  resultBody: {
    padding: 24,
    gap: 24,
  },
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  categoryTextContainer: {
    flex: 1,
  },
  categoryLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    opacity: 0.7,
  },
  categoryValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  tipsSection: {
    gap: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  sectionTitle: {
    fontWeight: '600',
    color: '#1f2937',
    fontSize: 16,
  },
  tipItem: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: '#f9fafb',
    padding: 12,
    borderRadius: 8,
  },
  tipNumber: {
    backgroundColor: '#dcfce7',
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipNumberText: {
    color: '#15803d',
    fontSize: 12,
    fontWeight: 'bold',
  },
  tipText: {
    fontSize: 14,
    color: '#4b5563',
    flex: 1,
    lineHeight: 20,
  },
  recyclingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  recyclingLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6b7280',
  },
  recyclingValue: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  resetButton: {
    backgroundColor: '#111827',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  resetButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default Scanner;