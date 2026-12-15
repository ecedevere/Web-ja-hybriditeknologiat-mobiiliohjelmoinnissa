import { checkPassword } from './checkPassword'
import { fetchHashes } from './fetchHashes'
import { hashPassword } from './hashPassword'

type LeakedData = {
    amountLeaked: string
}
export async function whenPressed(userPassword: string): Promise<LeakedData | null> {
    const hashedPassword = await hashPassword(userPassword)
    const result = await fetchHashes(userPassword)

    if (result === null) {
        return null
    }

    const amountLeaked = checkPassword(
        result.infoFromServer,
        hashedPassword.endOfHashedPassword,
    )

    return { amountLeaked }
}