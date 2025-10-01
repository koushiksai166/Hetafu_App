import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { Svg, Path } from 'react-native-svg';
import KeyboardWrapper from '@/components/KeyboardWrapper';

const { width } = Dimensions.get('window');

// Back Arrow SVG Component
const BackArrow = () => (
  <Svg width={36} height={36} viewBox="0 0 36 36" fill="none">
    <Path
      d="M11.7375 19.5L20.1375 27.9L18 30L6 18L18 6L20.1375 8.1L11.7375 16.5H30V19.5H11.7375Z"
      fill="#1D1B20"
    />
  </Svg>
);

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [isNavigating, setIsNavigating] = useState(false);

  const handleBack = () => {
    router.back();
  };

  const handleLogin = () => {
    if (email.trim()) {
      router.push(`/password?email=${encodeURIComponent(email)}`);
    }
  };

  const handleRegister = () => {
    if (isNavigating) return;
    setIsNavigating(true);
    router.push('/register');
    setTimeout(() => setIsNavigating(false), 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      <KeyboardWrapper contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
        <View style={styles.header}>
          {/* Back Button */}
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <BackArrow />
          </TouchableOpacity>
          
          {/* Title and Form */}
          <View style={styles.formContainer}>
            <Text style={styles.title}>Welcome Back, Doctor!</Text>
            
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Enter your email or mobile number"
                placeholderTextColor="#8391A1"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
              />
            </View>
            
            <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
              <Text style={styles.loginButtonText}>Log In</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Register Link */}
        <TouchableOpacity onPress={handleRegister}>
          <Text style={styles.registerText}>
            Don't have an account? <Text style={styles.registerLink}>Register Now</Text>
          </Text>
        </TouchableOpacity>
        </View>
      </KeyboardWrapper>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 60,
  },
  content: {
    minHeight: 600,
    justifyContent: 'space-between',
  },
  header: {
    marginBottom: 40,
  },
  backButton: {
    marginBottom: 27,
    alignSelf: 'flex-start',
  },
  formContainer: {
    gap: 26,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1E232C',
    lineHeight: 41.6,
    letterSpacing: -0.32,
    marginBottom: 26,
    fontFamily: 'System',
  },
  inputContainer: {
    marginBottom: 32,
  },
  input: {
    backgroundColor: '#F7F8F9',
    borderWidth: 1,
    borderColor: '#E8ECF4',
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 18,
    fontSize: 15,
    fontWeight: '400',
    color: '#1E232C',
    fontFamily: 'System',
    height: 56,
  },
  loginButton: {
    backgroundColor: '#0F5061',
    borderRadius: 8,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
  },
  loginButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'System',
  },
  registerText: {
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '400',
    color: '#1E232C',
    lineHeight: 21,
    letterSpacing: 0.15,
    fontFamily: 'System',
  },
  registerLink: {
    color: '#0F5061',
    fontWeight: '700',
  },
});
