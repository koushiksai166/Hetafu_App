import React, { useState, useRef } from 'react';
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

export default function OTPVerificationScreen() {
  const { email } = useLocalSearchParams();
  const [otp, setOtp] = useState(['', '', '', '']);
  const inputRefs = useRef([]);
  
  // Check if the input is a mobile number (contains only digits)
  const isMobileNumber = email && /^\d+$/.test(email.toString());
  const displayText = isMobileNumber ? `+91 ${email}` : email;
  const subtitleText = isMobileNumber 
    ? 'Enter the verification code we just sent on your mobile number.'
    : 'Enter the verification code we just sent on your email address.';

  const handleBack = () => {
    router.back();
  };

  const handleOtpChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e, index) => {
    // Handle backspace to go to previous input
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyCode = () => {
    const otpCode = otp.join('');
    if (otpCode.length === 4) {
      router.push('/create-password');
    }
  };

  const handleResend = () => {
    console.log('Resend OTP');
    // Add resend logic here
  };

  const handleChangeEmail = () => {
    router.back();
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
            <Text style={styles.title}>OTP Verification</Text>
            <Text style={styles.subtitle}>
              {subtitleText}
            </Text>
            
            <View style={styles.emailContainer}>
              <Text style={styles.emailText}>{displayText || 'xyz@gmail.com'}</Text>
              <TouchableOpacity onPress={handleChangeEmail}>
                <Text style={styles.changeText}>Change</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.otpContainer}>
              {otp.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref) => (inputRefs.current[index] = ref)}
                  style={styles.otpInput}
                  value={digit}
                  onChangeText={(value) => handleOtpChange(value, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                  keyboardType="numeric"
                  maxLength={1}
                  textAlign="center"
                />
              ))}
            </View>
            
            <TouchableOpacity style={styles.verifyButton} onPress={handleVerifyCode}>
              <Text style={styles.verifyButtonText}>Verify Code</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Resend Link */}
        <TouchableOpacity onPress={handleResend}>
          <Text style={styles.resendText}>
            Didn't received code? <Text style={styles.resendLink}>Resend</Text>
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
    flex: 1,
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
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
    gap: 16,
  },
  otpInput: {
    flex: 1,
    height: 60,
    borderWidth: 2,
    borderColor: '#0F5061',
    borderRadius: 8,
    fontSize: 24,
    fontWeight: '600',
    color: '#1E232C',
    fontFamily: 'System',
    backgroundColor: '#FFF',
  },
  verifyButton: {
    backgroundColor: '#0F5061',
    borderRadius: 8,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
  },
  verifyButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'System',
  },
  resendText: {
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '400',
    color: '#1E232C',
    lineHeight: 21,
    letterSpacing: 0.15,
    fontFamily: 'System',
  },
  resendLink: {
    color: '#0F5061',
    fontWeight: '700',
  },
});