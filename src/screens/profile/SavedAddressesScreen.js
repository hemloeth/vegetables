import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { MapPin, Plus, ArrowLeft, Home, Briefcase, Trash2, Edit2 } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAddresses } from '../../context/AddressContext';
import colors from '../../theme/colors';
import typography from '../../theme/typography';
import spacing from '../../theme/spacing';
import AppButton from '../../components/common/AppButton';

const SavedAddressesScreen = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const { addresses, deleteAddress } = useAddresses();

    const getIcon = (iconName) => {
        switch (iconName) {
            case 'Home': return Home;
            case 'Briefcase': return Briefcase;
            default: return MapPin;
        }
    };

    const handleDelete = (id) => {
        Alert.alert(
            'Delete Address',
            'Are you sure you want to delete this address?',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Delete', style: 'destructive', onPress: () => deleteAddress(id) },
            ]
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
                <Text style={styles.title}>Saved Addresses</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {addresses.map((item) => {
                    const Icon = getIcon(item.iconName);
                    return (
                        <View key={item.id} style={styles.addressCard}>
                            <View style={styles.iconContainer}>
                                <Icon size={20} color={colors.primary} />
                            </View>
                            <View style={styles.addressInfo}>
                                <Text style={styles.addressType}>{item.type}</Text>
                                <Text style={styles.addressText}>{item.address}</Text>
                                {item.details ? <Text style={styles.detailsText}>{item.details}</Text> : null}
                            </View>
                            <View style={styles.actions}>
                                <TouchableOpacity
                                    style={styles.actionButton}
                                    onPress={() => navigation.navigate('AddEditAddress', { addressToEdit: item })}
                                >
                                    <Edit2 size={16} color={colors.textSecondary} />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={styles.actionButton}
                                    onPress={() => handleDelete(item.id)}
                                >
                                    <Trash2 size={16} color={colors.error || '#FF4B4B'} />
                                </TouchableOpacity>
                            </View>
                        </View>
                    );
                })}

                <TouchableOpacity
                    style={styles.addNewButton}
                    onPress={() => navigation.navigate('AddEditAddress')}
                >
                    <View style={styles.addNewIcon}>
                        <Plus size={20} color={colors.primary} />
                    </View>
                    <Text style={styles.addNewText}>Add New Address</Text>
                </TouchableOpacity>
            </ScrollView>

            <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
                <AppButton
                    title="Add New Location"
                    onPress={() => navigation.navigate('AddEditAddress')}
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
    addressCard: {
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
        shadowRadius: 5,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.primary + '10',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.md,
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
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionButton: {
        padding: 8,
        marginLeft: 4,
    },
    addNewButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.md,
        marginTop: spacing.sm,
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

export default SavedAddressesScreen;
