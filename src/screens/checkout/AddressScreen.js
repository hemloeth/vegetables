import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { MapPin, Plus, ArrowLeft, Check, Home, Briefcase, Navigation } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCart } from '../../context/CartContext';
import colors from '../../theme/colors';
import typography from '../../theme/typography';
import spacing from '../../theme/spacing';
import AppButton from '../../components/common/AppButton';

const AddressScreen = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const { clearCart } = useCart();
    const [selectedId, setSelectedId] = useState('1');

    const savedAddresses = [
        {
            id: '1',
            type: 'Home',
            icon: Home,
            address: 'H-23, Block B, Green Park, New Delhi, 110016',
        },
        {
            id: '2',
            type: 'Office',
            icon: Briefcase,
            address: 'DLF Cyber City, Tower B, Phase 3, Gurugram, 122002',
        },
    ];

    const AddressCard = ({ item }) => {
        const Icon = item.icon;
        const isSelected = selectedId === item.id;

        return (
            <TouchableOpacity
                style={[styles.addressCard, isSelected && styles.selectedCard]}
                onPress={() => setSelectedId(item.id)}
                activeOpacity={0.7}
            >
                <View style={[styles.iconContainer, isSelected && styles.selectedIconContainer]}>
                    <Icon size={20} color={isSelected ? colors.surface : colors.textPrimary} />
                </View>
                <View style={styles.addressInfo}>
                    <Text style={styles.addressType}>{item.type}</Text>
                    <Text style={styles.addressText}>{item.address}</Text>
                </View>
                {isSelected && (
                    <View style={styles.checkBadge}>
                        <Check size={12} color={colors.surface} />
                    </View>
                )}
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            {/* Custom Header */}
            <View style={[styles.header, { paddingTop: insets.top + spacing.xs }]}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <ArrowLeft size={24} color={colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.title}>Delivery Address</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Text style={styles.sectionTitle}>Saved Addresses</Text>
                {savedAddresses.map((item) => (
                    <AddressCard key={item.id} item={item} />
                ))}

                <TouchableOpacity style={styles.addNewButton}>
                    <View style={styles.addNewIcon}>
                        <Plus size={20} color={colors.primary} />
                    </View>
                    <Text style={styles.addNewText}>Add New Address</Text>
                </TouchableOpacity>

                <View style={styles.formSection}>
                    <Text style={styles.sectionTitle}>Add Address Manually</Text>
                    <View style={styles.inputContainer}>
                        <Text style={styles.inputLabel}>House No. / Floor</Text>
                        <TextInput style={styles.input} placeholder="e.g. Flat 101, 1st Floor" />
                    </View>
                    <View style={styles.inputContainer}>
                        <Text style={styles.inputLabel}>Apartment / Area</Text>
                        <TextInput style={styles.input} placeholder="e.g. Green View Apartment" />
                    </View>
                    <View style={styles.inputContainer}>
                        <Text style={styles.inputLabel}>Landmark</Text>
                        <TextInput style={styles.input} placeholder="e.g. Near City Mall" />
                    </View>
                </View>
            </ScrollView>

            <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
                <AppButton
                    title="Deliver to this Address"
                    onPress={() => {
                        Alert.alert('Order Placed!', 'Your fresh groceries are on the way. 🚚');
                        clearCart();
                        navigation.navigate('OrderStatus');
                    }}
                />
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
    scrollContent: {
        padding: spacing.md,
        paddingBottom: 100,
    },
    sectionTitle: {
        ...typography.body,
        fontWeight: '700',
        color: colors.textPrimary,
        marginBottom: spacing.md,
        marginTop: spacing.md,
    },
    addressCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        padding: spacing.md,
        borderRadius: 16,
        marginBottom: spacing.md,
        borderWidth: 1,
        borderColor: colors.border,
    },
    selectedCard: {
        borderColor: colors.primary,
        backgroundColor: colors.primary + '05',
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.inputBg,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.md,
    },
    selectedIconContainer: {
        backgroundColor: colors.primary,
    },
    addressInfo: {
        flex: 1,
    },
    addressType: {
        ...typography.body,
        fontWeight: '700',
        color: colors.textPrimary,
    },
    addressText: {
        ...typography.caption,
        color: colors.textSecondary,
        marginTop: 2,
    },
    checkBadge: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    addNewButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.md,
        marginBottom: spacing.xl,
    },
    addNewIcon: {
        width: 30,
        height: 30,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: colors.primary,
        borderStyle: 'dashed',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.sm,
    },
    addNewText: {
        ...typography.body,
        color: colors.primary,
        fontWeight: '600',
    },
    formSection: {
        marginTop: spacing.sm,
    },
    inputContainer: {
        marginBottom: spacing.md,
    },
    inputLabel: {
        ...typography.caption,
        color: colors.textSecondary,
        marginBottom: spacing.xs,
        marginLeft: spacing.xs,
    },
    input: {
        backgroundColor: colors.surface,
        borderRadius: 12,
        padding: spacing.md,
        borderWidth: 1,
        borderColor: colors.border,
        ...typography.body,
        color: colors.textPrimary,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: colors.surface,
        padding: spacing.md,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
});

export default AddressScreen;
