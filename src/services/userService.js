import { get, set } from './storageService'

const USERS_KEY = 'webinar_users'
const SESSION_KEY = 'webinar_session'

export async function getProfile(userId) {
    const users = get(USERS_KEY) || []
    const user = users.find(u => u.id === userId)
    if (!user) throw new Error('User not found')
    const { password, ...safe } = user
    return safe
}

export async function updateProfile(userId, data) {
    const users = get(USERS_KEY) || []
    const idx = users.findIndex(u => u.id === userId)
    if (idx === -1) throw new Error('User not found')
    const { password, role, id, ...allowed } = data
    users[idx] = { ...users[idx], ...allowed }
    set(USERS_KEY, users)

    // Keep session in sync
    const session = get(SESSION_KEY)
    if (session && session.id === userId) {
        const { password: _, ...updated } = users[idx]
        set(SESSION_KEY, updated)
    }

    const { password: __, ...safe } = users[idx]
    return safe
}
