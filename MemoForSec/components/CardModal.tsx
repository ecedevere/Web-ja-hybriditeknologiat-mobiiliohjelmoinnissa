import { Button, Modal, StyleSheet, Text, TextInput, View } from "react-native"
import { Card } from "../types/Card"
import { colors } from "../theme/colors"

type CardModalType = {
    card: Card
    onChange: (card: Card) => void
    onSave: () => void
    onCancel: () => void
}

const CardModal = ({ card, onChange, onSave, onCancel }: CardModalType) => {

    return (

        <Modal
            animationType="slide"
            onRequestClose={onCancel}
        >
            <View style={styles.modalWindow}>
                <Text style={styles.modalTitle}>
                    Edit Card
                </Text>

                <TextInput
                    value={card.term}
                    onChangeText={text => onChange({ ...card, term: text })}
                    style={styles.editInput}
                />
                <TextInput
                    value={card.meaning}
                    onChangeText={text => onChange({ ...card, meaning: text })}
                    style={styles.editInput}
                    maxLength={1000}
                    multiline
                />
                <View style={styles.modalButtons}>

                    <Button
                        title="Cancel"
                        onPress={onCancel}
                        color={colors.subtext}
                    />
                    <Button
                        title="Save"
                        onPress={onSave}
                        color={colors.subtext}
                    />

                </View>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    modalWindow: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: colors.background,
        gap: 10,
    },
    modalTitle: {
        fontSize: 30,
        fontWeight: 'bold',
        textAlign: 'center',
        color: colors.text,
    },
    editInput: {
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.card,
        color: colors.text,
        borderRadius: 10,
        padding: 10,
        marginBottom: 10,
        fontSize: 16,
    },
    modalButtons: {
        gap: 10,
        flexDirection: 'row',
        justifyContent: 'center',
    },
})

export default CardModal