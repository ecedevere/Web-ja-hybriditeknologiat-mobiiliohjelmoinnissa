import { View, Text, StyleSheet, Platform} from 'react-native';
import Constants from 'expo-constants';

type Props = {
    title: string;
    subtitle: string;
};

export default function Header({ title, subtitle }: Props) {
    return (
        <View style={styles.header}>
            <Text
                style={styles.headerTitle}
            >
                • {title} •
            </Text>
            <Text 
                style={styles.subtitle}
            >
                {subtitle}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        rowGap: 16,
        textAlign: 'center',
        backgroundColor: '#F4CEDA',
        paddingHorizontal: 16,
        paddingBottom: 20,
        paddingTop: Platform.OS === 'android' ? Constants.statusBarHeight : 8,

    },
    headerTitle: {
        textAlign: 'center',
        fontSize: 30,
        fontWeight: '700',
        color: '#FFF8FA',
        paddingTop: 26,
    },
    subtitle: {
        fontSize: 18,
        textAlign: 'center',
        color: '#242124',
    },
});