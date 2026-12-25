import { View, Text, StyleSheet, Pressable } from 'react-native'
import { Card } from '../types/Card'
import { colors } from '../theme/colors'

type CardType = {
    card: Card
    onEdit: () => void
    onDelete: () => void
}

const CardItem = ({ card, onEdit, onDelete }: CardType) => {
    return (
        <View style={styles.card}>
            <View style={styles.oneCard}>
                <Text style={styles.term}>
                    {card.term}
                </Text>

                <Text
                    style={styles.meaning}
                    numberOfLines={3}
                >
                    {card.meaning}
                </Text>
            </View>

            <View style={styles.buttons}>
                <Pressable
                    style={styles.iconButton}
                    onPress={onEdit}
                >
                    <Text style={styles.icon}>✏️</Text>
                </Pressable>

                <Pressable
                    style={styles.iconButton}
                    onPress={onDelete}
                >
                    <Text style={styles.icon}>❌</Text>
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.card,
        borderRadius: 10,
        padding: 12,
        marginBottom: 10,
    },
    oneCard: {
        flex: 1,
        marginRight: 12,
    },
    term: {
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 6,
        color: colors.text,
    },
    meaning: {
        fontSize: 14,
        color: colors.subtext,
    },
    buttons: {
        flexDirection: 'row',
        gap: 8,
    },
    iconButton: {
        padding: 6,
    },
    icon: {
        fontSize: 20,
    },
})

export default CardItem