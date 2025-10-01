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

// Eye Icon SVG Component
const EyeIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"
      fill="#8391A1"
    />
  </Svg>
);

// Info Icon SVG Component
const InfoIcon = () => (
  <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
    <Path
      d="M8 0C3.6 0 0 3.6 0 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm0 12c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1zm1-3H7V5h2v4z"
      fill="#0F5061"
    />
  </Svg>
);

export default function RegisterScreen() {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleBack = () => {
    router.back();
  };

  const handleNext = () => {
    if (fullName && mobile && email && password) {
      router.push(`/register-step2?fullName=${encodeURIComponent(fullName)}&mobile=${encodeURIComponent(mobile)}&email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`);
    }
  };

  const handleLogin = () => {
    router.push('/login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      <KeyboardWrapper>
        <View style={styles.content}>
          <View style={styles.header}>
            {/* Back Button */}
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <BackArrow />
            </TouchableOpacity>
            
            {/* Title and Progress */}
            <View style={styles.titleContainer}>
              <Text style={styles.title}>Welcome, Doctor!</Text>
              <Text style={styles.subtitle}>Let's Get Started</Text>
              
              {/* Progress Bar */}
              <View style={styles.progressContainer}>
                <View style={styles.progressActive} />
                <View style={styles.progressInactive} />
              </View>
            </View>
            
            {/* Form */}
            <View style={styles.formContainer}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Full name*</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your name"
                  placeholderTextColor="#8391A1"
                  value={fullName}
                  onChangeText={setFullName}
                  autoCapitalize="words"
                />
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Mobile number*</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your mobile number"
                  placeholderTextColor="#8391A1"
                  value={mobile}
                  onChangeText={setMobile}
                  keyboardType="phone-pad"
                />
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email*</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your email address"
                  placeholderTextColor="#8391A1"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Password*</Text>
                <View style={styles.passwordContainer}>
                  <TextInput
                    style={styles.passwordInput}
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
                
                <View style={styles.passwordHint}>
                  <InfoIcon />
                  <Text style={styles.hintText}>Passwords must be at least 6 characters.</Text>
                </View>
              </View>
              
              <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
                <Text style={styles.nextButtonText}>Next</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Login Link */}
          <View style={styles.loginLinkContainer}>
            <TouchableOpacity onPress={handleLogin}>
              <Text style={styles.loginText}>
                Already have an account? <Text style={styles.loginLink}>Log In</Text>
              </Text>
            </TouchableOpacity>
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

  content: {
    minHeight: 700,
    paddingHorizontal: 22,
    paddingTop: 60,
    paddingBottom: 88,
  },
  header: {
    marginBottom: 40,
  },
  backButton: {
    marginBottom: 27,
    alignSelf: 'flex-start',
  },
  titleContainer: {
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1E232C',
    lineHeight: 41.6,
    letterSpacing: -0.32,
    fontFamily: 'System',
  },
  subtitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1E232C',
    lineHeight: 41.6,
    letterSpacing: -0.32,
    marginBottom: 24,
    fontFamily: 'System',
  },
  progressContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  progressActive: {
    flex: 1,
    height: 4,
    backgroundColor: '#0F5061',
    borderRadius: 2,
  },
  progressInactive: {
    flex: 1,
    height: 4,
    backgroundColor: '#E8ECF4',
    borderRadius: 2,
  },
  formContainer: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E232C',
    fontFamily: 'System',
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
  passwordContainer: {
    position: 'relative',
  },
  passwordInput: {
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
  passwordHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  hintText: {
    fontSize: 14,
    fontWeight: '400',
    color: '#8391A1',
    fontFamily: 'System',
  },
  nextButton: {
    backgroundColor: '#0F5061',
    borderRadius: 8,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    marginTop: 16,
  },
  nextButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'System',
  },
  loginText: {
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '400',
    color: '#1E232C',
    lineHeight: 21,
    letterSpacing: 0.15,
    fontFamily: 'System',
  },
  loginLink: {
    color: '#0F5061',
    fontWeight: '700',
  },
  loginLinkContainer: {
    marginTop: 60,
  },
});