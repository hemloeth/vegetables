import React from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';
import colors from '../../theme/colors';
import typography from '../../theme/typography';
import spacing from '../../theme/spacing';

const AppInput = ({ label, error, containerStyle, ...props }) => {
    return (
        <View style={[styles.container, containerStyle]}>
            {label && <Text style={styles.label}>{label}</Text>}
            <View style={[styles.inputContainer, error && styles.errorBorder]}>
                <TextInput
                    style={styles.input}
                    placeholderTextColor={colors.textSecondary}
                    {...props}
                />
            </View>
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.md,
        width: '100%',
    },
    label: {
        ...typography.caption,
        color: colors.textPrimary,
        marginBottom: spacing.xs,
        fontWeight: '600',
    },
    inputContainer: {
        backgroundColor: colors.inputBg,
        borderRadius: 12,
        height: 56,
        paddingHorizontal: spacing.md,
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'transparent',
    },
    input: {
        ...typography.body,
        color: colors.textPrimary,
    },
    errorBorder: {
        borderColor: colors.error,
    },
    errorText: {
        ...typography.caption,
        color: colors.error,
        marginTop: 4,
    },
});

export default AppInput;
