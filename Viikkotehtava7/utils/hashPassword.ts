import * as Crypto from 'expo-crypto'

type PasswordParts = {
    prefix: string
    endOfHashedPassword: string
}

export async function hashPassword(password: string): Promise<PasswordParts> {
    // SHA-1 hash: 40 characters
    const hashedPassword = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA1, password)

    // API uses uppercase -> make this hash into upperCase hash
    const hashedPasswordUC = hashedPassword.toUpperCase()

    // take 5 characters from the beggining
    const prefix = hashedPasswordUC.slice(0,5)

    // take the rest characters of password
    const endOfHashedPassword = hashedPasswordUC.slice(5,41)

    return {prefix, endOfHashedPassword}
}