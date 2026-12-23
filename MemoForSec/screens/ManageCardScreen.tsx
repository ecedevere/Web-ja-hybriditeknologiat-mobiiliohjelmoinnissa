import { View, Text, StyleSheet, ScrollView } from 'react-native'
import { firestore, collection, addDoc, serverTimestamp, CARDS, getDocs, query, orderBy, onSnapshot } from '../firebase/Config'
import { useEffect, useState } from 'react'

const ManageCardsScreen = () => {
    const [cards, setCards] = useState<string[]>([])

    useEffect(() => {
        const colRef = collection(firestore, CARDS)
        const q = query(colRef, orderBy('createdAt', 'desc'))

        const unsubscribe = onSnapshot(q, (snap) => {
            const rows: string[] = snap.docs.map(d => {
                const data = d.data() as any
                const text = data.text ?? ''
                const term = text.term ?? ''
                const meaning = text.meaning ?? ''
                const created = data.createdAt?.toDate
                    ? data.createdAt.toDate()
                    : data.createdAt ?? null
                const time = created
                    ? new Date(created).toLocaleString()
                    : 'unknown'
                return `${term} - ${meaning}`
            })
            setCards(rows)
        }, (err) => {
            console.error('onSnapshot error', err)
            // CHANGE IT 
        })
        return () => { unsubscribe() }
    }, [])

    return (
        <View style={styles.container}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={{ paddingBottom: 16 }}
            >
                {cards.map((c, i) => (
                    <View
                        key={i}
                        style={styles.OneRow}
                    >
                        <Text>{c}</Text>
                    </View>
                ))}
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
        paddingHorizontal: 10
    },
    text: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    scrollView: {
        width: '100%',
        marginTop: 8
    },
    OneRow: {
        paddingVertical: 4
    }
})

export default ManageCardsScreen