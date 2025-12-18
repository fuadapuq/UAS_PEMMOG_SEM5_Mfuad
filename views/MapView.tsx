import React from 'react';
import { View, Text, StyleSheet, DimensionValue, ViewStyle, TextStyle } from 'react-native';
import { MapPin, Navigation } from 'lucide-react-native';
import Svg, { Path, Defs, Pattern, Rect, Path as SvgPath } from 'react-native-svg';

const MapView: React.FC = () => {
  // Mock data for map points
  const points: { id: number; x: DimensionValue; y: DimensionValue; type: string; name: string; color: string }[] = [
    { id: 1, x: '20%', y: '30%', type: 'Bank Sampah', name: 'Bank Sampah Mawar', color: '#16a34a' },
    { id: 2, x: '50%', y: '50%', type: 'Drop Box B3', name: 'Drop Point Elektronik', color: '#dc2626' },
    { id: 3, x: '70%', y: '25%', type: 'TPS 3R', name: 'TPS 3R Berseri', color: '#2563eb' },
  ];

  return (
    <View style={styles.container}>
      {/* Map Header Overlay */}
      <View style={styles.headerOverlay}>
        <View style={styles.locationCard}>
            <View style={styles.navIconBg}>
                <Navigation size={20} color="#2563eb" />
            </View>
            <View>
                <Text style={styles.locationLabel}>Lokasi Anda</Text>
                <Text style={styles.locationText} numberOfLines={1}>Jl. Sudirman No. 45, Jakarta</Text>
            </View>
        </View>
      </View>

      {/* Simulated Map Container */}
      <View style={styles.mapContainer}>
        <Svg width="100%" height="100%" style={StyleSheet.absoluteFill}>
            <Defs>
                <Pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <Path d="M 40 0 L 0 0 0 40" fill="none" stroke="black" strokeWidth="0.5" strokeOpacity="0.1"/>
                </Pattern>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#grid)" />
            
            {/* River/Roads simulation */}
            <SvgPath d="M-10,100 Q150,50 300,150 T600,100" fill="none" stroke="#93c5fd" strokeWidth="20" />
            <SvgPath d="M50,-10 L50,800" fill="none" stroke="white" strokeWidth="15" />
            <SvgPath d="M-10,300 L500,300" fill="none" stroke="white" strokeWidth="15" />
        </Svg>

        {/* Pins */}
        {points.map(p => (
            <View 
                key={p.id}
                style={[styles.pinWrapper, { top: p.y, left: p.x }]}
            >
                <View style={styles.pinIconBg}>
                    <MapPin size={24} color={p.color} fill={p.color} fillOpacity={0.2} />
                </View>
                <View style={styles.pinLabel}>
                    <Text style={styles.pinLabelText}>{p.name}</Text>
                </View>
            </View>
        ))}
        
        {/* User Location */}
        <View style={styles.userLocation} />
      </View>

      {/* Map Legend Overlay */}
      <View style={styles.legendOverlay}>
        <Text style={styles.legendTitle}>Keterangan</Text>
        <View style={styles.legendItems}>
            <View style={styles.legendItem}>
                <View style={[styles.dot, { backgroundColor: '#22c55e' }]} />
                <Text style={styles.legendText}>Bank Sampah</Text>
            </View>
            <View style={styles.legendItem}>
                <View style={[styles.dot, { backgroundColor: '#3b82f6' }]} />
                <Text style={styles.legendText}>TPS 3R</Text>
            </View>
            <View style={styles.legendItem}>
                <View style={[styles.dot, { backgroundColor: '#ef4444' }]} />
                <Text style={styles.legendText}>B3 Drop</Text>
            </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e5e7eb',
    position: 'relative',
  } as ViewStyle,
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    padding: 16,
    zIndex: 10,
    backgroundColor: 'rgba(0,0,0,0.1)',
  } as ViewStyle,
  locationCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  } as ViewStyle,
  navIconBg: {
    width: 40,
    height: 40,
    backgroundColor: '#dbeafe',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  locationLabel: {
    fontSize: 10,
    color: '#6b7280',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  } as TextStyle,
  locationText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
    maxWidth: 200,
  } as TextStyle,
  mapContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#e5e7eb',
  } as ViewStyle,
  pinWrapper: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ translateX: -20 }, { translateY: -20 }],
  } as ViewStyle,
  pinIconBg: {
    backgroundColor: 'white',
    padding: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
  } as ViewStyle,
  pinLabel: {
    backgroundColor: 'white',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginTop: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 2,
  } as ViewStyle,
  pinLabelText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#374151',
  } as TextStyle,
  userLocation: {
    position: 'absolute',
    top: '40%',
    left: '45%',
    width: 24,
    height: 24,
    backgroundColor: '#3b82f6',
    borderRadius: 12,
    borderWidth: 4,
    borderColor: 'white',
    zIndex: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  } as ViewStyle,
  legendOverlay: {
    position: 'absolute',
    bottom: 80,
    left: 16,
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  } as ViewStyle,
  legendTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#6b7280',
    textTransform: 'uppercase',
    marginBottom: 8,
  } as TextStyle,
  legendItems: {
    gap: 8,
  } as ViewStyle,
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  } as ViewStyle,
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  } as ViewStyle,
  legendText: {
    fontSize: 12,
    color: '#374151',
  } as TextStyle,
});

export default MapView;