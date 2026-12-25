import { View, Text, StyleSheet, FlatList, Pressable, TextInput, Modal, Button } from 'react-native'
import { firestore, collection, CARDS, query, orderBy, onSnapshot, doc, deleteDoc, updateDoc } from '../firebase/Config'
import { useEffect, useState } from 'react'
import { Alert } from 'react-native'
import { Card } from '../types/Card'
import { useCards } from '../hooks/useCards'
import CardItem from '../components/CardItem'

const ManageCardsScreen = () => {
    const cards = useCards()
    const [value, setValue] = useState<string>('')
    const [editCard, setEditCard] = useState<Card | null>(null)

    const search: string = value.trim().toLowerCase()
    const filteredCards = cards.filter(card =>
        card.term.toLowerCase().includes(search) || card.meaning.toLowerCase().includes(search)
    )

    const deleteCard = async (id: string) => {
        try {
            await deleteDoc(doc(firestore, CARDS, id))
        } catch (err) {
            console.error('error deleting a card', err)
            Alert.alert(
                'Error',
                'Failed to delete the card.'
            )
        }
    }

    const askConfirmation = (id: string) => {
        Alert.alert(
            'Delete card',
            'Are you sure you want to delete this card?',
            [
                {
                    text: 'Cancel',
                    style: 'cancel'
                },
                {
                    text: 'Delete',
                    onPress: () => deleteCard(id),
                    style: 'destructive',
                }
            ],
            { cancelable: true }
        )
    }

    const editingCard = async () => {
        if (!editCard) return

        try {
            await updateDoc(doc(firestore, CARDS, editCard.id), {
                text: {
                    term: editCard.term,
                    meaning: editCard.meaning,
                }
            })
            setEditCard(null)
        } catch (err) {
            Alert.alert(
                'Error',
                'Failed to edit the card'
            )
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

                <Modal
                    animationType="slide"
                    onRequestClose={() => setEditCard(null)}
                >
                    <View style={styles.modalWindow}>
                        <Text style={styles.modalTitle}>
                            Edit Card
                        </Text>

                        <TextInput
                            value={editCard.term}
                            onChangeText={text => setEditCard({ ...editCard, term: text })}
                            style={styles.editInput}
                        />
                        <TextInput
                            value={editCard.meaning}
                            onChangeText={text => setEditCard({ ...editCard, meaning: text })}
                            style={styles.editInput}
                            maxLength={1000}
                            multiline
                        />
                        <View style={styles.modalButtons}>

                            <Button
                                title="Cancel"
                                onPress={() => setEditCard(null)}
                            />
                            <Button
                                title="Save"
                                onPress={editingCard}
                            />

                        </View>
                    </View>
                </Modal>
            )}
        </View>)
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingHorizontal: 10,
    },
    list: {
        paddingVertical: 12,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 10,
        marginTop: 10,
        fontSize: 16,
        padding: 10,
    },
    empty: {
        textAlign: 'center',
        marginTop: 20,
    },
    modalTitle: {
        fontSize: 30,
        fontWeight: 'bold',
        textAlign: 'center',

    },
    editInput: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 10,
        padding: 10,
        marginBottom: 10,
        fontSize: 16,
    },
    modalWindow: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#fff',
        gap: 10,
    },
    modalButtons: {
        gap: 10,
        flexDirection: 'row',
        justifyContent: 'center',
    }
})

export default ManageCardsScreen