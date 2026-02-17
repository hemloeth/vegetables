import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import colors from '../../theme/colors';
import typography from '../../theme/typography';
import spacing from '../../theme/spacing';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - spacing.lg * 2 - spacing.md) / 2;

const ProductCard = ({ product, onAdd }) => {
    return (
        <View style={styles.card}>
            <View style={styles.imageContainer}>
                <Text style={styles.image}>{product.image}</Text>
            </View>

            <View style={styles.info}>
                <Text style={styles.name} numberOfLines={1}>{product.name}</Text>
                <Text style={styles.weight}>{product.weight}</Text>

                <View style={styles.footer}>
                    <Text style={styles.price}>₹{product.price}</Text>
                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={() => onAdd(product)}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.addButtonText}>ADD</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.surface,
        borderRadius: 16,
        width: CARD_WIDTH,
        marginBottom: spacing.md,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: colors.border,
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        // Shadow for Android
        elevation: 3,
    },
    imageContainer: {
        height: 130, // Taller image area
        backgroundColor: colors.surfaceHighlight, // Use fresh mint green bg
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        fontSize: 50,
    },
    info: {
        padding: spacing.sm,
    },
    name: {
        ...typography.body,
        fontWeight: '700',
        color: colors.textPrimary,
    },
    weight: {
        ...typography.caption,
        color: colors.textSecondary,
        marginBottom: spacing.sm,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    price: {
        ...typography.body,
        fontWeight: '700',
        color: colors.textPrimary,
    },
    addButton: {
        backgroundColor: colors.surface,
        borderWidth: 1.5, // Thicker border
        borderColor: colors.primary,
        borderRadius: 12, // Rounder
        paddingHorizontal: 16,
        paddingVertical: 6,
        // Add subtle shadow
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    addButtonText: {
        ...typography.label,
        color: colors.primary,
        fontWeight: '800',
    },
});

export default ProductCard;
