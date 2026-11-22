import { StatusBar } from 'expo-status-bar'
import { useState, useEffect } from 'react'
import { Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { Task } from './types/Task'
import Row from './components/Row'
import AsyncStorage from '@react-native-async-storage/async-storage'

// paikan nimi, jossa lista säilytetään puhelimessa
const STORAGE_KEY = 'tasks'

export default function App() {
  const [input, setInput] = useState<string>("")
  const [tasks, setTasks] = useState<Task[]>([])

  // päivittää listan näyttöllä
  const saveTasks = async (newTasks: Task[]) => {
    setTasks(newTasks)
    try {
      // tallenta listan muistiin
      // AsyncStroage osaa säilyttää vain string, joten muokataan taulukko->string:ksi
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newTasks))
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    const loadTasks = async () => {
      try {
        // otetaan string data puhelimesta
        const json = await AsyncStorage.getItem(STORAGE_KEY)
        if (json !== null) {
          // muokataan string->taulukko
          setTasks(JSON.parse(json))
        }
      } catch (error) {
        console.error(error)
      }
    }
    loadTasks()
  }, [])

  const addTask = () => {
    if (!input.trim()) return

    const task: Task = {
      // ottaa aika nyt ms:na ja muuttaa sen string:ksi -> saadan unikki numero
      id: Date.now().toString(),
      text: input.trim(),
      completed: false,
    }
    saveTasks([...tasks, task])
    // puhidstetaan syöttökenttä
    setInput('')
  }

  const toggleTodo = (id: string) => {
    saveTasks(tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Todo list</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder='Enter task'
            onSubmitEditing={addTask}
          />
          <Button
            title="Save"
            onPress={addTask}
          />
        </View>

        <FlatList<Task>
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) =>
            <Row
              item={item}
              toggleTodo={toggleTodo}
            />
          }
        />

        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 36,
    textAlign: 'center',
    padding: 10
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000'
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },

});
