import { Alert } from 'react-native'
import { Card } from '../types/Card'
import { firestore, CARDS, doc, updateDoc } from '../firebase/Config'

export const editingCard = async (card: Card): Promise<boolean> => {

    try {
        await updateDoc(doc(firestore, CARDS, card.id), {
            text: {
                term: card.term,
                meaning: card.meaning,
            }
        })
        return true
    } catch (err) {
        Alert.alert(
            'Error',
            'Failed to edit the card'
        )
        return false
    }
}