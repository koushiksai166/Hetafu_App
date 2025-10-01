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
import { router, useLocalSearchParams } from 'expo-router';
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

// Eye Icon SVG Component
const EyeIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"
      fill="#8391A1"
    />
  </Svg>
);

export default function PasswordScreen() {
  const { email } = useLocalSearchParams();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  // Check if the input is a mobile number (contains only digits)
  const isMobileNumber = email && /^\d+$/.test(email.toString());
  const displayText = isMobileNumber ? `+91 ${email}` : email;
  const buttonText = isMobileNumber ? 'Sign In' : 'Log In';

  const handleBack = () => {
    router.back();
  };

  const handleLogin = () => {
    if (password.trim()) {
      router.push('/productCatalog');
    }
  };

  const handleForgotPassword = () => {
    router.push('/forgot-password');
  };

  const handleGetOTP = () => {
    console.log('Get OTP');
  };

  const handleRegister = () => {
    console.log('Navigate to register');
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
            <Text style={styles.title}>To sign in, enter your password</Text>
            
            <View style={styles.emailContainer}>
              <Text style={styles.emailText}>{displayText || 'xyz@gmail.com'}</Text>
              <TouchableOpacity onPress={handleBack}>
                <Text style={styles.changeText}>Change</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                placeholderTextColor="#8391A1"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity 
                style={styles.eyeIcon}
                onPress={() => setShowPassword(!showPassword)}
              >
                <EyeIcon />
              </TouchableOpacity>
            </View>
            
            <TouchableOpacity onPress={handleForgotPassword}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
              <Text style={styles.loginButtonText}>{buttonText}</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.otpButton} onPress={handleGetOTP}>
              <Text style={styles.otpButtonText}>Get an OTP</Text>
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
    marginBottom: 26,
    fontFamily: 'System',
  },
  emailContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  emailText: {
    fontSize: 16,
    fontWeight: '400',
    color: '#8391A1',
    fontFamily: 'System',
  },
  changeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F5061',
    fontFamily: 'System',
    textDecorationLine: 'underline',
  },
  inputContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#F7F8F9',
    borderWidth: 1,
    borderColor: '#E8ECF4',
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 18,
    paddingRight: 50,
    fontSize: 15,
    fontWeight: '400',
    color: '#1E232C',
    fontFamily: 'System',
    height: 56,
  },
  eyeIcon: {
    position: 'absolute',
    right: 18,
    top: 16,
  },
  forgotText: {
    fontSize: 15,
    fontWeight: '400',
    color: '#8391A1',
    textAlign: 'right',
    marginBottom: 16,
    fontFamily: 'System',
  },
  loginButton: {
    backgroundColor: '#0F5061',
    borderRadius: 8,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    marginBottom: 16,
  },
  loginButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'System',
  },
  otpButton: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#0F5061',
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
  },
  otpButtonText: {
    color: '#0F5061',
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