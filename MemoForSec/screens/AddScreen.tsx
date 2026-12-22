import { useState } from 'react'
import { View, Text, StyleSheet, TextInput, Button } from 'react-native'

type Card = {
    term: string
    meaning: string
}

const AddScreen = () => {
    const [value, setValue] = useState({ term: '', meaning: '' })
    const [cardsList, setCardsList] = useState<Card[]>([])

    const addCard = () => {
        setCardsList(previousCards => [...previousCards, value])
        setValue({ term: '', meaning: '' })
    }

    return (
        <View style={styles.container}>
            <Text style={styles.text}>Add a new card:</Text>
            <View style={styles.form}>
                <TextInput
                    placeholder="Type a term..."
                    value={value.term}
                    onChangeText={text => setValue({ ...value, term: text })}
                    style={styles.field}
                />
                <TextInput
                    placeholder="Enter the meaning..."
                    value={value.meaning}
                    onChangeText={text => setValue({ ...value, meaning: text })}
                    style={styles.field}
                    maxLength={1000}
                />
            </View>
            <View style={styles.button}>
                <Button
                    title="Add card"
                    onPress={addCard}
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 16,
    },
    text: {
        fontSize: 24,
        fontWeight: 'bold',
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
    },
    form: {

    },
    button: {
        marginTop: 16,
        marginHorizontal: 8,
        alignSelf: 'center',
    }
})

export default AddScreen