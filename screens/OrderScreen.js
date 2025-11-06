// screens/OrderScreen.js
import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

const mockOrders = [
  { id: '1', service: 'URide', date: '30 Okt 2025', status: 'Selesai' },
  { id: '2', service: 'UFood', date: '29 Okt 2025', status: 'Dalam Perjalanan' },
  { id: '3', service: 'UPulsa', date: '28 Okt 2025', status: 'Selesai' },
];

export default function OrderScreen() {
  const renderItem = ({ item }) => (
    <View style={styles.orderCard}>
      <Text style={styles.service}>{item.service}</Text>
      <Text style={styles.date}>{item.date}</Text>
      <Text style={[
        styles.status,
        { color: item.status === 'Selesai' ? '#009966' : '#FFA500' }
      ]}>
        {item.status}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Riwayat Pesanan</Text>
      <FlatList
        data={mockOrders}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#009966',
    marginBottom: 20,
  },
  orderCard: {
    backgroundColor: '#f9f9f9',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#eee',
  },
  service: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  status: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});