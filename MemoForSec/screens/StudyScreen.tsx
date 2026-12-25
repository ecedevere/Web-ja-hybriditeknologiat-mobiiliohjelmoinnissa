import { View, Text, StyleSheet, Button, ScrollView } from 'react-native'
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
                <View style={styles.field}>
                    <ScrollView>
                        <Text style={styles.fieldText}>
                            {showMeaning
                                ? card.meaning
                                : card.term
                            }
                        </Text>
                    </ScrollView>
                </View>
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
        marginTop: 16,
        marginHorizontal: 8,
        width: '90%',
        maxHeight: '60%',
    },
    fieldText: {
        fontSize: 16,
        color: '#000',
        textAlign: 'center',
    },
})

export default StudyScreen