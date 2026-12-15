import { StatusBar } from 'expo-status-bar'
import { StyleSheet, Text, View } from 'react-native'
import Header from './components/Header';
import PasswordInput from './components/PasswordInput'
import { useEffect, useState } from 'react'
import PasswordRecMes from './components/PasswordRecMes'
import { getStrength } from './utils/passwordStrength'

export default function App() {

  const [userPassword, setUserPassword] = useState<string>('')
  const [passwordVisibile, setPasswordVisible] = useState<boolean>(false)

  const strength = getStrength(userPassword)

  useEffect(() => {
    // 5 characters from hashed password is sent to the server
    const url = 'https://api.pwnedpasswords.com/range/' + prefix

    async function fetchHashes(): Promise <void> {
      try {
        const res = await fetch(url)
        if(!res.ok) {
          console.error(`Network response was not ok: ${res.status} ${res.statusText}`)
          return
        }
        const text = await res.text()
      } catch (err) {
      console.error(err)
    }
  }

  }, [userPassword])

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
          onToggle={()=>setPasswordVisible(!passwordVisibile)}
        />
        {userPassword.length > 0 && <PasswordRecMes info={strength} />}
        <Text style={styles.textLength}>
          Length: {userPassword.length}
        </Text>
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
});
