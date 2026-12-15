export function checkPassword(result: string, endOfHashedPassword: string) {
    // The data received from the server comes as one long string: 
    // 003D68EB...:3\n1E4C9B93...:10000000\n1F2B668E...:1\n

    // hashes are separated by '\n'
    // split the string into an array of lines
    const lines: string[] = result.split('\n')

    // each line contains the remaining part of a hash and 
    // the number of times that the password has appeared in data breaches
    // Format: HASH_END:LEAK_COUNT
    
    let count = ""

    for (const line of lines) {
        const parts = line.trim().split(':')
        const endFromServer = parts[0]
        const amountLeaked = parts[1]

        // check if the received end of the hash matches our password hash end
        if (endFromServer === endOfHashedPassword){
            count = amountLeaked
        }
    }
    return count
}