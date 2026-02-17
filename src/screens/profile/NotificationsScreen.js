import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Bell, ArrowLeft, Tag, Package, Star } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '../../theme/colors';
import typography from '../../theme/typography';
import spacing from '../../theme/spacing';

const NotificationsScreen = ({ navigation }) => {
    const insets = useSafeAreaInsets();

    const notifications = [
        {
            id: '1',
            title: 'Order Delivered! 🚚',
            message: 'Your order #ORD-7756 has been delivered. Quality check passed!',
            time: '2 hours ago',
            icon: Package,
            color: colors.primary,
        },
        {
            id: '2',
            title: 'Special Offer! 🍓',
            message: 'Get 50% off on fresh strawberries today. Use code STRAW50.',
            time: 'Yesterday',
            icon: Tag,
            color: '#FF4081',
        },
        {
            id: '3',
            title: 'Rate your experience',
            message: 'How was your recent order? Your feedback helps us grow!',
            time: '2 days ago',
            icon: Star,
            color: '#FFC107',
        },
    ];

    const renderNotification = ({ item }) => {
        const Icon = item.icon;
        return (
            <TouchableOpacity style={styles.notificationCard}>
                <View style={[styles.iconBox, { backgroundColor: item.color + '15' }]}>
                    <Icon size={20} color={item.color} />
                </View>
                <View style={styles.content}>
                    <Text style={styles.titleText}>{item.title}</Text>
                    <Text style={styles.messageText}>{item.message}</Text>
                    <Text style={styles.timeText}>{item.time}</Text>
                </View>
            </TouchableOpacity>
        );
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
                <Text style={styles.title}>Notifications</Text>
                <View style={{ width: 40 }} />
            </View>

            <FlatList
                data={notifications}
                renderItem={renderNotification}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Bell size={60} color={colors.border} />
                        <Text style={styles.emptyText}>No notifications</Text>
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
    notificationCard: {
        flexDirection: 'row',
        backgroundColor: colors.surface,
        padding: spacing.md,
        borderRadius: 16,
        marginBottom: spacing.md,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
    },
    iconBox: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.md,
    },
    content: {
        flex: 1,
    },
    titleText: {
        ...typography.body,
        fontWeight: '700',
        color: colors.textPrimary,
        marginBottom: 2,
    },
    messageText: {
        ...typography.caption,
        color: colors.textSecondary,
        lineHeight: 18,
        marginBottom: 8,
    },
    timeText: {
        ...typography.caption,
        fontSize: 10,
        color: colors.textSecondary,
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

export default NotificationsScreen;
