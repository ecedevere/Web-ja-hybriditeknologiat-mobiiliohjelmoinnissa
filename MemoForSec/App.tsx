import { StatusBar } from 'expo-status-bar'
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import HomeScreen from './screens/HomeScreen'
import StudyScreen from './screens/StudyScreen'
import AddScreen from './screens/AddScreen';
import ManageCardsScreen from './screens/ManageCardScreen';
import { colors } from './theme/colors'

const Stack = createNativeStackNavigator()

const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.text,
    background: colors.background,
    card: colors.border,
    text: colors.text,
    border: colors.border,
  },
}

export default function App() {
  return (
    <NavigationContainer theme={MyTheme}>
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
