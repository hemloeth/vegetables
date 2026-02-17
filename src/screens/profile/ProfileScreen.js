import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { User, LogOut, ChevronRight, Settings, CreditCard, MapPin, Bell } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import colors from '../../theme/colors';
import typography from '../../theme/typography';
import spacing from '../../theme/spacing';

const ProfileScreen = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const { user, logout } = useAuth();

    const MenuItem = ({ icon: Icon, title, onPress, color = colors.textPrimary }) => (
        <TouchableOpacity style={styles.menuItem} onPress={onPress}>
            <View style={styles.menuLeft}>
                <View style={styles.iconContainer}>
                    <Icon size={20} color={color} />
                </View>
                <Text style={[styles.menuTitle, { color }]}>{title}</Text>
            </View>
            <ChevronRight size={18} color={colors.textSecondary} />
        </TouchableOpacity>
    );

    return (
        <View style={[styles.container, { paddingTop: insets.top + spacing.md }]}>
            <View style={styles.header}>
                <Text style={styles.title}>Profile</Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.profileCard}>
                    <View style={styles.avatar}>
                        <User size={30} color={colors.primary} />
                    </View>
                    <View style={styles.userInfo}>
                        <Text style={styles.userName}>{user?.name || 'User'}</Text>
                        <Text style={styles.userPhone}>{user?.phone || '+91 9876543210'}</Text>
                    </View>
                </View>

                <View style={styles.menuContainer}>
                    <MenuItem
                        icon={CreditCard}
                        title="My Orders"
                        onPress={() => navigation.navigate('MyOrders')}
                    />
                    <MenuItem
                        icon={MapPin}
                        title="Saved Addresses"
                        onPress={() => navigation.navigate('SavedAddresses')}
                    />
                    <MenuItem
                        icon={Bell}
                        title="Notifications"
                        onPress={() => navigation.navigate('Notifications')}
                    />
                    <MenuItem
                        icon={Settings}
                        title="Settings"
                        onPress={() => navigation.navigate('Settings')}
                    />
                    <View style={styles.separator} />
                    <MenuItem
                        icon={LogOut}
                        title="Logout"
                        onPress={logout}
                        color={colors.error || '#FF4B4B'}
                    />
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        paddingHorizontal: spacing.md,
    },
    header: {
        marginBottom: spacing.lg,
    },
    title: {
        ...typography.heading,
        color: colors.textPrimary,
    },
    profileCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        padding: spacing.md,
        borderRadius: 16,
        marginBottom: spacing.xl,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: colors.primary + '10',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.md,
    },
    userName: {
        ...typography.subHeading,
        fontWeight: '700',
        color: colors.textPrimary,
    },
    userPhone: {
        ...typography.caption,
        color: colors.textSecondary,
    },
    menuContainer: {
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: spacing.xs,
        marginBottom: spacing.xl,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: spacing.md,
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        marginRight: spacing.md,
    },
    menuTitle: {
        ...typography.body,
        fontWeight: '500',
    },
    separator: {
        height: 1,
        backgroundColor: colors.border,
        marginHorizontal: spacing.md,
        marginVertical: spacing.xs,
    },
});

export default ProfileScreen;
