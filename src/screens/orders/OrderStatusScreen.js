import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { MapPin, Clock, Phone, ChevronRight, CheckCircle2, Package, Truck, Home } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '../../theme/colors';
import typography from '../../theme/typography';
import spacing from '../../theme/spacing';
import AppButton from '../../components/common/AppButton';

const OrderStatusScreen = ({ navigation }) => {
    const insets = useSafeAreaInsets();

    const orderDetails = {
        id: '#ORD-7829',
        time: '12-15 mins',
        address: 'H-23, Block B, Green Park, New Delhi',
        items: [
            { name: 'Fresh Apples', quantity: 2 },
            { name: 'Organic Bananas', quantity: 1 }
        ]
    };

    return (
        <View style={styles.container}>
            {/* Map Placeholder */}
            <View style={styles.mapContainer}>
                <View style={styles.mapInner}>
                    <View style={styles.mapOverlay}>
                        <View style={styles.riderMarker}>
                            <Truck size={24} color={colors.surface} />
                        </View>
                        <View style={styles.destinationMarker}>
                            <MapPin size={24} color={colors.primary} />
                        </View>
                    </View>
                    {/* In a real app, use react-native-maps here */}
                    <View style={styles.mapGrid} />
                </View>

                {/* Header Overlay */}
                <View style={[styles.headerOverlay, { paddingTop: insets.top + spacing.xs }]}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.navigate('Home')}
                    >
                        <Home size={24} color={colors.textPrimary} />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView
                style={styles.detailsContainer}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Time & Status */}
                <View style={styles.statusCard}>
                    <View style={styles.timeSection}>
                        <Clock size={20} color={colors.primary} />
                        <Text style={styles.timeText}>Arriving in {orderDetails.time}</Text>
                    </View>
                    <View style={styles.progressBar}>
                        <View style={[styles.progressStep, styles.completedStep]}>
                            <CheckCircle2 size={16} color={colors.primary} />
                            <Text style={styles.stepText}>Ordered</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={[styles.progressStep, styles.activeStep]}>
                            <Package size={16} color={colors.primary} />
                            <Text style={styles.stepText}>Preparing</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.progressStep}>
                            <Truck size={16} color={colors.textSecondary} />
                            <Text style={styles.stepText}>On way</Text>
                        </View>
                    </View>
                </View>

                {/* Rider Info */}
                <View style={styles.riderCard}>
                    <View style={styles.riderAvatar}>
                        <Text style={styles.avatarEmoji}>👨‍🚀</Text>
                    </View>
                    <View style={styles.riderDetails}>
                        <Text style={styles.riderName}>Rakesh Kumar</Text>
                        <Text style={styles.riderRating}>⭐ 4.9 (Your delivery partner)</Text>
                    </View>
                    <TouchableOpacity style={styles.callButton}>
                        <Phone size={20} color={colors.primary} />
                    </TouchableOpacity>
                </View>

                {/* Order Summary */}
                <View style={styles.summarySection}>
                    <Text style={styles.sectionTitle}>Order Details {orderDetails.id}</Text>
                    {orderDetails.items.map((item, index) => (
                        <View key={index} style={styles.itemRow}>
                            <Text style={styles.itemText}>{item.quantity} x {item.name}</Text>
                        </View>
                    ))}

                    <View style={styles.addressSection}>
                        <View style={styles.addressHeader}>
                            <MapPin size={16} color={colors.textSecondary} />
                            <Text style={styles.addressLabel}>Delivering to</Text>
                        </View>
                        <Text style={styles.addressValue}>{orderDetails.address}</Text>
                    </View>
                </View>

                <AppButton
                    title="Back to Shopping"
                    onPress={() => navigation.navigate('Home')}
                    style={styles.doneButton}
                />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    mapContainer: {
        height: '40%',
        backgroundColor: colors.inputBg,
    },
    mapInner: {
        flex: 1,
        backgroundColor: '#e3f2fd', // Light blue map background
    },
    mapGrid: {
        flex: 1,
        opacity: 0.1,
        borderWidth: 1,
        borderColor: colors.textSecondary,
        // Mock grid lines
    },
    mapOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
    },
    riderMarker: {
        position: 'absolute',
        top: '40%',
        left: '30%',
        backgroundColor: colors.primary,
        padding: 8,
        borderRadius: 20,
        elevation: 4,
    },
    destinationMarker: {
        position: 'absolute',
        bottom: '30%',
        right: '40%',
    },
    headerOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        paddingHorizontal: spacing.md,
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    detailsContainer: {
        flex: 1,
        marginTop: -30,
        backgroundColor: colors.background,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
    },
    scrollContent: {
        padding: spacing.md,
        paddingTop: spacing.lg,
    },
    statusCard: {
        backgroundColor: colors.surface,
        padding: spacing.md,
        borderRadius: 20,
        elevation: 2,
        marginBottom: spacing.md,
    },
    timeSection: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    timeText: {
        ...typography.subHeading,
        fontWeight: '800',
        color: colors.textPrimary,
        marginLeft: spacing.sm,
    },
    progressBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.xs,
    },
    progressStep: {
        alignItems: 'center',
    },
    activeStep: {
        opacity: 1,
    },
    divider: {
        flex: 1,
        height: 2,
        backgroundColor: colors.border,
        marginHorizontal: spacing.xs,
        marginTop: -15, // Offset text
    },
    stepText: {
        ...typography.caption,
        fontSize: 10,
        marginTop: 4,
        color: colors.textSecondary,
    },
    riderCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        padding: spacing.md,
        borderRadius: 20,
        marginBottom: spacing.md,
        elevation: 1,
    },
    riderAvatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: colors.inputBg,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.md,
    },
    avatarEmoji: {
        fontSize: 24,
    },
    riderDetails: {
        flex: 1,
    },
    riderName: {
        ...typography.body,
        fontWeight: '700',
        color: colors.textPrimary,
    },
    riderRating: {
        ...typography.caption,
        color: colors.textSecondary,
        marginTop: 2,
    },
    callButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.primary + '10',
        justifyContent: 'center',
        alignItems: 'center',
    },
    summarySection: {
        backgroundColor: colors.surface,
        padding: spacing.md,
        borderRadius: 20,
        marginBottom: spacing.xl,
    },
    sectionTitle: {
        ...typography.body,
        fontWeight: '700',
        color: colors.textPrimary,
        marginBottom: spacing.sm,
    },
    itemRow: {
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        paddingVertical: spacing.sm,
    },
    itemText: {
        ...typography.body,
        color: colors.textSecondary,
    },
    addressSection: {
        marginTop: spacing.md,
    },
    addressHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    addressLabel: {
        ...typography.caption,
        fontWeight: '600',
        color: colors.textSecondary,
        marginLeft: 4,
    },
    addressValue: {
        ...typography.caption,
        color: colors.textPrimary,
        fontWeight: '500',
    },
    doneButton: {
        marginBottom: spacing.xl,
    },
});

export default OrderStatusScreen;
