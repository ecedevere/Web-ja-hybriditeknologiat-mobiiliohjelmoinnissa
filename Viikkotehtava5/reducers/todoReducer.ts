import { Task } from '../types/Task'

export type TodoState = {
    tasks: Task[]
}

export type TodoAction =
    | { type: 'add'; payload: { id: string; text: string } }
    | { type: 'toggle'; payload: { id: string } }
    | { type: 'remove'; payload: { id: string } }

export const initialState: TodoState = {
    tasks: [],
}

export function todoReducer(state: TodoState, action: TodoAction): TodoState {
    switch (action.type) {
        case 'add':
            return {
                ...state,
                tasks: [
                    ...state.tasks,
                    { id: action.payload.id, text: action.payload.text, completed: false },
                ],
            }
        case 'toggle':
            return {
                ...state,
                tasks: state.tasks.map((task) =>
                    task.id === action.payload.id
                        ? { ...task, completed: !task.completed }
                        : task
                ),
            }
        case 'remove':
            return {
                ...state,
                tasks: state.tasks.filter((task) => task.id !== action.payload.id),
            }
    }
}