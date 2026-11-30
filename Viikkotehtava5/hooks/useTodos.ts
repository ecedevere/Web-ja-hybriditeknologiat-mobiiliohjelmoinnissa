
import { useReducer, useState } from 'react'
import { TodoState, initialState, todoReducer } from '../reducers/todoReducer'

export type UseTodosResult = TodoState & {
    input: string
    setInput: (text: string) => void
    addTask: () => void
    toggleTodo: (id: string) => void
    removeTodo: (id: string) => void
}

export function useTodos(): UseTodosResult {
    const [todoState, changeTodoState] = useReducer(todoReducer, initialState)
    const [input, setInput] = useState<string>('')

    const addTask = () => {
        const text = input.trim()
        if (!text) return

        changeTodoState({
            type: 'add',
            payload: { id: Date.now().toString(), text },
        })
        setInput('')
    }

    return {
        tasks: todoState.tasks,
        input,
        setInput,
        addTask,
        toggleTodo: (id: string) => changeTodoState({ type: 'toggle', payload: { id } }),
        removeTodo: (id: string) => changeTodoState({ type: 'remove', payload: { id } }),
    }
}