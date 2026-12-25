import { useEffect, useState } from 'react'
import { Alert } from 'react-native'
import { firestore, collection, CARDS, query, orderBy, onSnapshot } from '../firebase/Config'
import { Card } from '../types/Card'

export const useCards = () => {
    const [cards, setCards] = useState<Card[]>([])
    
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

    return cards
}