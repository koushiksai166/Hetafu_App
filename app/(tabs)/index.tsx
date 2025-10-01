import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
const { width, height } = Dimensions.get('window');

export default function WelcomeScreen() {
  const [isNavigating, setIsNavigating] = useState(false);
  
  const handleRegister = () => {
    if (isNavigating) return;
    setIsNavigating(true);
    router.push('/register');
    setTimeout(() => setIsNavigating(false), 1000);
  };

  const handleLogin = () => {
    router.push('/login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      {/* Header Images Collage */}
      <View style={styles.imageContainer}>
        <Image
          source={require('../../assets/images/Contents.png')}
          style={styles.heroImage}
          resizeMode="cover"
        />
      </View>

      {/* Logo and Brand Section */}
      <View style={styles.brandContainer}>
        <View style={styles.logoContainer}>
          <Image
            source={require('../../assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        {/* <Text style={styles.brandName}>hetafu</Text>
        <Text style={styles.tagline}>HEALTH TASTE FUN</Text> */}
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
          <Text style={styles.registerButtonText}>Register</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Log In</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  imageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  heroImage: {
    width: width * 1.0,
    height: height * 0.45,
    borderRadius: 12,
  },
  brandContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  logoContainer: {
    marginBottom: 8,
  },
  logo: {
    width: 200,
    height: 170,
  },
  brandName: {
    fontSize: 54,
    fontWeight: '400',
    color: '#000',
    marginBottom: 8,
    fontFamily: 'System', // Using system font as fallback for Roundhand
  },
  tagline: {
    fontSize: 10,
    fontWeight: '400',
    color: '#000',
    letterSpacing: 1.305,
    textTransform: 'uppercase',
    fontFamily: 'System', // Using system font as fallback for Helvetica Neue
  },
  buttonContainer: {
    paddingHorizontal: 22,
    paddingBottom: 40,
    gap: 16,
  },
  registerButton: {
    backgroundColor: '#0F5061',
    borderRadius: 8,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  registerButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'System',
  },
  loginButton: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#0F5061',
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginButtonText: {
    color: '#0F5061',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'System',
  },
});