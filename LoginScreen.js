import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from './AuthContext';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isLogin, setIsLogin] = useState(true);

  const handleAuth = () => {
    if (email.includes('@') && email.includes('.')) {
      login(email, isLogin ? 'Renato' : name);
      navigation.replace('Main');
    } else {
      alert('Por favor, insira um e-mail válido.');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Image
            source={require('./assets/logo_bolo.png')}
            style={styles.miniLogo}
          />
          <Text style={styles.welcomeText}>
            {isLogin ? 'Bem-vindo de volta!' : 'Crie sua conta'}
          </Text>
          <Text style={styles.subText}>
            {isLogin
              ? 'Sentiu saudades do seu café?'
              : 'Junte-se à nossa cafeteria artesanal'}
          </Text>
        </View>

        <View style={styles.form}>
          {!isLogin && (
            <TextInput
              placeholder="Nome Completo"
              style={styles.input}
              placeholderTextColor="#999"
              onChangeText={setName}
            />
          )}

          <TextInput
            placeholder="E-mail"
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#999"
            onChangeText={setEmail}
          />

          <TextInput
            placeholder="Senha"
            style={styles.input}
            secureTextEntry
            placeholderTextColor="#999"
          />

          <TouchableOpacity style={styles.mainButton} onPress={handleAuth}>
            <Text style={styles.buttonText}>
              {isLogin ? 'ENTRAR' : 'CADASTRAR'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
            <Text style={styles.toggleText}>
              {isLogin
                ? 'Não tem uma conta? Cadastre-se'
                : 'Já tem conta? Faça Login'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.socialSection}>
          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>ou use</Text>
            <View style={styles.divider} />
          </View>

          <View style={styles.socialButtons}>
            <TouchableOpacity style={styles.socialIcon}>
              <Ionicons name="logo-google" size={24} color="#DB4437" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialIcon}>
              <Ionicons name="logo-facebook" size={24} color="#4267B2" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialIcon}>
              <Ionicons name="logo-apple" size={24} color="#000" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDFBF7',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 30,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  miniLogo: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 24,
    color: '#C27B6B',
    fontFamily: 'serif',
    fontWeight: 'bold',
  },
  subText: {
    fontSize: 14,
    color: '#A3B18A',
    marginTop: 5,
  },
  form: {
    width: '100%',
  },
  input: {
    backgroundColor: '#FFF',
    height: 55,
    borderRadius: 15,
    paddingHorizontal: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#F0EAD6',
    fontSize: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  mainButton: {
    backgroundColor: '#C27B6B',
    height: 55,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    elevation: 3,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  toggleText: {
    textAlign: 'center',
    marginTop: 20,
    color: '#4A4A4A',
    fontSize: 14,
  },
  socialSection: {
    marginTop: 40,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  dividerText: {
    marginHorizontal: 10,
    color: '#999',
    fontSize: 12,
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
  },
  socialIcon: {
    width: 50,
    height: 50,
    backgroundColor: '#FFF',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F0EAD6',
  },
});
