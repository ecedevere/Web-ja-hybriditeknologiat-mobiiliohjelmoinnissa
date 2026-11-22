import { StyleSheet, Text, TouchableOpacity } from 'react-native'
import { Task } from '../types/Task'

interface TodoRowProprs {
    item: Task
    toggleTodo: (id: string) => void
}

export default function Row({ item, toggleTodo }: TodoRowProprs) {
    return (
        <TouchableOpacity
            style={styles.todoRow}
            onPress={() => toggleTodo(item.id)}>
            <Text style={[styles.todoText, item.completed && styles.completedText]}>
                {item.text}
            </Text>
        </TouchableOpacity >
    )
}

const styles = StyleSheet.create({
    todoRow: {
        flexDirection: 'row',
        paddingVertical: 8,
        paddingHorizontal: 20,
    },
    todoText: {
        fontSize: 16,
        flex: 1,
        color: '#000'
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: '#999',
    },
})
