import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { ArrowLeft, Home, Briefcase, MapPin } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAddresses } from '../../context/AddressContext';
import colors from '../../theme/colors';
import typography from '../../theme/typography';
import spacing from '../../theme/spacing';
import AppButton from '../../components/common/AppButton';

const AddEditAddressScreen = ({ route, navigation }) => {
    const insets = useSafeAreaInsets();
    const { addAddress, updateAddress } = useAddresses();
    const { addressToEdit } = route.params || {};

    const [type, setType] = useState(addressToEdit?.type || 'Home');
    const [fullAddress, setFullAddress] = useState(addressToEdit?.address || '');
    const [details, setDetails] = useState(addressToEdit?.details || '');

    const handleSave = () => {
        if (!fullAddress.trim()) return;

        const addressData = {
            type,
            address: fullAddress,
            details,
            iconName: type === 'Home' ? 'Home' : type === 'Office' ? 'Briefcase' : 'MapPin',
        };

        if (addressToEdit) {
            updateAddress(addressToEdit.id, addressData);
        } else {
            addAddress(addressData);
        }
        navigation.goBack();
    };

    const TypeButton = ({ label, icon: Icon }) => (
        <TouchableOpacity
            style={[styles.typeButton, type === label && styles.selectedType]}
            onPress={() => setType(label)}
        >
            <Icon size={18} color={type === label ? colors.primary : colors.textSecondary} />
            <Text style={[styles.typeText, type === label && styles.selectedTypeText]}>{label}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={[styles.header, { paddingTop: insets.top + spacing.xs }]}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <ArrowLeft size={24} color={colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.title}>{addressToEdit ? 'Edit Address' : 'Add New Address'}</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.label}>Address Type</Text>
                <View style={styles.typeContainer}>
                    <TypeButton label="Home" icon={Home} />
                    <TypeButton label="Office" icon={Briefcase} />
                    <TypeButton label="Other" icon={MapPin} />
                </View>

                <Text style={styles.label}>Full Address</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter full address"
                    value={fullAddress}
                    onChangeText={setFullAddress}
                    multiline
                />

                <Text style={styles.label}>House No / Floor / Landmark (Optional)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="e.g. House No. 12, 2nd Floor"
                    value={details}
                    onChangeText={setDetails}
                />
            </ScrollView>

            <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
                <AppButton title="Save Address" onPress={handleSave} disabled={!fullAddress.trim()} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.md, paddingBottom: spacing.md, backgroundColor: colors.surface },
    backButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
    title: { ...typography.subHeading, fontWeight: '700', color: colors.textPrimary },
    scrollContent: { padding: spacing.md },
    label: { ...typography.body, fontWeight: '600', color: colors.textSecondary, marginBottom: spacing.sm, marginTop: spacing.md },
    typeContainer: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
    typeButton: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    selectedType: { borderColor: colors.primary, backgroundColor: colors.primary + '10' },
    typeText: { ...typography.caption, color: colors.textSecondary, marginLeft: 6 },
    selectedTypeText: { color: colors.primary, fontWeight: '700' },
    input: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.md, fontSize: 16, borderWidth: 1, borderColor: colors.border, color: colors.textPrimary },
    footer: { padding: spacing.md, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.surface },
});

export default AddEditAddressScreen;
