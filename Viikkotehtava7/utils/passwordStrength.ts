import type { PasswordInfo } from '../types/passwordType'

export function getStrength(password: string): PasswordInfo {

    const LOWER = 'abcdefghijklmnopqrstuvwxyz'
    const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const DIGITS = '0123456789'

    let hasLower = false
    let hasUpper = false
    let hasDigit = false
    let hasSymbol = false

    for (const char of password) {
        if (LOWER.includes(char)) {
            hasLower = true;
        } else if (UPPER.includes(char)) {
            hasUpper = true;
        } else if (DIGITS.includes(char)) {
            hasDigit = true;
        } else {
            hasSymbol = true;
        }
    }

    const passwordLength = password.length

    let points = 0

    if (passwordLength >= 8) {
        points += 1
    }

    if (passwordLength >= 12) {
        points += 1
    }

    if (passwordLength >= 16) {
        points += 1
    }

    if (hasLower) points += 1
    if (hasUpper) points += 1
    if (hasDigit) points += 1
    if (hasSymbol) points += 1

    // max points = 7
    // strong = 7, medium 5-6, weak=0-4
    let message: string = ""

    if (points === 7) {
        message = "Strong"
    } else if (points >= 5) {
        message = "Medium"
    } else {
        message = "Weak"
    }

    const recommendation: string[] = []

    if (passwordLength < 8) {
        recommendation.push("Add more characters to have better protection")
    } else if (passwordLength < 12) {
        recommendation.push("You can have better protection")
    } else if (passwordLength < 16) {
        recommendation.push("Use 16 or more characters to reach the Strong level")
    }

    if (!hasLower) {
        recommendation.push("Add lowercase characters")
    }
    if (!hasUpper) {
        recommendation.push("Add uppercase characters")
    }
    if (!hasDigit) {
        recommendation.push("Add a digit")
    }
    if (!hasSymbol) {
        recommendation.push("Add a symbol")
    }

    return { message, recommendation }
}