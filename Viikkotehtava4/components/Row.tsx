import { StyleSheet, Text, View } from 'react-native'
import { Task } from '../types/Task'

interface TodoRowProprs {
    item: Task
}

export default function Row({ item }: TodoRowProprs) {
    return (
        <View style={styles.todoRow}>
            <Text style={styles.todoText}>{item.text}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    todoRow: {
        flexDirection: 'row',
        paddingVertical: 8,
        paddingHorizontal: 22,
    },
    todoText: {
        fontSize: 16,
        flex: 1,
        color: '#000'
    },
})
