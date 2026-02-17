import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Alert } from 'react-native';
import { ShoppingBag, Plus, Minus, ArrowRight, Tag, X } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCart } from '../../context/CartContext';
import colors from '../../theme/colors';
import typography from '../../theme/typography';
import spacing from '../../theme/spacing';
import AppButton from '../../components/common/AppButton';

const CartScreen = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const {
        cartItems,
        addToCart,
        removeFromCart,
        cartTotal,
        totalItems,
        applyPromoCode,
        removePromoCode,
        appliedPromo,
        subtotal,
        discountAmount
    } = useCart();

    const [promoInput, setPromoInput] = useState('');

    const handleApplyPromo = () => {
        if (!promoInput.trim()) return;
        const result = applyPromoCode(promoInput);
        if (result.success) {
            setPromoInput('');
            Alert.alert('Success', result.message);
        } else {
            Alert.alert('Error', result.message);
        }
    };

    const renderCartItem = ({ item }) => (
        <View style={styles.cartItem}>
            <View style={styles.itemIconContainer}>
                <Text style={styles.itemEmoji}>{item.image}</Text>
            </View>
            <View style={styles.itemDetails}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemWeight}>{item.weight}</Text>
                <Text style={styles.itemPrice}>₹{item.price}</Text>
            </View>
            <View style={styles.quantityContainer}>
                <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => removeFromCart(item.id)}
                >
                    <Minus size={16} color={colors.primary} />
                </TouchableOpacity>
                <Text style={styles.quantityText}>{item.quantity}</Text>
                <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => addToCart(item)}
                >
                    <Plus size={16} color={colors.primary} />
                </TouchableOpacity>
            </View>
        </View>
    );

    if (cartItems.length === 0) {
        return (
            <View style={[styles.container, { paddingTop: insets.top + spacing.md }]}>
                <View style={styles.header}>
                    <Text style={styles.title}>My Cart</Text>
                </View>

                <View style={styles.emptyContainer}>
                    <View style={styles.iconCircle}>
                        <ShoppingBag size={40} color={colors.primary} />
                    </View>
                    <Text style={styles.emptyTitle}>Your cart is empty</Text>
                    <Text style={styles.emptySubtitle}>Looks like you haven't added anything to your cart yet.</Text>

                    <AppButton
                        title="Start Shopping"
                        onPress={() => navigation.navigate('Home')}
                        style={styles.button}
                    />
                </View>
            </View>
        );
    }

    return (
        <View style={[styles.container, { paddingTop: insets.top + spacing.md }]}>
            <View style={styles.header}>
                <Text style={styles.title}>My Cart</Text>
                <Text style={styles.itemCount}>{totalItems} {totalItems === 1 ? 'item' : 'items'}</Text>
            </View>

            <FlatList
                data={cartItems}
                renderItem={renderCartItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ListFooterComponent={
                    <View style={styles.promoSection}>
                        <Text style={styles.promoTitle}>Promo Code</Text>
                        {!appliedPromo ? (
                            <View style={styles.promoInputContainer}>
                                <Tag size={20} color={colors.textSecondary} style={styles.promoIcon} />
                                <TextInput
                                    style={styles.promoInput}
                                    placeholder="Enter promo code (SAVE10, FRESH20)"
                                    placeholderTextColor={colors.textSecondary}
                                    value={promoInput}
                                    onChangeText={setPromoInput}
                                    autoCapitalize="characters"
                                />
                                <TouchableOpacity
                                    style={[styles.applyButton, !promoInput.trim() && styles.applyButtonDisabled]}
                                    onPress={handleApplyPromo}
                                    disabled={!promoInput.trim()}
                                >
                                    <Text style={styles.applyButtonText}>Apply</Text>
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <View style={styles.appliedPromoContainer}>
                                <View style={styles.appliedPromoLeft}>
                                    <Tag size={20} color={colors.primary} />
                                    <Text style={styles.appliedPromoText}>
                                        Code <Text style={styles.bold}>{appliedPromo.code}</Text> applied!
                                    </Text>
                                </View>
                                <TouchableOpacity onPress={removePromoCode}>
                                    <X size={20} color={colors.textSecondary} />
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                }
            />

            <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.xl * 2 }]}>
                <View style={styles.billDetails}>
                    <View style={styles.billRow}>
                        <Text style={styles.billLabel}>Item Total</Text>
                        <Text style={styles.billValue}>₹{subtotal}</Text>
                    </View>
                    {discountAmount > 0 && (
                        <View style={styles.billRow}>
                            <Text style={styles.billLabel}>Promo Discount</Text>
                            <Text style={[styles.billValue, { color: colors.primary }]}>-₹{discountAmount}</Text>
                        </View>
                    )}
                    <View style={styles.billRow}>
                        <Text style={styles.billLabel}>Delivery Fee</Text>
                        <Text style={[styles.billValue, { color: colors.primary }]}>FREE</Text>
                    </View>
                    <View style={[styles.billRow, styles.totalRow]}>
                        <Text style={styles.totalLabel}>To Pay</Text>
                        <Text style={styles.totalValue}>₹{cartTotal}</Text>
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.checkoutButton}
                    activeOpacity={0.9}
                    onPress={() => navigation.navigate('Address')}
                >
                    <View>
                        <Text style={styles.checkoutPrice}>₹{cartTotal}</Text>
                        <Text style={styles.checkoutLabel}>TOTAL</Text>
                    </View>
                    <View style={styles.checkoutRight}>
                        <Text style={styles.checkoutText}>Proceed to Checkout</Text>
                        <ArrowRight size={20} color={colors.surface} />
                    </View>
                </TouchableOpacity>
            </View>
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
        flexDirection: 'row',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        marginBottom: spacing.lg,
    },
    title: {
        ...typography.heading,
        color: colors.textPrimary,
    },
    itemCount: {
        ...typography.caption,
        color: colors.textSecondary,
    },
    listContent: {
        paddingHorizontal: spacing.md,
        paddingBottom: 250, // Space for footer
    },
    cartItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        padding: spacing.md,
        borderRadius: 16,
        marginBottom: spacing.md,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    itemIconContainer: {
        width: 60,
        height: 60,
        borderRadius: 12,
        backgroundColor: colors.surfaceHighlight, // Fresh mint background
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.md,
        borderWidth: 1,
        borderColor: colors.border, // Soft green border
    },
    itemEmoji: {
        fontSize: 24,
    },
    itemDetails: {
        flex: 1,
    },
    itemName: {
        ...typography.body,
        fontWeight: '700',
        color: colors.textPrimary,
    },
    itemWeight: {
        ...typography.caption,
        color: colors.textSecondary,
    },
    itemPrice: {
        ...typography.body,
        fontWeight: '600',
        color: colors.textPrimary,
        marginTop: 2,
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.inputBg,
        borderRadius: 8,
        padding: 4,
    },
    quantityButton: {
        padding: 4,
    },
    quantityText: {
        ...typography.body,
        fontWeight: '700',
        color: colors.textPrimary,
        marginHorizontal: spacing.sm,
        minWidth: 20,
        textAlign: 'center',
    },
    promoSection: {
        backgroundColor: colors.surface,
        padding: spacing.md,
        borderRadius: 16,
        marginBottom: spacing.md,
    },
    promoTitle: {
        ...typography.body,
        fontWeight: '700',
        color: colors.textPrimary,
        marginBottom: spacing.sm,
    },
    promoInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.inputBg,
        borderRadius: 12,
        paddingHorizontal: spacing.sm,
        height: 50,
    },
    promoIcon: {
        marginRight: spacing.xs,
    },
    promoInput: {
        flex: 1,
        ...typography.body,
        color: colors.textPrimary,
    },
    applyButton: {
        backgroundColor: colors.primary,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
        borderRadius: 8,
    },
    applyButtonDisabled: {
        backgroundColor: colors.textSecondary,
    },
    applyButtonText: {
        ...typography.body,
        color: colors.surface,
        fontWeight: '700',
        fontSize: 12,
    },
    appliedPromoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: colors.primary + '10',
        padding: spacing.md,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.primary + '30',
        borderStyle: 'dashed',
    },
    appliedPromoLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    appliedPromoText: {
        ...typography.body,
        color: colors.textPrimary,
        marginLeft: spacing.sm,
    },
    bold: {
        fontWeight: '800',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: spacing.xl * 2,
    },
    iconCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: colors.primary + '10',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.lg,
    },
    emptyTitle: {
        ...typography.subHeading,
        fontWeight: '700',
        color: colors.textPrimary,
        marginBottom: spacing.xs,
    },
    emptySubtitle: {
        ...typography.body,
        color: colors.textSecondary,
        textAlign: 'center',
        paddingHorizontal: spacing.xl,
        marginBottom: spacing.xl,
    },
    button: {
        width: '60%',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: colors.surface,
        paddingHorizontal: spacing.md,
        paddingTop: spacing.md,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    billDetails: {
        marginBottom: spacing.md,
    },
    billRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: spacing.xs,
    },
    billLabel: {
        ...typography.caption,
        color: colors.textSecondary,
    },
    billValue: {
        ...typography.caption,
        color: colors.textPrimary,
        fontWeight: '600',
    },
    totalRow: {
        marginTop: spacing.xs,
        paddingTop: spacing.xs,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    totalLabel: {
        ...typography.body,
        fontWeight: '700',
        color: colors.textPrimary,
    },
    totalValue: {
        ...typography.body,
        fontWeight: '800',
        color: colors.textPrimary,
    },
    checkoutButton: {
        backgroundColor: colors.primary,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
    },
    checkoutPrice: {
        ...typography.subHeading,
        color: colors.surface,
        fontWeight: '800',
    },
    checkoutLabel: {
        ...typography.caption,
        color: colors.surface,
        fontSize: 10,
        fontWeight: '700',
    },
    checkoutRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkoutText: {
        ...typography.body,
        color: colors.surface,
        fontWeight: '700',
        marginRight: spacing.xs,
    },
});

export default CartScreen;
