import { View, Text, StyleSheet, FlatList, TextInput } from 'react-native'
import { useState } from 'react'
import { Card } from '../types/Card'
import { useCards } from '../hooks/useCards'
import CardItem from '../components/CardItem'
import { askConfirmation } from '../services/deleteCard'
import { editingCard } from '../services/editCard'
import CardModal from '../components/CardModal'
import { colors } from '../theme/colors'

const ManageCardsScreen = () => {
    const cards = useCards()
    const [value, setValue] = useState<string>('')
    const [editCard, setEditCard] = useState<Card | null>(null)

    const search: string = value.trim().toLowerCase()
    const filteredCards = cards.filter(card =>
        card.term.toLowerCase().includes(search) || card.meaning.toLowerCase().includes(search)
    )

    const editingCardAnswer = async () => {
        if (!editCard) return

        const ok = await editingCard(editCard)

        if (ok) {
            setEditCard(null)
        }
    }

    return (
        <View style={styles.container}>
            <TextInput
                placeholder='🔎 Search cards...'
                value={value}
                onChangeText={setValue}
                style={styles.input}
                returnKeyType='search'
                placeholderTextColor={colors.placeholder}
            />

            <FlatList
                data={filteredCards}
                ListEmptyComponent={<Text style={styles.empty}>No cards found</Text>}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <CardItem
                        card={item}
                        onEdit={() => setEditCard(item)}
                        onDelete={() => askConfirmation(item.id)}
                    />
                )}
                contentContainerStyle={styles.list}
            />
            {editCard && (

                <CardModal
                    card={editCard}
                    onChange={setEditCard}
                    onSave={editingCardAnswer}
                    onCancel={() => setEditCard(null)}
                />
            )}
        </View>)
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        paddingHorizontal: 10,
    },
    list: {
        paddingVertical: 12,
    },
    input: {
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.card,
        color: colors.text,
        borderRadius: 10,
        marginTop: 10,
        fontSize: 16,
        padding: 10,
    },
    empty: {
        textAlign: 'center',
        marginTop: 20,
        color: colors.text,
    },
})

export default ManageCardsScreen