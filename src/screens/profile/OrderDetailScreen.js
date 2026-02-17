import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { ArrowLeft, MapPin, Calendar, CreditCard, ShoppingBag, ChevronRight } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '../../theme/colors';
import typography from '../../theme/typography';
import spacing from '../../theme/spacing';

const OrderDetailScreen = ({ route, navigation }) => {
    const insets = useSafeAreaInsets();
    const { orderId } = route.params || { orderId: '#ORD-7829' };

    // Mock detailed data
    const orderData = {
        id: orderId,
        date: '12 Feb 2026, 02:30 PM',
        status: 'Preparing',
        deliveryAddress: 'H-23, Block B, Green Park, New Delhi, 110016',
        paymentMethod: 'Credit Card',
        items: [
            { id: 1, name: 'Fresh Apples', quantity: 2, price: 180, emoji: '🍎' },
            { id: 2, name: 'Organic Bananas', quantity: 1, price: 60, emoji: '🍌' },
            { id: 3, name: 'Fresh Spinach', quantity: 2, price: 120, emoji: '🥬' },
            { id: 4, name: 'Red Tomatoes', quantity: 1, price: 90, emoji: '🍅' },
        ],
        subtotal: 450,
        deliveryFee: 40,
        discount: 45,
        total: 445
    };

    return (
        <View style={styles.container}>
            <View style={[styles.header, { paddingTop: insets.top + spacing.xs }]}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <ArrowLeft size={24} color={colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.title}>Order Details</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {/* Order Summary Header */}
                <View style={styles.card}>
                    <View style={styles.rowBetween}>
                        <Text style={styles.orderIdText}>{orderData.id}</Text>
                        <View style={[styles.statusBadge, { backgroundColor: colors.primary + '15' }]}>
                            <Text style={[styles.statusText, { color: colors.primary }]}>{orderData.status}</Text>
                        </View>
                    </View>
                    <View style={styles.separator} />
                    <View style={styles.infoRow}>
                        <Calendar size={16} color={colors.textSecondary} />
                        <Text style={styles.infoText}>{orderData.date}</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <CreditCard size={16} color={colors.textSecondary} />
                        <Text style={styles.infoText}>Paid via {orderData.paymentMethod}</Text>
                    </View>
                </View>

                {/* Delivery Address */}
                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Delivery Address</Text>
                    <View style={styles.addressContainer}>
                        <MapPin size={20} color={colors.primary} />
                        <Text style={styles.addressText}>{orderData.deliveryAddress}</Text>
                    </View>
                </View>

                {/* Items List */}
                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Items</Text>
                    {orderData.items.map((item) => (
                        <View key={item.id} style={styles.itemRow}>
                            <View style={styles.itemImageContainer}>
                                <Text style={styles.itemEmoji}>{item.emoji}</Text>
                            </View>
                            <View style={styles.itemDetails}>
                                <Text style={styles.itemName}>{item.name}</Text>
                                <Text style={styles.itemQty}>{item.quantity} x ₹{item.price / item.quantity}</Text>
                            </View>
                            <Text style={styles.itemPrice}>₹{item.price}</Text>
                        </View>
                    ))}
                </View>

                {/* Bill Summary */}
                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Bill Summary</Text>
                    <View style={styles.billRow}>
                        <Text style={styles.billLabel}>Item Total</Text>
                        <Text style={styles.billValue}>₹{orderData.subtotal}</Text>
                    </View>
                    <View style={styles.billRow}>
                        <Text style={styles.billLabel}>Delivery Fee</Text>
                        <Text style={styles.billValue}>₹{orderData.deliveryFee}</Text>
                    </View>
                    <View style={styles.billRow}>
                        <Text style={[styles.billLabel, { color: colors.primary }]}>Discount</Text>
                        <Text style={[styles.billValue, { color: colors.primary }]}>-₹{orderData.discount}</Text>
                    </View>
                    <View style={[styles.separator, { marginVertical: spacing.sm }]} />
                    <View style={styles.billRow}>
                        <Text style={styles.totalLabel}>Bill Total</Text>
                        <Text style={styles.totalValue}>₹{orderData.total}</Text>
                    </View>
                </View>

                <View style={{ height: spacing.xl }} />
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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.md,
        paddingBottom: spacing.md,
        backgroundColor: colors.surface,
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
    scrollContent: {
        padding: spacing.md,
    },
    card: {
        backgroundColor: colors.surface,
        borderRadius: 20,
        padding: spacing.md,
        marginBottom: spacing.md,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
    },
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    orderIdText: {
        ...typography.body,
        fontWeight: '800',
        color: colors.textPrimary,
    },
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 10,
    },
    statusText: {
        ...typography.caption,
        fontWeight: '700',
        textTransform: 'uppercase',
        fontSize: 10,
    },
    separator: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: spacing.md,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.sm,
    },
    infoText: {
        ...typography.body,
        fontSize: 14,
        color: colors.textSecondary,
        marginLeft: spacing.sm,
    },
    sectionTitle: {
        ...typography.body,
        fontWeight: '700',
        color: colors.textPrimary,
        marginBottom: spacing.md,
    },
    addressContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    addressText: {
        ...typography.body,
        fontSize: 14,
        color: colors.textSecondary,
        marginLeft: spacing.sm,
        flex: 1,
        lineHeight: 20,
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    itemImageContainer: {
        width: 50,
        height: 50,
        borderRadius: 12,
        backgroundColor: colors.inputBg,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.md,
    },
    itemEmoji: {
        fontSize: 24,
    },
    itemDetails: {
        flex: 1,
    },
    itemName: {
        ...typography.body,
        fontWeight: '600',
        color: colors.textPrimary,
    },
    itemQty: {
        ...typography.caption,
        color: colors.textSecondary,
        marginTop: 2,
    },
    itemPrice: {
        ...typography.body,
        fontWeight: '700',
        color: colors.textPrimary,
    },
    billRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: spacing.sm,
    },
    billLabel: {
        ...typography.body,
        color: colors.textSecondary,
    },
    billValue: {
        ...typography.body,
        fontWeight: '600',
        color: colors.textPrimary,
    },
    totalLabel: {
        ...typography.subHeading,
        fontWeight: '800',
        color: colors.textPrimary,
    },
    totalValue: {
        ...typography.subHeading,
        fontWeight: '800',
        color: colors.textPrimary,
    },
});

export default OrderDetailScreen;
