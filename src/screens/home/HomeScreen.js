import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { Search, User, ChevronDown, X } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '../../theme/colors';
import typography from '../../theme/typography';
import spacing from '../../theme/spacing';
import { categories } from '../../data/categories';
import { products } from '../../data/products';
import { useCart } from '../../context/CartContext';
import ProductCard from '../../components/cards/ProductCard';

const HomeScreen = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const { addToCart } = useCart();
    const [query, setQuery] = useState('');
    const [filteredProducts, setFilteredProducts] = useState(products);

    useEffect(() => {
        if (query.trim().length > 0) {
            const results = products.filter(product =>
                product.name.toLowerCase().includes(query.toLowerCase()) ||
                product.category.toLowerCase().includes(query.toLowerCase())
            );
            setFilteredProducts(results);
        } else {
            setFilteredProducts(products); // Reset to all products when query is empty
        }
    }, [query]);

    const renderCategory = ({ item }) => (
        <TouchableOpacity
            style={styles.categoryItem}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('Category', { categoryName: item.name })}
        >
            <View style={styles.categoryIconContainer}>
                <Text style={styles.categoryIcon}>{item.icon}</Text>
            </View>
            <Text style={styles.categoryName}>{item.name}</Text>
        </TouchableOpacity>
    );

    const Header = () => (
        <View style={[styles.header, { paddingTop: insets.top + spacing.xs }]}>
            <View style={styles.locationContainer}>
                <View style={styles.deliveryInfo}>
                    <Text style={styles.deliveryTime}>Deliver in 10 mins</Text>
                    <View style={styles.locationRow}>
                        <Text style={styles.locationText} numberOfLines={1}>Home • Sector 21, Gurugram</Text>
                        <ChevronDown size={14} color={colors.textPrimary} />
                    </View>
                </View>
                <TouchableOpacity
                    style={styles.profileButton}
                    onPress={() => navigation.navigate('Profile')}
                >
                    <User size={24} color={colors.textPrimary} />
                </TouchableOpacity>
            </View>

            <View style={styles.searchBar}>
                <Search size={20} color={colors.textSecondary} style={styles.searchIcon} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search for fruits, vegetables, milk..."
                    placeholderTextColor={colors.textSecondary}
                    value={query}
                    onChangeText={setQuery}
                />
                {query.length > 0 && (
                    <TouchableOpacity onPress={() => setQuery('')}>
                        <X size={20} color={colors.textSecondary} />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            {/* Sticky Header */}
            <Header />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {/* Only show Category Section if no search query */}
                {query.length === 0 && (
                    <View style={styles.categoriesSection}>
                        <FlatList
                            data={categories}
                            renderItem={renderCategory}
                            keyExtractor={(item) => item.id}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.categoriesList}
                        />
                    </View>
                )}

                {/* Product Grid Section */}
                <View style={styles.productsSection}>
                    <Text style={styles.sectionTitle}>
                        {query.length > 0 ? `Results for "${query}"` : 'Fresh Products'}
                    </Text>

                    {filteredProducts.length > 0 ? (
                        <View style={styles.productGrid}>
                            {filteredProducts.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    onAdd={(p) => addToCart(p)}
                                />
                            ))}
                        </View>
                    ) : (
                        <View style={styles.noResultsContainer}>
                            <Text style={styles.noResultsEmoji}>🔍</Text>
                            <Text style={styles.noResultsText}>No products found</Text>
                        </View>
                    )}

                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        paddingHorizontal: spacing.md,
        paddingTop: spacing.sm,
        paddingBottom: spacing.md,
        backgroundColor: colors.surface,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        zIndex: 10,
    },
    locationContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    deliveryInfo: {
        flex: 1,
        marginRight: spacing.md,
    },
    deliveryTime: {
        ...typography.label,
        color: colors.textPrimary,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    locationText: {
        ...typography.caption,
        color: colors.textSecondary,
        marginRight: 4,
    },
    profileButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.inputBg,
        justifyContent: 'center',
        alignItems: 'center',
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF', // Pure white to stand out
        borderRadius: 24, // softer pills
        paddingHorizontal: spacing.md,
        height: 52,
        // Add visible border and shadow
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: colors.primary, // tinted shadow
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    searchIcon: {
        marginRight: spacing.sm,
    },
    searchInput: {
        flex: 1,
        ...typography.body,
        fontSize: 14,
        color: colors.textPrimary,
        height: '100%',
    },
    scrollContent: {
        paddingBottom: spacing.xl,
    },
    categoriesSection: {
        paddingVertical: spacing.md,
        backgroundColor: colors.surface,
        marginBottom: spacing.sm,
    },
    categoriesList: {
        flex: 1,
        justifyContent: 'space-around',
        paddingHorizontal: spacing.md,
    },
    categoryItem: {
        alignItems: 'center',
    },
    categoryIconContainer: {
        width: 64,
        height: 64,
        borderRadius: 24, // Squircle shape
        backgroundColor: colors.surface, // Clean white bg
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.xs,
        // Add subtle pop
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    categoryIcon: {
        fontSize: 30,
    },
    categoryName: {
        ...typography.caption,
        fontWeight: '600',
        color: colors.textPrimary,
    },
    productsSection: {
        padding: spacing.md,
    },
    sectionTitle: {
        ...typography.subHeading,
        color: colors.textPrimary,
        marginBottom: spacing.md,
    },
    productGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    noResultsContainer: {
        alignItems: 'center',
        paddingTop: spacing.xl,
    },
    noResultsEmoji: {
        fontSize: 40,
        marginBottom: spacing.sm,
    },
    noResultsText: {
        ...typography.body,
        color: colors.textSecondary,
    },
});

export default HomeScreen;
