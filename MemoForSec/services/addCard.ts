import { Alert } from 'react-native'
import { firestore, CARDS, collection, addDoc, serverTimestamp } from '../firebase/Config'
import { NewCard } from '../types/NewCard'

export const addCard = async (card: NewCard): Promise<boolean> => {

    try {
        const colRef = collection(firestore, CARDS)
        await addDoc(colRef, {
            text: card,
            createdAt: serverTimestamp(),
        })
        return true
    } catch (err) {
        Alert.alert(
            'Error:',
            'Failed to add the card. Try again.'
        )
        return false
    }
}