import { View, Text, StyleSheet, Button } from 'react-native'
import { useState } from 'react'
import { useCards } from '../hooks/useCards'
import { Card } from '../types/Card'

const StudyScreen = () => {
    const cards: Card[] = useCards()
    const [index, setIndex] = useState<number>(0)
    const [showMeaning, setShowMeaning] = useState<boolean>(false)
    // prevent the app from crashing if a card has been deleted
    const card = cards[index] ?? cards[0]

    const nextCard = () => {
        setShowMeaning(false)

        if (index + 1 < cards.length) {
            setIndex(index + 1)
        } else {
            setIndex(0)
        }
    }

    return (
        cards.length > 0 ?
            <View style={styles.container}>
                <Text style={styles.field}>
                    {showMeaning
                        ? card.meaning
                        : card.term
                    }
                </Text>
                <View style={styles.button}>
                    <Button
                        title={showMeaning
                            ? 'Show term'
                            : 'Show meaning'
                        }
                        onPress={() => setShowMeaning(!showMeaning)}
                    />

                    <Button
                        title="Next card"
                        onPress={nextCard}
                    />
                </View>
            </View>

            : (
                <View style={styles.container}>
                    <Text>No cards yet</Text>
                </View>
            ))
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    button: {
        marginTop: 16,
        marginHorizontal: 8,
        alignSelf: 'center',
        flexDirection: 'row',
        gap: 20,
    },
    field: {
        backgroundColor: '#f2f2f2',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 16,
        color: '#000',
        marginTop: 16,
        marginHorizontal: 8,
        textAlign: 'center',
    },
})

export default StudyScreen