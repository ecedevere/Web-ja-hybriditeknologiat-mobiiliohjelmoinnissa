import { StatusBar } from 'expo-status-bar'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import Header from './components/Header';
import PasswordInput from './components/PasswordInput'
import { useState } from 'react'
import PasswordRecMes from './components/PasswordRecMes'
import { getStrength } from './utils/passwordStrength'
import { whenPressed } from './utils/buttonFunction'

export default function App() {

  const [userPassword, setUserPassword] = useState<string>('')
  const [passwordVisibile, setPasswordVisible] = useState<boolean>(false)
  const [amountLeaked, setAmountLeaked] = useState<string | null>(null)

  const strength = getStrength(userPassword)

  async function buttonPressed(): Promise<void> {
    const result = await whenPressed(userPassword)

    setAmountLeaked(result ? result.amountLeaked : null)
  }

  function clearFields(): void {
    setUserPassword('')
    setPasswordVisible(false)
    setAmountLeaked(null)
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Header
        title="Password checker"
        subtitle='Has your password leaked?'
      />
      <View>
        <PasswordInput
          value={userPassword}
          visible={passwordVisibile}
          setValue={setUserPassword}
          onToggle={() => setPasswordVisible(!passwordVisibile)}
        />
        {userPassword.length > 0 && <PasswordRecMes info={strength} />}
        <Text style={styles.textLength}>
          📏 Length: {userPassword.length}
        </Text>
        <Pressable
          style={styles.checkButton}
          onPress={buttonPressed}
        >
          <Text style={styles.buttonText}>
            Check for leaks 🔍
          </Text>
        </Pressable>
        <Pressable
          style={styles.clearButton}
          onPress={clearFields}
        >
          <Text style={styles.buttonText}>
            Clear
          </Text>
        </Pressable>
        {amountLeaked !== null && (
          amountLeaked !== '' ? (
            <Text 
              style={styles.infoText}
                numberOfLines={1}
                adjustsFontSizeToFit={true}   
            >
              🚨 This password was leaked: {amountLeaked} times 🚨
            </Text>
          ) : (
            <Text style={styles.infoText}>
              Not found in known breaches ✔️
            </Text>
          )
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
  },
  textLength: {
    textAlign: 'center',
    color: '#242124',
    fontSize: 18,
  },
  checkButton: {
    marginTop: 5,
    marginHorizontal: 10,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#E9AFC2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearButton: {
    marginTop: 7,
    marginHorizontal: 10,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#FFF8FA',
    borderColor: '#E9AFC2',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#242124',
    fontSize: 16,
  },
  infoText: {
    marginTop: 7,
    textAlign: 'center',
    color: '#242124',
    fontSize: 18,
    marginHorizontal: 3,
    flexShrink: 1,
  }
});
