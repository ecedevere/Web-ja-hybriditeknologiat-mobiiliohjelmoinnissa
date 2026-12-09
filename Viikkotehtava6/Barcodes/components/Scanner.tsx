import { useState } from 'react'
import { Button, StyleSheet, Text, View } from 'react-native'
import { CameraView, useCameraPermissions } from 'expo-camera'

export default function Scanner() {
    // call ready function from Expo to get permission for using camera from user
    const [permission, requestPermission] = useCameraPermissions()
    // when scanned = true, it means that qr-code is found and camera is not scanning continuously
    const [scanned, setScanned] = useState<boolean>(false)
    // scanned qr-code storage
    const [barcode, setBarcode] = useState<string>('')

    // Camera permissions are still loading
    if (!permission) {
        return <View />
    }

    if (!permission.granted) {
        // Camera permissions are not granted yet. User can give the permission by pressing button.
        return (
            <View style={styles.container}>
                <Text style={styles.message}>We need your permission to show the camera</Text>
                <Button onPress={requestPermission} title="grant permission" />
            </View>
        );
    }
    // function that is called when camera has found the qr-code
    // camera gives this object to function: (result: { data: string })
    // we are interested in data
    const handleBarcodeScanned = (result: { data: string }): void => {
        setScanned(true)
        setBarcode(result.data)
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
    },
    message: {
        textAlign: 'center',
        paddingBottom: 10,
    },
});