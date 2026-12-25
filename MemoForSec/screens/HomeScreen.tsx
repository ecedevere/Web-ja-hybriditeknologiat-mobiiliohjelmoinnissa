import { View, Text, StyleSheet, Button } from 'react-native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { colors } from '../theme/colors'

type Props = NativeStackScreenProps<any>

const HomeScreen = ({ navigation }: Props) => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Welcome to MemoSec App!</Text>

            <View style={styles.content}>
                <Text style={styles.subtitle}>What would you like to do today?</Text>
                <Button
                    title="Study"
                    onPress={() => navigation.navigate('Study')}
                    color={colors.subtext}
                />
                <Button
                    title="Add new cards"
                    onPress={() => navigation.navigate('Add')}
                    color={colors.subtext}
                />
                <Button
                    title="Manage cards"
                    onPress={() => navigation.navigate('Manage')}
                    color={colors.subtext}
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
        backgroundColor: colors.background,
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
        color: colors.text,
    },
    subtitle: {
        fontSize: 22,
        color: colors.text,
    }
})

export default HomeScreen