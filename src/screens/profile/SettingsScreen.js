import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { ArrowLeft, User, Shield, CircleHelp, Info, Bell, Smartphone } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '../../theme/colors';
import typography from '../../theme/typography';
import spacing from '../../theme/spacing';

const SettingsScreen = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const [isVibrationEnabled, setIsVibrationEnabled] = useState(true);
    const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(true);

    const SettingItem = ({ icon: Icon, title, type = 'chevron', value, onValueChange, showSeparator = true }) => (
        <View>
            <View style={styles.settingItem}>
                <View style={styles.settingLeft}>
                    <View style={styles.iconContainer}>
                        <Icon size={20} color={colors.textPrimary} />
                    </View>
                    <Text style={styles.settingTitle}>{title}</Text>
                </View>
                {type === 'switch' ? (
                    <Switch
                        value={value}
                        onValueChange={onValueChange}
                        trackColor={{ false: colors.border, true: colors.primary }}
                        thumbColor={colors.surface}
                    />
                ) : (
                    <TouchableOpacity style={styles.chevronButton}>
                        <Text style={styles.settingValue}>{value}</Text>
                    </TouchableOpacity>
                )}
            </View>
            {showSeparator && <View style={styles.separator} />}
        </View>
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
                <Text style={styles.title}>Settings</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>Account</Text>
                    <View style={styles.itemsContainer}>
                        <SettingItem icon={User} title="Edit Profile" value="Rusta" />
                        <SettingItem icon={Shield} title="Privacy & Security" showSeparator={false} />
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>App Preferences</Text>
                    <View style={styles.itemsContainer}>
                        <SettingItem
                            icon={Bell}
                            title="Push Notifications"
                            type="switch"
                            value={isNotificationsEnabled}
                            onValueChange={setIsNotificationsEnabled}
                        />
                        <SettingItem
                            icon={Smartphone}
                            title="Vibration"
                            type="switch"
                            value={isVibrationEnabled}
                            onValueChange={setIsVibrationEnabled}
                            showSeparator={false}
                        />
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>Support</Text>
                    <View style={styles.itemsContainer}>
                        <SettingItem icon={CircleHelp} title="Help Center" />
                        <SettingItem icon={Info} title="About App" value="v1.0.0" showSeparator={false} />
                    </View>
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
    section: {
        marginBottom: spacing.xl,
    },
    sectionLabel: {
        ...typography.caption,
        fontWeight: '700',
        color: colors.textSecondary,
        textTransform: 'uppercase',
        marginBottom: spacing.sm,
        marginLeft: spacing.xs,
    },
    itemsContainer: {
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: spacing.xs,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: spacing.md,
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        marginRight: spacing.md,
    },
    settingTitle: {
        ...typography.body,
        fontWeight: '500',
        color: colors.textPrimary,
    },
    settingValue: {
        ...typography.caption,
        color: colors.textSecondary,
    },
    separator: {
        height: 1,
        backgroundColor: colors.border,
        marginHorizontal: spacing.md,
    },
});

export default SettingsScreen;
