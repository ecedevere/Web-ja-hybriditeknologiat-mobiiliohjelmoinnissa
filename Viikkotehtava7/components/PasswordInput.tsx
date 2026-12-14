import { View, TextInput, StyleSheet, Platform } from 'react-native';
import Constants from 'expo-constants';

type Props = {
    value: string;
    visible: boolean;
    setValue: (text: string) => void;
};

export default function PasswordInput({ value, visible, setValue }: Props) {
    return(
        <View
            style={styles.container}
        >
            <TextInput
                style={styles.input}
                placeholder='Type your password here'
                value={value}
                secureTextEntry={!visible}
                onChangeText={setValue}
                autoCapitalize='none'
                autoCorrect={false}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '80%',
        marginBottom: 16,
        marginTop: 56,
    },
    input: {
        flex: 1,
        height: 64,
        borderWidth: 1,
        borderColor: '#E9AFC2',
        backgroundColor: '#FCEEF2',
        borderRadius: 16,
        fontSize: 16,
        paddingHorizontal: 10,
        marginHorizontal: 10,
    },
});