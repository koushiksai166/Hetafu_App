import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  ScrollView,
  Modal,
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

// Dropdown Arrow SVG Component
const DropdownArrow = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M7 10l5 5 5-5z"
      fill="#0F5061"
    />
  </Svg>
);

export default function RegisterStep2Screen() {
  const params = useLocalSearchParams();
  const [specialization, setSpecialization] = useState('');
  const [clinicName, setClinicName] = useState('');
  const [clinicAddress, setClinicAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [showStateDropdown, setShowStateDropdown] = useState(false);
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [showPincodeDropdown, setShowPincodeDropdown] = useState(false);

  const specializations = [
    'Endodontist',
    'Orthodontist',
    'Periodontist',
    'Prosthodontist',
    'Pediatric Dentist (Pedodontist)',
    'Oral and Maxillofacial Surgeon',
    'Oral Pathologist/Oral Radiologist',
    'Oral Medicine Specialist',
    'Dental Public Health'
  ];

  const stateData = {
    'Andhra Pradesh': {
      'Visakhapatnam': ['530001', '530002', '530003', '530004', '530005'],
      'Vijayawada': ['520001', '520002', '520003', '520004', '520005'],
      'Guntur': ['522001', '522002', '522003', '522004', '522005'],
      'Nellore': ['524001', '524002', '524003', '524004', '524005'],
      'Kurnool': ['518001', '518002', '518003', '518004', '518005']
    },
    'Arunachal Pradesh': {
      'Itanagar': ['791111', '791112', '791113', '791114', '791115'],
      'Naharlagun': ['791110', '791109', '791108', '791107', '791106'],
      'Pasighat': ['791102', '791103', '791104', '791105', '791101']
    },
    'Assam': {
      'Guwahati': ['781001', '781002', '781003', '781004', '781005'],
      'Silchar': ['788001', '788002', '788003', '788004', '788005'],
      'Dibrugarh': ['786001', '786002', '786003', '786004', '786005'],
      'Jorhat': ['785001', '785002', '785003', '785004', '785005']
    },
    'Bihar': {
      'Patna': ['800001', '800002', '800003', '800004', '800005'],
      'Gaya': ['823001', '823002', '823003', '823004', '823005'],
      'Bhagalpur': ['812001', '812002', '812003', '812004', '812005'],
      'Muzaffarpur': ['842001', '842002', '842003', '842004', '842005']
    },
    'Chhattisgarh': {
      'Raipur': ['492001', '492002', '492003', '492004', '492005'],
      'Bhilai': ['490001', '490002', '490003', '490004', '490005'],
      'Korba': ['495001', '495002', '495003', '495004', '495005']
    },
    'Goa': {
      'Panaji': ['403001', '403002', '403003', '403004', '403005'],
      'Margao': ['403601', '403602', '403603', '403604', '403605'],
      'Vasco da Gama': ['403802', '403803', '403804', '403805', '403806']
    },
    'Gujarat': {
      'Ahmedabad': ['380001', '380002', '380003', '380004', '380005'],
      'Surat': ['395001', '395002', '395003', '395004', '395005'],
      'Vadodara': ['390001', '390002', '390003', '390004', '390005'],
      'Rajkot': ['360001', '360002', '360003', '360004', '360005'],
      'Bhavnagar': ['364001', '364002', '364003', '364004', '364005']
    },
    'Haryana': {
      'Gurugram': ['122001', '122002', '122003', '122004', '122005'],
      'Faridabad': ['121001', '121002', '121003', '121004', '121005'],
      'Panipat': ['132001', '132002', '132003', '132004', '132005'],
      'Ambala': ['134001', '134002', '134003', '134004', '134005']
    },
    'Himachal Pradesh': {
      'Shimla': ['171001', '171002', '171003', '171004', '171005'],
      'Dharamshala': ['176001', '176002', '176003', '176004', '176005'],
      'Solan': ['173001', '173002', '173003', '173004', '173005']
    },
    'Jharkhand': {
      'Ranchi': ['834001', '834002', '834003', '834004', '834005'],
      'Jamshedpur': ['831001', '831002', '831003', '831004', '831005'],
      'Dhanbad': ['826001', '826002', '826003', '826004', '826005']
    },
    'Karnataka': {
      'Bangalore': ['560001', '560002', '560003', '560004', '560005'],
      'Mysore': ['570001', '570002', '570003', '570004', '570005'],
      'Hubli': ['580001', '580002', '580003', '580004', '580005'],
      'Mangalore': ['575001', '575002', '575003', '575004', '575005'],
      'Belgaum': ['590001', '590002', '590003', '590004', '590005']
    },
    'Kerala': {
      'Thiruvananthapuram': ['695001', '695002', '695003', '695004', '695005'],
      'Kochi': ['682001', '682002', '682003', '682004', '682005'],
      'Kozhikode': ['673001', '673002', '673003', '673004', '673005'],
      'Thrissur': ['680001', '680002', '680003', '680004', '680005']
    },
    'Madhya Pradesh': {
      'Bhopal': ['462001', '462002', '462003', '462004', '462005'],
      'Indore': ['452001', '452002', '452003', '452004', '452005'],
      'Gwalior': ['474001', '474002', '474003', '474004', '474005'],
      'Jabalpur': ['482001', '482002', '482003', '482004', '482005']
    },
    'Maharashtra': {
      'Mumbai': ['400001', '400002', '400003', '400004', '400005'],
      'Pune': ['411001', '411002', '411003', '411004', '411005'],
      'Nagpur': ['440001', '440002', '440003', '440004', '440005'],
      'Nashik': ['422001', '422002', '422003', '422004', '422005'],
      'Aurangabad': ['431001', '431002', '431003', '431004', '431005']
    },
    'Manipur': {
      'Imphal': ['795001', '795002', '795003', '795004', '795005'],
      'Thoubal': ['795138', '795139', '795140', '795141', '795142']
    },
    'Meghalaya': {
      'Shillong': ['793001', '793002', '793003', '793004', '793005'],
      'Tura': ['794001', '794002', '794003', '794004', '794005']
    },
    'Mizoram': {
      'Aizawl': ['796001', '796002', '796003', '796004', '796005'],
      'Lunglei': ['796701', '796702', '796703', '796704', '796705']
    },
    'Nagaland': {
      'Kohima': ['797001', '797002', '797003', '797004', '797005'],
      'Dimapur': ['797112', '797113', '797114', '797115', '797116']
    },
    'Odisha': {
      'Bhubaneswar': ['751001', '751002', '751003', '751004', '751005'],
      'Cuttack': ['753001', '753002', '753003', '753004', '753005'],
      'Rourkela': ['769001', '769002', '769003', '769004', '769005']
    },
    'Punjab': {
      'Chandigarh': ['160001', '160002', '160003', '160004', '160005'],
      'Ludhiana': ['141001', '141002', '141003', '141004', '141005'],
      'Amritsar': ['143001', '143002', '143003', '143004', '143005'],
      'Jalandhar': ['144001', '144002', '144003', '144004', '144005']
    },
    'Rajasthan': {
      'Jaipur': ['302001', '302002', '302003', '302004', '302005'],
      'Jodhpur': ['342001', '342002', '342003', '342004', '342005'],
      'Udaipur': ['313001', '313002', '313003', '313004', '313005'],
      'Kota': ['324001', '324002', '324003', '324004', '324005']
    },
    'Sikkim': {
      'Gangtok': ['737101', '737102', '737103', '737104', '737105'],
      'Namchi': ['737126', '737127', '737128', '737129', '737130']
    },
    'Tamil Nadu': {
      'Chennai': ['600001', '600002', '600003', '600004', '600005'],
      'Coimbatore': ['641001', '641002', '641003', '641004', '641005'],
      'Madurai': ['625001', '625002', '625003', '625004', '625005'],
      'Tiruchirappalli': ['620001', '620002', '620003', '620004', '620005'],
      'Salem': ['636001', '636002', '636003', '636004', '636005']
    },
    'Telangana': {
      'Hyderabad': ['500001', '500002', '500003', '500004', '500005'],
      'Warangal': ['506001', '506002', '506003', '506004', '506005'],
      'Nizamabad': ['503001', '503002', '503003', '503004', '503005']
    },
    'Tripura': {
      'Agartala': ['799001', '799002', '799003', '799004', '799005'],
      'Dharmanagar': ['799250', '799251', '799252', '799253', '799254']
    },
    'Uttar Pradesh': {
      'Lucknow': ['226001', '226002', '226003', '226004', '226005'],
      'Kanpur': ['208001', '208002', '208003', '208004', '208005'],
      'Ghaziabad': ['201001', '201002', '201003', '201004', '201005'],
      'Agra': ['282001', '282002', '282003', '282004', '282005'],
      'Meerut': ['250001', '250002', '250003', '250004', '250005']
    },
    'Uttarakhand': {
      'Dehradun': ['248001', '248002', '248003', '248004', '248005'],
      'Haridwar': ['249401', '249402', '249403', '249404', '249405'],
      'Nainital': ['263001', '263002', '263003', '263004', '263005']
    },
    'West Bengal': {
      'Kolkata': ['700001', '700002', '700003', '700004', '700005'],
      'Howrah': ['711101', '711102', '711103', '711104', '711105'],
      'Durgapur': ['713201', '713202', '713203', '713204', '713205'],
      'Asansol': ['713301', '713302', '713303', '713304', '713305']
    },
    'Delhi': {
      'New Delhi': ['110001', '110002', '110003', '110004', '110005'],
      'South Delhi': ['110016', '110017', '110018', '110019', '110020'],
      'North Delhi': ['110006', '110007', '110008', '110009', '110010'],
      'East Delhi': ['110051', '110052', '110053', '110054', '110055'],
      'West Delhi': ['110015', '110018', '110027', '110045', '110058']
    },
    'Jammu and Kashmir': {
      'Srinagar': ['190001', '190002', '190003', '190004', '190005'],
      'Jammu': ['180001', '180002', '180003', '180004', '180005'],
      'Anantnag': ['192101', '192102', '192103', '192104', '192105']
    },
    'Ladakh': {
      'Leh': ['194101', '194102', '194103', '194104', '194105'],
      'Kargil': ['194103', '194104', '194105', '194106', '194107']
    },
    'Puducherry': {
      'Puducherry': ['605001', '605002', '605003', '605004', '605005'],
      'Karaikal': ['609601', '609602', '609603', '609604', '609605']
    }
  };

  const states = Object.keys(stateData).sort();
  const cities = state ? Object.keys(stateData[state] || {}).sort() : [];
  const pincodes = (state && city) ? (stateData[state]?.[city] || []).sort() : [];

  const handleBack = () => {
    router.back();
  };

  const handleSpecializationSelect = (value: string) => {
    setSpecialization(value);
    setShowDropdown(false);
  };

  const handleStateSelect = (value: string) => {
    setState(value);
    setCity('');
    setPincode('');
    setShowStateDropdown(false);
  };

  const handleCitySelect = (value: string) => {
    setCity(value);
    setPincode('');
    setShowCityDropdown(false);
  };

  const handlePincodeSelect = (value: string) => {
    setPincode(value);
    setShowPincodeDropdown(false);
  };

  const handleRegister = () => {
    if (specialization && clinicName && clinicAddress && city && state && pincode) {
      router.push('/profile');
    }
  };

  const handleLogin = () => {
    router.push('/login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      <KeyboardWrapper>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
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
                <View style={styles.progressActive} />
              </View>
            </View>
            
            {/* Form */}
            <View style={styles.formContainer}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Specialization*</Text>
                <TouchableOpacity 
                  style={styles.dropdownButton}
                  onPress={() => setShowDropdown(true)}
                >
                  <Text style={[styles.dropdownText, !specialization && styles.placeholderText]}>
                    {specialization || 'Select your specialization'}
                  </Text>
                  <View style={styles.dropdownIcon}>
                    <DropdownArrow />
                  </View>
                </TouchableOpacity>
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Clinic name*</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your clinic name"
                  placeholderTextColor="#8391A1"
                  value={clinicName}
                  onChangeText={setClinicName}
                />
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Clinic Address*</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your clinic address"
                  placeholderTextColor="#8391A1"
                  value={clinicAddress}
                  onChangeText={setClinicAddress}
                />
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.label}>State*</Text>
                <TouchableOpacity 
                  style={styles.dropdownButton}
                  onPress={() => setShowStateDropdown(true)}
                >
                  <Text style={[styles.dropdownText, !state && styles.placeholderText]}>
                    {state || 'Select your state'}
                  </Text>
                  <View style={styles.dropdownIcon}>
                    <DropdownArrow />
                  </View>
                </TouchableOpacity>
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.label}>City*</Text>
                <TouchableOpacity 
                  style={[styles.dropdownButton, !state && styles.disabledButton]}
                  onPress={() => state && setShowCityDropdown(true)}
                  disabled={!state}
                >
                  <Text style={[styles.dropdownText, (!city || !state) && styles.placeholderText]}>
                    {city || (state ? 'Select your city' : 'Select state first')}
                  </Text>
                  <View style={styles.dropdownIcon}>
                    <DropdownArrow />
                  </View>
                </TouchableOpacity>
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Pincode*</Text>
                <TouchableOpacity 
                  style={[styles.dropdownButton, (!state || !city) && styles.disabledButton]}
                  onPress={() => (state && city) && setShowPincodeDropdown(true)}
                  disabled={!state || !city}
                >
                  <Text style={[styles.dropdownText, (!pincode || !state || !city) && styles.placeholderText]}>
                    {pincode || (state && city ? 'Select your pincode' : 'Select city first')}
                  </Text>
                  <View style={styles.dropdownIcon}>
                    <DropdownArrow />
                  </View>
                </TouchableOpacity>
              </View>
              
              <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
                <Text style={styles.registerButtonText}>Register</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Login Link */}
          <TouchableOpacity onPress={handleLogin}>
            <Text style={styles.loginText}>
              Already have an account? <Text style={styles.loginLink}>Log In</Text>
            </Text>
          </TouchableOpacity>
        </View>
        </ScrollView>
      </KeyboardWrapper>
      
      {/* Specialization Modal */}
      <Modal
        visible={showDropdown}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowDropdown(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowDropdown(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Specialization</Text>
            <ScrollView style={styles.modalScroll}>
              {specializations.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.modalItem}
                  onPress={() => handleSpecializationSelect(item)}
                >
                  <Text style={styles.modalItemText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* State Modal */}
      <Modal
        visible={showStateDropdown}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowStateDropdown(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowStateDropdown(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select State</Text>
            <ScrollView style={styles.modalScroll}>
              {states.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.modalItem}
                  onPress={() => handleStateSelect(item)}
                >
                  <Text style={styles.modalItemText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* City Modal */}
      <Modal
        visible={showCityDropdown}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowCityDropdown(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowCityDropdown(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select City</Text>
            <ScrollView style={styles.modalScroll}>
              {cities.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.modalItem}
                  onPress={() => handleCitySelect(item)}
                >
                  <Text style={styles.modalItemText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Pincode Modal */}
      <Modal
        visible={showPincodeDropdown}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowPincodeDropdown(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowPincodeDropdown(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Pincode</Text>
            <ScrollView style={styles.modalScroll}>
              {pincodes.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.modalItem}
                  onPress={() => handlePincodeSelect(item)}
                >
                  <Text style={styles.modalItemText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },

  scrollView: {
    flex: 1,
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
  dropdownButton: {
    backgroundColor: '#F7F8F9',
    borderWidth: 1,
    borderColor: '#E8ECF4',
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 18,
    paddingRight: 50,
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownText: {
    fontSize: 15,
    fontWeight: '400',
    color: '#1E232C',
    fontFamily: 'System',
    flex: 1,
  },
  placeholderText: {
    color: '#8391A1',
  },
  dropdownIcon: {
    position: 'absolute',
    right: 18,
    top: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 20,
    width: '85%',
    maxHeight: '70%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E232C',
    fontFamily: 'System',
    marginBottom: 16,
    textAlign: 'center',
  },
  modalScroll: {
    maxHeight: 300,
  },
  modalItem: {
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F7F8F9',
  },
  modalItemText: {
    fontSize: 16,
    fontWeight: '400',
    color: '#1E232C',
    fontFamily: 'System',
  },
  disabledButton: {
    backgroundColor: '#F0F0F0',
    opacity: 0.6,
  },
  registerButton: {
    backgroundColor: '#0F5061',
    borderRadius: 8,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    marginTop: 16,
  },
  registerButtonText: {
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
});