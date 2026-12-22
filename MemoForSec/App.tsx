import { StatusBar } from 'expo-status-bar'
import { StyleSheet, Text, View } from 'react-native'
import { firestore } from './firebase/Config'
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import HomeScreen from './screens/HomeScreen'
import StudyScreen from './screens/StudyScreen'
import AddScreen from './screens/AddScreen';
import ManageCardsScreen from './screens/ManageCardScreen';

const Stack = createNativeStackNavigator()

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Home'>
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
        />
        <Stack.Screen 
          name="Study" 
          component={StudyScreen} 
        />
        <Stack.Screen 
          name="Add" 
          component={AddScreen} 
        />
        <Stack.Screen 
          name="Manage" 
          component={ManageCardsScreen} 
        />
      </Stack.Navigator>
      <StatusBar style='auto'/>
    </NavigationContainer>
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
