import { View, Text, StyleSheet, Button } from 'react-native'

const StudyScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.field}>
                Term
            </Text>
            <Text style={styles.field}>
                Meaning
            </Text>
            <View style={styles.button}>
                <Button
                    title="Show meaning"
                // onPress={}
                />
                <Button
                    title="Show term"
                // onPress={}
                />
                <Button
                    title="Next card"
                // onPress={}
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
    text: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    button: {
        marginTop: 16,
        marginHorizontal: 8,
        alignSelf: 'center',
        flexDirection: 'row',
        gap: 20,
    },
    field: {
        backgroundColor: '#f2f2f2',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 16,
        color: '#000',
        marginTop: 16,
        marginHorizontal: 8,
    },
})

export default StudyScreen