import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { router } from 'expo-router';
import { Svg, Path } from 'react-native-svg';

// Success Check Icon SVG Component
const SuccessIcon = () => (
  <Svg width={80} height={80} viewBox="0 0 80 80" fill="none">
    <Path
      d="M40 0C17.9086 0 0 17.9086 0 40C0 62.0914 17.9086 80 40 80C62.0914 80 80 62.0914 80 40C80 17.9086 62.0914 0 40 0ZM32.5 57.5L15 40L20.875 34.125L32.5 45.75L59.125 19.125L65 25L32.5 57.5Z"
      fill="#22C55E"
    />
    <Path
      d="M32.5 45.75L20.875 34.125L15 40L32.5 57.5L65 25L59.125 19.125L32.5 45.75Z"
      fill="white"
    />
  </Svg>
);

export default function PasswordSuccessScreen() {
  const handleBackToLogin = () => {
    router.push('/login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      <View style={styles.content}>
        <View style={styles.centerContent}>
          <View style={styles.iconContainer}>
            <SuccessIcon />
          </View>
          
          <Text style={styles.title}>Password Changed!</Text>
          <Text style={styles.subtitle}>
            Your password has been changed successfully.
          </Text>
          
          <TouchableOpacity style={styles.loginButton} onPress={handleBackToLogin}>
            <Text style={styles.loginButtonText}>Back to Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerContent: {
    alignItems: 'center',
    width: '100%',
  },
  iconContainer: {
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1E232C',
    lineHeight: 41.6,
    letterSpacing: -0.32,
    marginBottom: 16,
    fontFamily: 'System',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#8391A1',
    lineHeight: 24,
    marginBottom: 48,
    fontFamily: 'System',
    textAlign: 'center',
  },
  loginButton: {
    backgroundColor: '#0F5061',
    borderRadius: 8,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    width: '100%',
  },
  loginButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'System',
  },
});