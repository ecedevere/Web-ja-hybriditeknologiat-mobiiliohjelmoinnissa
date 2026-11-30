import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { Task } from '../types/Task'

interface TodoRowProps {
    item: Task
    toggleTodo: (id: string) => void
    removeTodo: (id: string) => void
}

export default function Row({ item, toggleTodo, removeTodo }: TodoRowProps) {
    return (
        <View style={styles.todoRow}>
            <TouchableOpacity
                style={styles.textArea}
                onPress={() => toggleTodo(item.id)}>
                <Text 
                style={[styles.todoText, item.completed && styles.completedText]}>
                    {item.text}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity 
                onPress={() => removeTodo(item.id)}>
                <Text 
                    style={styles.removeText}>
                        Delete
                </Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    todoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 20,
    },
    textArea: {
        flex: 1,
    },
    todoText: {
        fontSize: 16,
        color: '#000',
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: '#999',
    },
    removeText: {
        fontSize: 16,
        color: '#c0392b',
    },
})