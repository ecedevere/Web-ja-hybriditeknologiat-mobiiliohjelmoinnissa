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
    if(!input.trim()) return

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
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
