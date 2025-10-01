import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { Svg, Path, Circle } from 'react-native-svg';

// Back Arrow SVG Component
const BackArrow = () => (
  <Svg width={36} height={36} viewBox="0 0 36 36" fill="none">
    <Path
      d="M11.7375 19.5L20.1375 27.9L18 30L6 18L18 6L20.1375 8.1L11.7375 16.5H30V19.5H11.7375Z"
      fill="#1D1B20"
    />
  </Svg>
);

// Profile Avatar SVG Component
const ProfileAvatar = () => (
  <Svg width={80} height={80} viewBox="0 0 80 80" fill="none">
    <Circle cx="40" cy="40" r="40" fill="#0F5061" />
    <Circle cx="40" cy="30" r="12" fill="white" />
    <Path
      d="M20 65c0-11 9-20 20-20s20 9 20 20"
      fill="white"
    />
  </Svg>
);

// Right Arrow SVG Component
const RightArrow = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M9 18l6-6-6-6"
      stroke="#8391A1"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// Order History Icon
const OrderIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M3 3h2l.4 2M7 13h10l4-8H5.4m1.6 8L5 3H3m4 10v6a1 1 0 001 1h8a1 1 0 001-1v-6m-10 0h10"
      stroke="#1E232C"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// Profile Icon
const ProfileIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z"
      stroke="#1E232C"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// Location Icon
const LocationIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"
      stroke="#1E232C"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Circle cx="12" cy="10" r="3" stroke="#1E232C" strokeWidth="2" />
  </Svg>
);

// Notification Icon
const NotificationIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"
      stroke="#1E232C"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// Support Icon
const SupportIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"
      stroke="#1E232C"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export default function ProfileScreen() {
  const handleBack = () => {
    router.back();
  };

  const handleOrderHistory = () => {
    console.log('Navigate to Order History');
  };

  const handleProfileDetails = () => {
    console.log('Navigate to Profile Details');
  };

  const handleShippingAddresses = () => {
    console.log('Navigate to Shipping Addresses');
  };

  const handleNotificationSettings = () => {
    console.log('Navigate to Notification Settings');
  };

  const handleSupportHelp = () => {
    console.log('Navigate to Support & Help');
  };

  const handleLogOut = () => {
    router.push('/login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <BackArrow />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Account</Text>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <ProfileAvatar />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>[Dr. Name] / [Clinic Name]</Text>
            <Text style={styles.profileEmail}>doctor@gmail.com</Text>
          </View>
        </View>
        
        {/* Menu Items */}
        <View style={styles.menuContainer}>
          <TouchableOpacity style={styles.menuItem} onPress={handleOrderHistory}>
            <View style={styles.menuLeft}>
              <OrderIcon />
              <Text style={styles.menuText}>Order History</Text>
            </View>
            <RightArrow />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.menuItem} onPress={handleProfileDetails}>
            <View style={styles.menuLeft}>
              <ProfileIcon />
              <Text style={styles.menuText}>Clinic/Profile Details</Text>
            </View>
            <RightArrow />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.menuItem} onPress={handleShippingAddresses}>
            <View style={styles.menuLeft}>
              <LocationIcon />
              <Text style={styles.menuText}>Shipping Addresses</Text>
            </View>
            <RightArrow />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.menuItem} onPress={handleNotificationSettings}>
            <View style={styles.menuLeft}>
              <NotificationIcon />
              <Text style={styles.menuText}>Notification Settings</Text>
            </View>
            <RightArrow />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.menuItem} onPress={handleSupportHelp}>
            <View style={styles.menuLeft}>
              <SupportIcon />
              <Text style={styles.menuText}>Support & Help</Text>
            </View>
            <RightArrow />
          </TouchableOpacity>
        </View>
        
        {/* Log Out Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogOut}>
          <Text style={styles.logoutButtonText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E8ECF4',
  },
  backButton: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1E232C',
    fontFamily: 'System',
  },
  content: {
    flex: 1,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#E8ECF4',
  },
  profileInfo: {
    marginLeft: 16,
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E232C',
    marginBottom: 4,
    fontFamily: 'System',
  },
  profileEmail: {
    fontSize: 14,
    fontWeight: '400',
    color: '#8391A1',
    fontFamily: 'System',
  },
  menuContainer: {
    paddingTop: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E8ECF4',
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E232C',
    marginLeft: 16,
    fontFamily: 'System',
  },
  logoutButton: {
    backgroundColor: '#0F5061',
    borderRadius: 8,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 22,
    marginTop: 32,
    marginBottom: 32,
    height: 56,
  },
  logoutButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'System',
  },
});