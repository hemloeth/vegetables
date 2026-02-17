import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import colors from '../../theme/colors';
import typography from '../../theme/typography';
import spacing from '../../theme/spacing';

const AppButton = ({ title, onPress, loading, disabled, style, textStyle }) => {
    return (
        <TouchableOpacity
            style={[
                styles.button,
                disabled && styles.disabled,
                style
            ]}
            onPress={onPress}
            disabled={disabled || loading}
            activeOpacity={0.7}
        >
            {loading ? (
                <ActivityIndicator color={colors.surface} />
            ) : (
                <Text style={[styles.text, textStyle]}>{title}</Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        backgroundColor: colors.primary,
        height: 56,
        borderRadius: 16, // More rounded corners
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: spacing.md,
        width: '100%',
        shadowColor: colors.primary, // Colored shadow
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6, // Android shadow
    },
    disabled: {
        backgroundColor: colors.border,
    },
    text: {
        ...typography.subHeading,
        color: colors.surface,
        fontWeight: '700',
    },
});

export default AppButton;
