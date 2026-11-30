import { StatusBar } from 'expo-status-bar'
import { Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { Task } from './types/Task'
import Row from './components/Row'
import { useTodos } from './hooks/useTodos'

export default function App() {
  const { tasks, input, setInput, addTask, toggleTodo, removeTodo } = useTodos()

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
              removeTodo={removeTodo}
            />
          }
        />
        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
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