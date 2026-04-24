import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from './CartContext';

const MENU_DATA = [
  {
    id: '1',
    category: 'Cafés',
    name: 'Cappuccino Cerejeira',
    description: 'Café expresso, leite vaporizado e canela.',
    price: 12.5,
    image:
      'https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: '2',
    category: 'Sobremesas',
    name: 'Bolo de Matcha',
    description: 'Bolo artesanal de chá verde com chocolate branco.',
    price: 18.0,
    image:
      'https://images.unsplash.com/photo-1515037893149-de7f840978e2?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: '3',
    category: 'Lanches',
    name: 'Toast de Abacate',
    description: 'Pão de fermentação natural e ovo poché.',
    price: 22.0,
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=200&auto=format&fit=crop',
  },
];

const CATEGORIES = ['Tudo', 'Cafés', 'Lanches', 'Sobremesas'];

export default function MenuScreen({ navigation }) {
  const { addToCart, cartCount } = useCart();
  const [activeCategory, setActiveCategory] = useState('Tudo');
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const badgeScale = useRef(new Animated.Value(1)).current;

  const handleAdd = (item) => {
    addToCart(item);

    Animated.sequence([
      Animated.timing(badgeScale, {
        toValue: 1.5,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(badgeScale, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const filteredMenu = MENU_DATA.filter((item) => {
    const matchesCategory =
      activeCategory === 'Tudo' || item.category === activeCategory;
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.contentWrapper}>
        <View style={styles.header}>
          {!showSearch ? (
            <>
              <View style={styles.brandRow}>
                <Image
                  source={require('./assets/logo_bolo.png')}
                  style={styles.miniLogo}
                />
                <Text style={styles.title}>Cardápio</Text>
              </View>
              <View style={styles.headerIcons}>
                <TouchableOpacity onPress={() => setShowSearch(true)}>
                  <Ionicons name="search-outline" size={26} color="#C27B6B" />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => navigation.navigate('Cart')}
                  style={styles.cartBtn}>
                  <Ionicons name="cart-outline" size={28} color="#C27B6B" />
                  {cartCount > 0 && (
                    <Animated.View
                      style={[
                        styles.badge,
                        { transform: [{ scale: badgeScale }] },
                      ]}>
                      <Text style={styles.badgeText}>{cartCount}</Text>
                    </Animated.View>
                  )}
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <View style={styles.searchBarContainer}>
              <Ionicons
                name="search"
                size={20}
                color="#C27B6B"
                style={{ marginRight: 10 }}
              />
              <TextInput
                placeholder="O que você deseja hoje?"
                style={styles.searchInput}
                autoFocus
                value={search}
                onChangeText={setSearch}
              />
              <TouchableOpacity
                onPress={() => {
                  setShowSearch(false);
                  setSearch('');
                }}>
                <Ionicons name="close-circle" size={20} color="#999" />
              </TouchableOpacity>
            </View>
          )}
        </View>

        <View style={styles.categoriesContainer}>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={CATEGORIES}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.categoryButton,
                  activeCategory === item && styles.categoryButtonActive,
                ]}
                onPress={() => setActiveCategory(item)}>
                <Text
                  style={[
                    styles.categoryText,
                    activeCategory === item && styles.categoryTextActive,
                  ]}>
                  {item}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>

        <FlatList
          data={filteredMenu}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.itemImage} />
              <View style={styles.cardContent}>
                <View>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemDescription} numberOfLines={2}>
                    {item.description}
                  </Text>
                </View>
                <View style={styles.cardFooter}>
                  <Text style={styles.itemPrice}>
                    R$ {item.price.toFixed(2).replace('.', ',')}
                  </Text>
                  <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => handleAdd(item)}>
                    <Ionicons name="add" size={24} color="#FFF" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDFBF7' },
  contentWrapper: { flex: 1, marginTop: 40 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    height: 60,
    marginBottom: 10,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center' },
  miniLogo: { width: 40, height: 40, marginRight: 10, borderRadius: 20 },
  title: {
    fontSize: 24,
    fontFamily: 'serif',
    color: '#C27B6B',
    fontWeight: 'bold',
  },
  headerIcons: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  searchBarContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 25,
    paddingHorizontal: 15,
    alignItems: 'center',
    height: 45,
    borderWidth: 1,
    borderColor: '#F0EAD6',
  },
  searchInput: { flex: 1, color: '#4A4A4A' },
  cartBtn: { position: 'relative' },
  badge: {
    position: 'absolute',
    right: -6,
    top: -6,
    backgroundColor: '#A3B18A',
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FDFBF7',
  },
  badgeText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },
  categoriesContainer: { paddingLeft: 20, marginVertical: 15 },
  categoryButton: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFF',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#F0EAD6',
  },
  categoryButtonActive: { backgroundColor: '#A3B18A', borderColor: '#A3B18A' },
  categoryText: { color: '#4A4A4A', fontSize: 13 },
  categoryTextActive: { color: '#FFF', fontWeight: 'bold' },
  listContent: { paddingHorizontal: 20, paddingBottom: 40 },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 15,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  itemImage: { width: 110, height: 110 },
  cardContent: { flex: 1, padding: 12, justifyContent: 'space-between' },
  itemName: { fontSize: 16, fontWeight: 'bold', color: '#4A4A4A' },
  itemDescription: { fontSize: 12, color: '#999', marginTop: 2 },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemPrice: { fontSize: 16, color: '#A68A56', fontWeight: '700' },
  addButton: { backgroundColor: '#C27B6B', borderRadius: 10, padding: 4 },
});
