import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from './CartContext';

const STATUS_STEPS = [
  { id: 1, label: 'Pedido Recebido', icon: 'receipt-outline' },
  { id: 2, label: 'Em Preparo', icon: 'restaurant-outline' },
  { id: 3, label: 'Pronto para Retirada', icon: 'bag-check-outline' },
  { id: 4, label: 'Entregue', icon: 'checkmark-done-circle-outline' },
];

export default function OrderStatusScreen({ navigation }) {
  const { lastOrderId } = useCart();
  const [currentStep, setCurrentStep] = useState(2);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Cardápio')}>
          <Ionicons name="close" size={28} color="#C27B6B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Acompanhar Pedido</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.estimateCard}>
          <Text style={styles.estimateLabel}>Tempo estimado</Text>
          <Text style={styles.estimateTime}>15 - 25 min</Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: '45%' }]} />
          </View>
        </View>

        <View style={styles.timeline}>
          {STATUS_STEPS.map((step, index) => {
            const isActive = step.id <= currentStep;
            const isLast = index === STATUS_STEPS.length - 1;

            return (
              <View key={step.id} style={styles.stepContainer}>
                <View style={styles.leftColumn}>
                  <View
                    style={[
                      styles.circle,
                      isActive ? styles.circleActive : styles.circleInactive,
                    ]}>
                    <Ionicons
                      name={step.icon}
                      size={20}
                      color={isActive ? '#FFF' : '#CCC'}
                    />
                  </View>
                  {!isLast && (
                    <View
                      style={[
                        styles.line,
                        step.id < currentStep
                          ? styles.lineActive
                          : styles.lineInactive,
                      ]}
                    />
                  )}
                </View>
                <View style={styles.rightColumn}>
                  <Text
                    style={[
                      styles.stepLabel,
                      isActive ? styles.labelActive : styles.labelInactive,
                    ]}>
                    {step.label}
                  </Text>
                  {isActive && step.id === currentStep && (
                    <Text style={styles.stepSubLabel}>
                      Estamos preparando o seu pedido com carinho.
                    </Text>
                  )}
                </View>
              </View>
            );
          })}
        </View>

        <View style={styles.detailsContainer}>
          <View style={styles.detailRow}>
            <Text style={styles.detailText}>
              Pedido: {lastOrderId ? lastOrderId : 'Nenhum pedido ativo'}
            </Text>
            <TouchableOpacity>
              <Text style={styles.helpText}>Precisa de ajuda?</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.navigate('Cardápio')}>
            <Text style={styles.backButtonText}>VOLTAR PARA O INÍCIO</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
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
  scrollContent: { padding: 25, paddingBottom: 100 },
  estimateCard: {
    backgroundColor: '#FFF',
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 3,
    marginBottom: 40,
  },
  estimateLabel: { color: '#999', fontSize: 14, marginBottom: 5 },
  estimateTime: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#C27B6B',
    marginBottom: 15,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#F0EAD6',
    width: '100%',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: { height: '100%', backgroundColor: '#A3B18A' },
  timeline: { paddingLeft: 10, marginBottom: 30 },
  stepContainer: { flexDirection: 'row', height: 80 },
  leftColumn: { alignItems: 'center', marginRight: 20 },
  circle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleActive: { backgroundColor: '#A3B18A' },
  circleInactive: {
    backgroundColor: '#FFF',
    borderWidth: 2,
    borderColor: '#F0EAD6',
  },
  line: { width: 2, flex: 1, marginVertical: -5 },
  lineActive: { backgroundColor: '#A3B18A' },
  lineInactive: { backgroundColor: '#F0EAD6' },
  rightColumn: { paddingTop: 8, flex: 1 },
  stepLabel: { fontSize: 16, fontWeight: '600' },
  labelActive: { color: '#4A4A4A' },
  labelInactive: { color: '#CCC' },
  stepSubLabel: { fontSize: 12, color: '#A3B18A', marginTop: 2 },
  detailsContainer: {
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#F0EAD6',
    paddingTop: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  detailText: { color: '#999', fontSize: 14 },
  helpText: { color: '#C27B6B', fontWeight: 'bold', fontSize: 14 },
  backButton: {
    height: 55,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#C27B6B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: { color: '#C27B6B', fontWeight: 'bold', letterSpacing: 1 },
});
