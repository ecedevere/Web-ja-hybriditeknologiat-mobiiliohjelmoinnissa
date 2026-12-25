import { useState } from 'react'
import { View, Text, StyleSheet, TextInput, Button } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { Alert } from 'react-native'
import { addCard } from '../services/addCard'
import { colors } from '../theme/colors'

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

        const ok = await addCard(value)

        if (ok) {
            setValue({ term: '', meaning: '' })
        }

        setIsSending(false)

    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Add a new card:</Text>
            <View>
                <TextInput
                    placeholder="Type a term..."
                    placeholderTextColor={colors.placeholder}
                    value={value.term}
                    onChangeText={text => setValue({ ...value, term: text })}
                    style={styles.field}
                />
                <TextInput
                    placeholder="Enter the meaning..."
                    placeholderTextColor={colors.placeholder}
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
                    color={colors.subtext}
                />
            </View>
            <StatusBar style="auto" />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.text,
    },
    field: {
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 16,
        color: colors.text,
        marginTop: 16,
        marginHorizontal: 8,
    },
    fieldMeaning: {
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 16,
        color: colors.text,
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