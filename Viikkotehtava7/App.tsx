import { StatusBar } from 'expo-status-bar'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import Header from './components/Header';
import PasswordInput from './components/PasswordInput'
import { useState } from 'react'
import PasswordRecMes from './components/PasswordRecMes'
import { getStrength } from './utils/passwordStrength'
import { hashPassword } from './utils/hashPassword'
import { checkPassword } from './utils/checkPassword'
import { fetchHashes } from './utils/fetchHashes'

export default function App() {

  const [userPassword, setUserPassword] = useState<string>('')
  const [passwordVisibile, setPasswordVisible] = useState<boolean>(false)

  const strength = getStrength(userPassword)

  async function whenPressed(): Promise<void> {
    const hashedPassword = await hashPassword(userPassword)
    const result = await fetchHashes(userPassword)

    if (result !== null) {
      const amountLeaked = checkPassword(result.infoFromServer, hashedPassword.endOfHashedPassword)

      console.log(amountLeaked)
    }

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
          onPress={whenPressed}
        >
          <Text style={styles.buttonText}>
            Check for leaks 🔍
          </Text>
        </Pressable>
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
    marginTop: 20,
    marginHorizontal: 10,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#E9AFC2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#242124',
    fontSize: 16,
  },
});
