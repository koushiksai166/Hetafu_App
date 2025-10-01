import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { router } from 'expo-router';
import { Svg, Path } from 'react-native-svg';
import KeyboardWrapper from '@/components/KeyboardWrapper';

// Back Arrow SVG Component
const BackArrow = () => (
  <Svg width={36} height={36} viewBox="0 0 36 36" fill="none">
    <Path
      d="M11.7375 19.5L20.1375 27.9L18 30L6 18L18 6L20.1375 8.1L11.7375 16.5H30V19.5H11.7375Z"
      fill="#1D1B20"
    />
  </Svg>
);

export default function CreatePasswordScreen() {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleBack = () => {
    router.back();
  };

  const handleResetPassword = () => {
    if (newPassword && confirmPassword && newPassword === confirmPassword) {
      router.push('/password-success');
    }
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
            <Text style={styles.title}>Create new password</Text>
            <Text style={styles.subtitle}>
              Your new password must be unique from those previously used.
            </Text>
            
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="New Password"
                placeholderTextColor="#8391A1"
                value={newPassword}
                onChangeText={setNewPassword}
                secureTextEntry={true}
                autoCapitalize="none"
              />
            </View>
            
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Confirm Password"
                placeholderTextColor="#8391A1"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={true}
                autoCapitalize="none"
              />
            </View>
            
            <TouchableOpacity style={styles.resetButton} onPress={handleResetPassword}>
              <Text style={styles.resetButtonText}>Reset Password</Text>
            </TouchableOpacity>
          </View>
        </View>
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
    paddingBottom: 88,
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
    marginBottom: 8,
    fontFamily: 'System',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#8391A1',
    lineHeight: 24,
    marginBottom: 32,
    fontFamily: 'System',
  },
  inputContainer: {
    marginBottom: 16,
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
  resetButton: {
    backgroundColor: '#0F5061',
    borderRadius: 8,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    marginTop: 16,
  },
  resetButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'System',
  },
});