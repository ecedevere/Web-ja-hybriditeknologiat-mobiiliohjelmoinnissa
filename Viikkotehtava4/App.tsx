import { StatusBar } from 'expo-status-bar'
import { useState } from 'react'
import { Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { Task } from './types/Task'
import Row from './components/Row'

export default function App() {
  const [input, setInput] = useState<string>("")
  const [tasks, setTasks] = useState<Task[]>([])


  const addTask = () => {
    if (!input.trim()) return

    const task: Task = {
      // ottaa aika nyt ms:na ja muuttaa sen string:ksi -> saadan unikki numero
      id: Date.now().toString(),
      text: input.trim(),
      completed: false,
    }
    setTasks([...tasks, task])
    // puhidstetaan syöttökenttä
    setInput('')
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View>
          <Text style={styles.title}>Todo list</Text>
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
    color: '#00000072'
  }
});
