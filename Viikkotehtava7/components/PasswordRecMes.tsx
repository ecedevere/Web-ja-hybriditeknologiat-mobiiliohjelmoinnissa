import { View, Text, StyleSheet } from 'react-native'
import type { PasswordInfo } from '../types/passwordType'

type Props = {
    info: PasswordInfo
}

export default function PasswordRecMes({ info }: Props) {
    return (
        <View style={styles.box}>
            <View style={styles.top}>
                <Text style={styles.heading}>
                    Strength: {info.message}
                </Text>
            </View>
            {info.recommendation.map((tip, index) => (
                <Text
                    key={index}
                    style={styles.tip}
                >
                    🌸 {tip}
                </Text>
            ))}
        </View>
    )
}

const styles = StyleSheet.create({
    box: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 20,
        marginBottom: 10
    },
    top: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 6,
    },
    heading: {
        fontSize: 18,
        fontWeight: '500',
        color: '#242124',
        textAlign: 'center'
    },
    tip: {
        color: '#3f373acb',
        marginTop: 2
    },
})