import { View, TextInput, StyleSheet, Pressable, Text, } from 'react-native';

type Props = {
    value: string
    visible: boolean
    setValue: (text: string) => void
    useToggle: () => void
};

export default function PasswordInput({ value, visible, setValue, useToggle }: Props) {
    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder='Type your password here'
                value={value}
                secureTextEntry={!visible}
                onChangeText={setValue}
                autoCapitalize='none'
                autoCorrect={false}
            />
            <Pressable
                style={styles.toggle}
                onPress={useToggle}
            >
                <Text style={styles.toggleText}>
                    {visible ? 'Hide🫣' : 'Show👀'}
                </Text>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        marginBottom: 16,
        marginTop: 56,
        paddingHorizontal: 10,
        gap: 5,
    },
    input: {
        flex: 4,
        height: 64,
        borderWidth: 1,
        borderColor: '#E9AFC2',
        backgroundColor: '#FCEEF2',
        borderRadius: 16,
        fontSize: 16,
        paddingHorizontal: 15,
    },
    toggle: {
        flex: 1,
        height: 64,
        borderWidth: 1,
        justifyContent: 'center',
        borderRadius: 16,
        backgroundColor: '#FCEEF2',
        borderColor: '#E9AFC2',

    },
    toggleText: {
        fontWeight: '600',
        color: '#685c60',
        textTransform: 'uppercase',
        textAlign: 'center',
    },
});