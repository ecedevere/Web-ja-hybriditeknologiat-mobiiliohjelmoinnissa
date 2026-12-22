import { useState } from 'react'
import { View, Text, StyleSheet, TextInput, Button } from 'react-native'
import { firestore, collection, addDoc, CARDS, serverTimestamp } from '../firebase/Config'
import { StatusBar } from 'expo-status-bar'
import { Alert } from 'react-native'




const AddScreen = () => {
    const [value, setValue] = useState({ term: '', meaning: '' })
    const [isSending, setIsSending] = useState<boolean>(false)

    const handleSend = async (): Promise<void> => {

        if (!value.term.trim() || !value.meaning.trim()) {
            Alert.alert(
                'Error:',
                'Both fields are required.'
            )
            return
        }

        setIsSending(true)

        try {
            const colRef = collection(firestore, CARDS)
            await addDoc(colRef, {
                text: value,
                createdAt: serverTimestamp(),
            })
            setValue({ term: '', meaning: '' })
        } catch (err) {
            Alert.alert(
                'Error:',
                'Failed to add the card. Try again.'
            )
        } finally {
            setIsSending(false)
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Add a new card:</Text>
            <View>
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
                    style={styles.fieldMeaning}
                    maxLength={1000}
                    multiline
                />
            </View>
            <View style={styles.button}>
                <Button
                    title="Add card"
                    onPress={handleSend}
                    disabled={isSending}
                />
            </View>
            <StatusBar style="auto" />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 16,
    },
    title: {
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
    fieldMeaning: {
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
        minHeight: 100,
        textAlignVertical: 'top',
    },
    button: {
        marginTop: 16,
        marginHorizontal: 8,
        alignSelf: 'center',
    },
})

export default AddScreen