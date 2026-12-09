import { useState } from 'react'
import { Button, Pressable, StyleSheet, Text, View } from 'react-native'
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

    return (
        <View style={styles.container}>
            {/* ready component, it opens camera and shows picture on display */}
            <CameraView
                // this is ready style that uses all parent's space from side to side and from top to bottom
                style={StyleSheet.absoluteFill}
                // using back camera (if we need front camera 'front')
                facing='back'
                // double {} because we have js code inside tag and inside it is object
                barcodeScannerSettings={{ barcodeTypes: ['ean13', 'ean8'] }}
                // if scanned is true, use undefined and it stops scanning, else: call function
                onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
            />
            {/* when qr-code is scanned, this is shown: */}
            {/* if scanned = true, show this: */}
            {scanned && (
                <View style={styles.resultBox}>
                    <Text style={styles.resultText}>Barcode: {barcode}</Text>
                    <Pressable
                        style={styles.button}
                        onPress={() => setScanned(false)} >
                        <Text style={styles.buttonText}>
                            {'Scan again'.toUpperCase()}
                        </Text>
                    </Pressable>
                </View>
            )}
        </View>

    )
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
    resultBox: {
        position: 'absolute',
        bottom: 40,
        alignSelf: 'center',
        backgroundColor: 'rgba(0,0,0,0.7)',
        padding: 16,
        borderRadius: 8,
    },
    resultText: {
        color: 'white',
        fontSize: 18,
        marginBottom: 8,
        textAlign: 'center',
    },
    button: {
        backgroundColor: '#2196F3',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 4,
        alignSelf: 'center',
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 14,
   
        textAlign: 'center',
    }
});