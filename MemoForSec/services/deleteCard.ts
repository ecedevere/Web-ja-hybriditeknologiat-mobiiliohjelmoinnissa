import { Alert } from 'react-native'
import { firestore, CARDS, doc, deleteDoc } from '../firebase/Config'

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

export const askConfirmation = (id: string) => {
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