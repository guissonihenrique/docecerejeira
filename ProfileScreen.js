import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  Image,
  TouchableOpacity,
  ScrollView,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from './AuthContext';

const ORDER_HISTORY = [
  {
    id: '1',
    date: '20/04/2026',
    total: 'R$ 42,50',
    status: 'Entregue',
    items: '2 itens',
  },
  {
    id: '2',
    date: '15/04/2026',
    total: 'R$ 18,00',
    status: 'Entregue',
    items: '1 item',
  },
  {
    id: '3',
    date: '10/04/2026',
    total: 'R$ 55,00',
    status: 'Cancelado',
    items: '3 itens',
  },
];

export default function ProfileScreen({ navigation }) {
  const { user, logout } = useAuth();
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <Image
              source={require('./assets/reanto.jpeg')}
              style={styles.avatar}
            />
            <TouchableOpacity style={styles.editPhotoBtn}>
              <Ionicons name="camera" size={18} color="#FFF" />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>{user?.name || 'Visitante'}</Text>
          <Text style={styles.userEmail}>{user?.email || 'sem e-mail'}</Text>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Dados Pessoais</Text>
            <TouchableOpacity>
              <Text style={styles.editLink}>Editar</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Ionicons name="location-outline" size={20} color="#A3B18A" />
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoLabel}>Endereço Principal</Text>
                <Text style={styles.infoValue}>
                  Rua das Flores, 123 - Centro
                </Text>
              </View>
            </View>
            <View style={[styles.infoRow, { marginTop: 15 }]}>
              <Ionicons name="call-outline" size={20} color="#A3B18A" />
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoLabel}>Telefone</Text>
                <Text style={styles.infoValue}>(16) 99999-9999</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Histórico de Pedidos</Text>
          {ORDER_HISTORY.map((order) => (
            <TouchableOpacity key={order.id} style={styles.historyCard}>
              <View style={styles.historyIcon}>
                <Ionicons name="cafe-outline" size={24} color="#C27B6B" />
              </View>
              <View style={styles.historyInfo}>
                <Text style={styles.historyDate}>{order.date}</Text>
                <Text style={styles.historyItems}>{order.items}</Text>
              </View>
              <View style={styles.historyRight}>
                <Text style={styles.historyTotal}>{order.total}</Text>
                <Text
                  style={[
                    styles.historyStatus,
                    {
                      color:
                        order.status === 'Cancelado' ? '#E57373' : '#A3B18A',
                    },
                  ]}>
                  {order.status}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => {
            logout();
            navigation.replace('Login');
          }}>
          <Ionicons name="log-out-outline" size={20} color="#E57373" />
          <Text style={styles.logoutText}>Sair da Conta</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDFBF7' },
  header: { alignItems: 'center', paddingVertical: 40, marginTop: 20 },
  avatarContainer: { position: 'relative' },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: '#FFF',
  },
  editPhotoBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#C27B6B',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#4A4A4A',
    marginTop: 15,
    fontFamily: 'serif',
  },
  userEmail: { fontSize: 14, color: '#999', marginTop: 4 },
  section: { paddingHorizontal: 25, marginTop: 30 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#4A4A4A' },
  editLink: { color: '#C27B6B', fontWeight: '600' },
  infoCard: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 15,
    elevation: 2,
    shadowOpacity: 0.05,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center' },
  infoTextContainer: { marginLeft: 15 },
  infoLabel: { fontSize: 12, color: '#999' },
  infoValue: { fontSize: 14, color: '#4A4A4A', fontWeight: '500' },
  historyCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    alignItems: 'center',
    elevation: 1,
  },
  historyIcon: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#FDF2F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  historyInfo: { flex: 1, marginLeft: 15 },
  historyDate: { fontSize: 15, fontWeight: 'bold', color: '#4A4A4A' },
  historyItems: { fontSize: 12, color: '#999' },
  historyRight: { alignItems: 'flex-end' },
  historyTotal: { fontSize: 15, fontWeight: 'bold', color: '#C27B6B' },
  historyStatus: { fontSize: 11, fontWeight: '600', marginTop: 2 },
  logoutBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
    paddingVertical: 15,
    marginHorizontal: 25,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#FEE',
  },
  logoutText: { color: '#E57373', fontWeight: 'bold', marginLeft: 10 },
});
