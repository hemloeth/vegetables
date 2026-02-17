import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { ShoppingBag, ChevronRight, ArrowLeft, Clock } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '../../theme/colors';
import typography from '../../theme/typography';
import spacing from '../../theme/spacing';

const MyOrdersScreen = ({ navigation }) => {
    const insets = useSafeAreaInsets();

    const orders = [
        {
            id: '#ORD-7829',
            date: '12 Feb 2026, 02:30 PM',
            amount: '₹450',
            status: 'Preparing',
            items: 'Apples, Bananas, Spinach',
            statusColor: colors.primary,
        },
        {
            id: '#ORD-7820',
            date: '10 Feb 2026, 11:15 AM',
            amount: '₹320',
            status: 'Delivered',
            items: 'Tomato, Potato, Onion',
            statusColor: '#4CAF50',
        },
        {
            id: '#ORD-7756',
            date: '05 Feb 2026, 06:45 PM',
            amount: '₹890',
            status: 'Delivered',
            items: 'Mangoes, Grapes, Oranges',
            statusColor: '#4CAF50',
        },
    ];

    const renderOrderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.orderCard}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('OrderDetail', { orderId: item.id })}
        >
            <View style={styles.orderHeader}>
                <View style={styles.orderIdGroup}>
                    <ShoppingBag size={18} color={colors.textSecondary} />
                    <Text style={styles.orderId}>{item.id}</Text>
                </View>
                <View style={styles.headerRight}>
                    <View style={[styles.statusBadge, { backgroundColor: item.statusColor + '15' }]}>
                        <Text style={[styles.statusText, { color: item.statusColor }]}>{item.status}</Text>
                    </View>
                    <ChevronRight size={18} color={colors.textSecondary} style={styles.chevronIcon} />
                </View>
            </View>

            <View style={styles.orderDetails}>
                <Text style={styles.itemsList} numberOfLines={1}>{item.items}</Text>
                <View style={styles.orderFooter}>
                    <View style={styles.dateGroup}>
                        <Clock size={14} color={colors.textSecondary} />
                        <Text style={styles.dateText}>{item.date}</Text>
                    </View>
                    <Text style={styles.amountText}>{item.amount}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={[styles.header, { paddingTop: insets.top + spacing.xs }]}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <ArrowLeft size={24} color={colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.title}>My Orders</Text>
                <View style={{ width: 40 }} />
            </View>

            <FlatList
                data={orders}
                renderItem={renderOrderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <ShoppingBag size={60} color={colors.border} />
                        <Text style={styles.emptyText}>No orders yet</Text>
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
    listContent: {
        padding: spacing.md,
    },
    orderCard: {
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: spacing.md,
        marginBottom: spacing.md,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
    },
    orderHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.sm,
    },
    orderIdGroup: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    orderId: {
        ...typography.body,
        fontWeight: '700',
        color: colors.textPrimary,
        marginLeft: spacing.xs,
    },
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    statusText: {
        ...typography.caption,
        fontWeight: '700',
        fontSize: 10,
    },
    orderDetails: {
        marginTop: spacing.xs,
    },
    itemsList: {
        ...typography.body,
        fontSize: 13,
        color: colors.textSecondary,
        marginBottom: 8,
    },
    orderFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    dateGroup: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    dateText: {
        ...typography.caption,
        fontSize: 11,
        color: colors.textSecondary,
        marginLeft: 4,
    },
    amountText: {
        ...typography.body,
        fontWeight: '800',
        color: colors.textPrimary,
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    chevronIcon: {
        marginLeft: spacing.xs,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 100,
    },
    emptyText: {
        ...typography.body,
        color: colors.textSecondary,
        marginTop: spacing.md,
    },
});

export default MyOrdersScreen;
