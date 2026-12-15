import { hashPassword } from './hashPassword'

type ReceivedData = {
    infoFromServer: string
}

export async function fetchHashes(userPassword: string): Promise<ReceivedData | null> {

  // call function to hash the password
  const userPasswordHashed = await hashPassword(userPassword)

  // 5 characters from hashed password is sent to the server
  const url = 'https://api.pwnedpasswords.com/range/' + userPasswordHashed.prefix

  try {
    const res = await fetch(url)

    if (!res.ok) {
      throw new Error(`Network response was not ok: ${res.status} ${res.statusText}`)
    }
    const infoFromServer = await res.text()
    return {infoFromServer}

  } catch (err) {
    throw err
  }
}