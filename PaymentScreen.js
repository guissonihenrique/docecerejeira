import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from './CartContext';

export default function PaymentScreen({ route, navigation }) {
  const { totalValue } = route.params || { totalValue: 0 };
  const { clearCart, saveOrderId, lastOrderId } = useCart();
  const [method, setMethod] = useState('card');
  const [isFinished, setIsFinished] = useState(false);

  const handlePayment = () => {
    const randomId = Math.floor(1000 + Math.random() * 9000);
    const newOrderCode = `DC-${randomId}`;

    saveOrderId(newOrderCode);
    setIsFinished(true);
    clearCart();
  };

  const handleCopyPix = () => {
    Alert.alert('Pix', 'Chave copiada com sucesso!');
  };

  if (isFinished) {
    return (
      <View style={styles.successContainer}>
        <Ionicons name="checkmark-circle" size={100} color="#A3B18A" />
        <Text style={styles.successTitle}>Pedido Confirmado!</Text>
        <Text style={styles.successSub}>O número do seu pedido é:</Text>
        <Text style={styles.orderNumber}>{lastOrderId || '#DC-0000'}</Text>

        <TouchableOpacity
          style={styles.mainButton}
          onPress={() => navigation.navigate('Main', { screen: 'Status' })}>
          <Text style={styles.buttonText}>ACOMPANHAR STATUS</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={28} color="#C27B6B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pagamento</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>Valor a pagar</Text>
          <Text style={styles.totalAmount}>
            R$ {totalValue.toFixed(2).replace('.', ',')}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Escolha o método</Text>
        <View style={styles.methodSelector}>
          <TouchableOpacity
            style={[
              styles.methodBtn,
              method === 'card' && styles.methodBtnActive,
            ]}
            onPress={() => setMethod('card')}>
            <Ionicons
              name="card-outline"
              size={24}
              color={method === 'card' ? '#FFF' : '#C27B6B'}
            />
            <Text
              style={[
                styles.methodText,
                method === 'card' && styles.methodTextActive,
              ]}>
              Cartão
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.methodBtn,
              method === 'pix' && styles.methodBtnActive,
            ]}
            onPress={() => setMethod('pix')}>
            <Ionicons
              name="qr-code-outline"
              size={24}
              color={method === 'pix' ? '#FFF' : '#C27B6B'}
            />
            <Text
              style={[
                styles.methodText,
                method === 'pix' && styles.methodTextActive,
              ]}>
              Pix
            </Text>
          </TouchableOpacity>
        </View>

        {method === 'card' ? (
          <View style={styles.cardForm}>
            <TextInput
              placeholder="Nome impresso no cartão"
              style={styles.input}
              placeholderTextColor="#999"
            />
            <TextInput
              placeholder="Número do cartão"
              style={styles.input}
              keyboardType="numeric"
              placeholderTextColor="#999"
            />
            <View style={styles.row}>
              <TextInput
                placeholder="Validade (MM/AA)"
                style={[styles.input, { flex: 1, marginRight: 10 }]}
                keyboardType="numeric"
                maxLength={5}
              />
              <TextInput
                placeholder="CVV"
                style={[styles.input, { flex: 1 }]}
                keyboardType="numeric"
                maxLength={3}
                secureTextEntry
              />
            </View>
          </View>
        ) : (
          <View style={styles.pixContainer}>
            <Text style={styles.pixInfo}>
              Ao finalizar, um código Pix será gerado para o pagamento.
            </Text>
            <View style={styles.qrPlaceholder}>
              <Ionicons name="qr-code" size={150} color="#4A4A4A" />
            </View>
            <TouchableOpacity style={styles.copyBtn} onPress={handleCopyPix}>
              <Text style={styles.copyText}>Copiar Chave Pix</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.mainButton} onPress={handlePayment}>
          <Text style={styles.buttonText}>FINALIZAR COMPRA</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDFBF7' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    marginTop: 40,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4A4A4A',
    fontFamily: 'serif',
  },
  content: { padding: 20 },
  totalCard: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 30,
    elevation: 2,
  },
  totalLabel: { color: '#999', fontSize: 14, marginBottom: 5 },
  totalAmount: { fontSize: 32, fontWeight: 'bold', color: '#C27B6B' },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4A4A4A',
    marginBottom: 15,
  },
  methodSelector: { flexDirection: 'row', gap: 15, marginBottom: 30 },
  methodBtn: {
    flex: 1,
    height: 60,
    borderRadius: 15,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#F0EAD6',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  methodBtnActive: { backgroundColor: '#C27B6B', borderColor: '#C27B6B' },
  methodText: { color: '#C27B6B', fontWeight: '600' },
  methodTextActive: { color: '#FFF' },
  input: {
    backgroundColor: '#FFF',
    height: 55,
    borderRadius: 15,
    paddingHorizontal: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#F0EAD6',
  },
  row: { flexDirection: 'row' },
  pixContainer: { alignItems: 'center', padding: 20 },
  pixInfo: { textAlign: 'center', color: '#666', marginBottom: 20 },
  qrPlaceholder: {
    padding: 20,
    backgroundColor: '#FFF',
    borderRadius: 20,
    marginBottom: 20,
  },
  copyBtn: { padding: 10 },
  copyText: { color: '#A3B18A', fontWeight: 'bold' },
  footer: {
    padding: 20,
    backgroundColor: '#FFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  mainButton: {
    backgroundColor: '#C27B6B',
    height: 55,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  successContainer: {
    flex: 1,
    backgroundColor: '#FDFBF7',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  successTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#4A4A4A',
    marginTop: 20,
    fontFamily: 'serif',
  },
  successSub: { color: '#999', marginTop: 10 },
  orderNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#C27B6B',
    marginVertical: 20,
  },
});
