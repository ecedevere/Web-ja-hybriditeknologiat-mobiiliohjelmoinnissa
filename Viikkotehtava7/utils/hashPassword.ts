import * as Crypto from 'expo-crypto'

export async function hashPassword(password: string): Promise<string> {
    // SHA-1 hash: 40 characters
    const hashedPassword = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA1, password)

    // API uses uppercase -> make this hash into upperCase hash
    const hashedPasswordUC = hashedPassword.toUpperCase()

    return hashedPasswordUC
}