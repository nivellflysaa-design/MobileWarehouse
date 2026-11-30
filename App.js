import React from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';

// ====== GANTI DATA INI SESUAI IDENTITASMU ======
const IDENTITAS = {
  nama: 'Nivell Felysia Tampang',
  nim: '202413006',
  prodi: 'Sistem Informasi',
  gudang: 'Gudang felymart_',
};
// ===============================================

export default function App() {
  const handlePress = () => {
    Alert.alert(
      'Mobile Warehouse',
      `Project berhasil dijalankan!\n\n${IDENTITAS.nama} (${IDENTITAS.nim})`
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>📦</Text>

      <Text style={styles.title}>Mobile Warehouse</Text>
      <Text style={styles.subtitle}>Management System</Text>
      <Text style={styles.company}>{IDENTITAS.gudang}</Text>

      <Text style={styles.description}>
        Aplikasi mobile untuk membantu pengelolaan data dan aktivitas gudang.
      </Text>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>120</Text>
          <Text style={styles.statLabel}>Barang Aktif</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>8</Text>
          <Text style={styles.statLabel}>Kategori</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardText}>Nama   : {IDENTITAS.nama}</Text>
        <Text style={styles.cardText}>NIM     : {IDENTITAS.nim}</Text>
        <Text style={styles.cardText}>Prodi   : {IDENTITAS.prodi}</Text>
      </View>

      <Pressable style={styles.button} onPress={handlePress}>
        <Text style={styles.buttonText}>Mulai Aplikasi</Text>
      </Pressable>

      <Text style={styles.footer}>Modul 1 — Project Initialization</Text>
    </View>
  );
}

const PRIMARY = '#0f766e'; // warna utama (ubah sesuai selera)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0faf8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  icon: { fontSize: 64, marginBottom: 12 },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#134e4a',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 17,
    fontWeight: '600',
    color: PRIMARY,
    marginTop: 4,
  },
  company: {
    fontSize: 13,
    fontWeight: '700',
    color: PRIMARY,
    marginTop: 8,
    backgroundColor: '#ccfbf1',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    overflow: 'hidden',
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    color: '#5f6b76',
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 20,
  },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  statBox: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#99f6e4',
  },
  statNumber: { fontSize: 24, fontWeight: '800', color: PRIMARY },
  statLabel: { fontSize: 12, color: '#5f6b76' },
  card: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  cardText: { fontSize: 14, color: '#134e4a', marginVertical: 2 },
  button: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { color: '#ffffff', fontSize: 15, fontWeight: '800' },
  footer: { marginTop: 24, fontSize: 12, color: '#8a949e' },
});