import { View, Text, StyleSheet, FlatList, Pressable, TextInput, Modal, Button } from 'react-native'
import { firestore, collection, CARDS, query, orderBy, onSnapshot, doc, deleteDoc, updateDoc } from '../firebase/Config'
import { useEffect, useState } from 'react'
import { Alert } from 'react-native'

type Card = {
    id: string
    term: string
    meaning: string
}

const ManageCardsScreen = () => {
    const [cards, setCards] = useState<Card[]>([])
    const [value, setValue] = useState<string>('')
    const [modalVisible, setModalVisible] = useState<boolean>(false)

    const search: string = value.trim().toLowerCase()
    const filteredCards = cards.filter(card =>
        card.term.toLowerCase().includes(search) || card.meaning.toLowerCase().includes(search)
    )

    useEffect(() => {
        const colRef = collection(firestore, CARDS)
        const q = query(colRef, orderBy('createdAt', 'desc'))

        const unsubscribe = onSnapshot(q, (snap) => {
            const rows: Card[] = snap.docs.map(d => {
                const data = d.data() as any
                const text = data.text ?? ''
                const term = text.term ?? ''
                const meaning = text.meaning ?? ''

                return {
                    id: d.id,
                    term,
                    meaning
                }
            })
            setCards(rows)

        }, (err) => {
            console.error('onSnapshot error', err)
            Alert.alert(
                'Error',
                'Failed to load cards. Please try again'
            )
        })
        return () => { unsubscribe() }
    }, [])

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
                    <View style={styles.card}>
                        <View style={styles.oneCard}>
                            <Text style={styles.term}>
                                {item.term}
                            </Text>

                            <Text style={styles.meaning} numberOfLines={3}>
                                {item.meaning}
                            </Text>
                        </View>

                        <View style={styles.buttons}>
                            <Pressable
                                style={styles.iconButton}
                                onPress={() => { setModalVisible(true) }}
                            >
                                <Text style={styles.icon}>✏️</Text>
                            </Pressable>

                            <Pressable
                                style={styles.iconButton}
                                onPress={() => askConfirmation(item.id)}
                            >
                                <Text style={styles.icon}>❌</Text>
                            </Pressable>
                            <Modal
                                visible={modalVisible}
                                animationType="slide"
                                transparent={false}
                                onRequestClose={() => setModalVisible(false)}
                            >
                                <View style={styles.modal}>
                                    <Text>
                                        Editing card
                                    </Text>
                                </View>
                            </Modal>
                        </View>
                    </View>
                )}
                contentContainerStyle={styles.list}
            />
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
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ddd',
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
    },
    meaning: {
        fontSize: 14,
        color: '#444',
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
    modal: {
        width: '100%',
        height: 200,
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#72727209',
        padding: 40,
        shadowColor: '#00000063',
        // adnroid:
        elevation: 4,
        // IOS:
        // shadowOpacity: 0.3,
        // shadowRadius: 6,
        // shadowOffset: {
        //  width: 0,
        //  alas enemmän
        //  height: 6,
        // },
    }
})

export default ManageCardsScreen