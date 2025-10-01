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
  Image,
} from 'react-native';
import { Svg, Path, Circle } from 'react-native-svg';
import { router } from 'expo-router';

// Search Icon SVG Component
const SearchIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
    <Path
      d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM19 19l-4.35-4.35"
      stroke="#8391A1"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// Filter Icon SVG Component
const FilterIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M3 7h18M6 12h12M9 17h6"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </Svg>
);

// Profile Icon SVG Component
const ProfileIcon = () => (
  <Svg width={40} height={40} viewBox="0 0 40 40" fill="none">
    <Circle cx="20" cy="20" r="20" fill="#0F5061" />
    <Circle cx="20" cy="15" r="6" fill="white" />
    <Path
      d="M10 32c0-5.5 4.5-10 10-10s10 4.5 10 10"
      fill="white"
    />
  </Svg>
);

export default function ProductCatalogScreen() {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Items');
  const [quantities, setQuantities] = useState<{[key: number]: number}>({});

  const categories = ['All Items', 'Mouthwashes', 'Dentasmarts'];

  const products = [
    {
      id: 1,
      name: 'Dental Kit',
      description: 'Fun, sugar-free candy designed for kids\' oral health—protecting gums, freshening breath, and supporting healthy teeth as they grow.',
      price: 4999,
      image: require('../assets/images/product.png'),
    },
    {
      id: 2,
      name: 'Junior Smarts',
      description: 'Fun, sugar-free candy designed for kids\' oral health—protecting gums, freshening breath, and supporting healthy teeth as they grow.',
      price: 4999,
      image: require('../assets/images/product.png'),
    },
    {
      id: 3,
      name: 'Junior Smarts',
      description: 'Fun, sugar-free candy designed for kids\' oral health—protecting gums, freshening breath, and supporting healthy teeth as they grow.',
      price: 4999,
      image: require('../assets/images/product.png'),
    },
    {
      id: 4,
      name: 'Junior Smarts',
      description: 'Fun, sugar-free candy designed for kids\' oral health—protecting gums, freshening breath, and supporting healthy teeth as they grow.',
      price: 4999,
      image: require('../assets/images/product.png'),
    },
  ];

  const updateQuantity = (productId: number, change: number) => {
    setQuantities(prev => ({
      ...prev,
      [productId]: Math.max(0, (prev[productId] || 0) + change)
    }));
  };

  const getTotalItems = () => {
    return Object.values(quantities).reduce((sum: number, qty: number) => sum + qty, 0);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, Welcome 👋</Text>
          <Text style={styles.doctorName}>Doctor/Clinic name</Text>
        </View>
        <TouchableOpacity onPress={() => router.push('/profile')}>
          <ProfileIcon />
        </TouchableOpacity>
      </View>

      {/* Search and Filter */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <SearchIcon />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#8391A1"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <FilterIcon />
        </TouchableOpacity>
      </View>

      {/* Categories */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryButton,
              selectedCategory === category && styles.categoryButtonActive
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text style={[
              styles.categoryText,
              selectedCategory === category && styles.categoryTextActive
            ]}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Products Grid */}
      <ScrollView style={styles.productsContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.productsGrid}>
          {products.map((product) => (
            <View key={product.id} style={styles.productCard}>
              <View style={styles.packLabel}>
                <Text style={styles.packLabelText}>Pack of 20</Text>
              </View>
              
              <Image source={product.image} style={styles.productImage} resizeMode="contain" />
              
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.productDescription}>{product.description}</Text>
              
              {/* Pack Options */}
              <View style={styles.packOptions}>
                <TouchableOpacity style={styles.packOption}>
                  <Text style={styles.packOptionText}>Pack of 1</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.packOption}>
                  <Text style={styles.packOptionText}>Pack of 10</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.packOptionActive}>
                  <Text style={styles.packOptionActiveText}>Pack of 20</Text>
                </TouchableOpacity>
              </View>
              
              <Text style={styles.productPrice}>₹ {product.price.toLocaleString()}</Text>
              
              {/* Quantity Controls */}
              <View style={styles.quantityContainer}>
                <TouchableOpacity 
                  style={styles.quantityButton}
                  onPress={() => updateQuantity(product.id, -1)}
                >
                  <Text style={styles.quantityButtonText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.quantityText}>{quantities[product.id] || 0}</Text>
                <TouchableOpacity 
                  style={styles.quantityButton}
                  onPress={() => updateQuantity(product.id, 1)}
                >
                  <Text style={styles.quantityButtonText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Checkout Button */}
      {getTotalItems() > 0 && (
        <TouchableOpacity style={styles.checkoutButton}>
          <Text style={styles.checkoutButtonText}>Checkout</Text>
        </TouchableOpacity>
      )}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  greeting: {
    fontSize: 14,
    fontWeight: '400',
    color: '#8391A1',
    fontFamily: 'System',
  },
  doctorName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E232C',
    fontFamily: 'System',
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 12,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F8F9',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: '400',
    color: '#1E232C',
    fontFamily: 'System',
  },
  filterButton: {
    backgroundColor: '#0F5061',
    borderRadius: 12,
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  categoryButton: {
    backgroundColor: '#F7F8F9',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginRight: 12,
    height: 36,
    justifyContent: 'center',
  },
  categoryButtonActive: {
    backgroundColor: '#0F5061',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#8391A1',
    fontFamily: 'System',
  },
  categoryTextActive: {
    color: '#FFF',
  },
  productsContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  productCard: {
    width: '48%',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  packLabel: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#D4A574',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    zIndex: 1,
  },
  packLabelText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FFF',
    fontFamily: 'System',
  },
  productImage: {
    width: '100%',
    height: 100,
    marginBottom: 6,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E232C',
    fontFamily: 'System',
    marginBottom: 4,
  },
  productDescription: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8391A1',
    fontFamily: 'System',
    lineHeight: 16,
    marginBottom: 8,
  },
  packOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginBottom: 8,
  },
  packOption: {
    backgroundColor: '#F7F8F9',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  packOptionActive: {
    backgroundColor: '#E91E63',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  packOptionText: {
    fontSize: 10,
    fontWeight: '500',
    color: '#8391A1',
    fontFamily: 'System',
  },
  packOptionActiveText: {
    fontSize: 10,
    fontWeight: '500',
    color: '#FFF',
    fontFamily: 'System',
  },
  productPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E232C',
    fontFamily: 'System',
    marginBottom: 8,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F7F8F9',
    borderRadius: 20,
    paddingVertical: 8,
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  quantityButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E232C',
    fontFamily: 'System',
  },
  quantityText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E232C',
    fontFamily: 'System',
    marginHorizontal: 20,
    minWidth: 20,
    textAlign: 'center',
  },
  checkoutButton: {
    backgroundColor: '#0F5061',
    borderRadius: 12,
    paddingVertical: 16,
    marginHorizontal: 20,
    marginBottom: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkoutButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
    fontFamily: 'System',
  },
});