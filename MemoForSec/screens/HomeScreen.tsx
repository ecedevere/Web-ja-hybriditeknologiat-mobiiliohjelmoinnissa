import { View, Text, StyleSheet, Button } from 'react-native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'

type Props = NativeStackScreenProps<any>

const HomeScreen = ({ navigation }: Props) => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Welcome to Home Screen!</Text>

            <View style={styles.content}>
                <Text style={styles.subtitle}>What would you like to do today?</Text>
                <Button
                    title="Study"
                    onPress={() => navigation.navigate('Study')}
                />
                <Button
                    title="Add new cards"
                    onPress={() => navigation.navigate('Add')}
                />
                <Button
                    title="Manage cards"
                    onPress={() => navigation.navigate('Manage')}
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    content: {
        margin: 40,
        gap: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        fontSize: 30,
        fontWeight: 'bold',
    },
    subtitle: {
        fontSize: 22,
    }
})

export default HomeScreen