import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet, Animated } from 'react-native';

export default function SplashScreen({ navigation }) {
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={{ opacity: fadeAnim, alignItems: 'center' }}>
        <Image
          source={require('./assets/logo_bolo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>DOCE CEREJEIRA</Text>
        <Text style={styles.subtitle}>CAFETERIA E SORVETERIA</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fffdf2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 220,
    height: 220,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    color: '#C27B6B',
    fontFamily: 'serif',
    letterSpacing: 3,
    fontWeight: '300',
  },
  subtitle: {
    fontSize: 12,
    color: '#A3B18A',
    letterSpacing: 2,
    marginTop: 8,
  },
});
