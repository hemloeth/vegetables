import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, FlatList } from 'react-native';
import { ArrowLeft, ShoppingCart } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '../../theme/colors';
import typography from '../../theme/typography';
import spacing from '../../theme/spacing';
import { useCart } from '../../context/CartContext';
import { products } from '../../data/products';
import ProductCard from '../../components/cards/ProductCard';

const CategoryScreen = ({ route, navigation }) => {
    const { categoryName } = route.params;
    const insets = useSafeAreaInsets();
    const { addToCart } = useCart();

    const filteredProducts = products.filter(p => p.category === categoryName);

    const Header = () => (
        <View style={[styles.header, { paddingTop: insets.top + spacing.xs }]}>
            <TouchableOpacity
                style={styles.backButton}
                onPress={() => navigation.goBack()}
            >
                <ArrowLeft size={24} color={colors.textPrimary} />
            </TouchableOpacity>

            <Text style={styles.title}>{categoryName}</Text>

            <TouchableOpacity
                style={styles.cartButton}
                onPress={() => navigation.navigate('Cart')}
            >
                <ShoppingCart size={24} color={colors.textPrimary} />
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <Header />

            <FlatList
                data={filteredProducts}
                renderItem={({ item }) => (
                    <ProductCard
                        product={item}
                        onAdd={(p) => addToCart(p)}
                    />
                )}
                keyExtractor={(item) => item.id}
                numColumns={2}
                contentContainerStyle={styles.listContent}
                columnWrapperStyle={styles.columnWrapper}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No products found in this category.</Text>
                    </View>
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.md,
        paddingBottom: spacing.md,
        backgroundColor: colors.surface,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        ...typography.subHeading,
        fontWeight: '700',
        color: colors.textPrimary,
    },
    cartButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContent: {
        padding: spacing.md,
        paddingBottom: spacing.xl,
    },
    columnWrapper: {
        justifyContent: 'space-between',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: spacing.xl * 2,
    },
    emptyText: {
        ...typography.body,
        color: colors.textSecondary,
    },
});

export default CategoryScreen;
