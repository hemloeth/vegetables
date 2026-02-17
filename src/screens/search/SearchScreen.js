import React from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';
import { Search as SearchIcon } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '../../theme/colors';
import typography from '../../theme/typography';
import spacing from '../../theme/spacing';

const SearchScreen = () => {
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.container, { paddingTop: insets.top + spacing.md }]}>
            <View style={styles.header}>
                <Text style={styles.title}>Search</Text>
            </View>
            <View style={styles.searchBar}>
                <SearchIcon size={20} color={colors.textSecondary} />
                <TextInput
                    style={styles.input}
                    placeholder="Search for fruits, vegetables..."
                    placeholderTextColor={colors.textSecondary}
                />
            </View>
            <View style={styles.content}>
                <Text style={styles.emptyText}>Start typing to search for products</Text>
            </View>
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
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.inputBg,
        borderRadius: 12,
        paddingHorizontal: spacing.md,
        height: 50,
        marginBottom: spacing.xl,
    },
    input: {
        flex: 1,
        marginLeft: spacing.sm,
        ...typography.body,
        color: colors.textPrimary,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        ...typography.body,
        color: colors.textSecondary,
    },
});

export default SearchScreen;
