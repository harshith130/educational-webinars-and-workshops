import { get, set, remove } from './storageService'

const USERS_KEY = 'webinar_users'
const SESSION_KEY = 'webinar_session'

// Seed demo accounts on first load
function seedUsers() {
    const existing = get(USERS_KEY)
    if (existing) return
    set(USERS_KEY, [
        {
            id: 'u-demo-user',
            name: 'Demo User',
            email: 'user@demo.com',
            password: 'user123',
            role: 'user',
            phone: '',
            organization: '',
            bio: '',
            interests: [],
            createdAt: new Date().toISOString()
        },
        {
            id: 'u-demo-admin',
            name: 'Admin',
            email: 'admin@demo.com',
            password: 'admin123',
            role: 'admin',
            phone: '',
            organization: 'EduWebinar Inc.',
            bio: 'Platform administrator',
            interests: [],
            createdAt: new Date().toISOString()
        }
    ])
}
seedUsers()

export async function login(email, password) {
    const users = get(USERS_KEY) || []
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase())
    if (!user) throw new Error('No account found with this email')
    if (user.password !== password) throw new Error('Incorrect password')
    const session = { ...user }
    delete session.password
    set(SESSION_KEY, session)
    return { user: session, role: user.role }
}

export async function signup(formData) {
    const users = get(USERS_KEY) || []
    if (users.find(u => u.email.toLowerCase() === formData.email.toLowerCase())) {
        throw new Error('An account with this email already exists')
    }
    const newUser = {
        id: crypto.randomUUID(),
        name: formData.fullName,
        email: formData.email,
        password: formData.password,
        role: 'user',
        phone: formData.phone || '',
        organization: formData.organization || '',
        bio: '',
        interests: [],
        createdAt: new Date().toISOString()
    }
    users.push(newUser)
    set(USERS_KEY, users)
    const session = { ...newUser }
    delete session.password
    set(SESSION_KEY, session)
    return { user: session, role: 'user' }
}

export async function adminSignup(formData) {
    const users = get(USERS_KEY) || []
    if (users.find(u => u.email.toLowerCase() === formData.email.toLowerCase())) {
        throw new Error('An account with this email already exists')
    }
    const newUser = {
        id: crypto.randomUUID(),
        name: formData.fullName,
        email: formData.email,
        password: formData.password,
        role: 'admin',
        phone: formData.phone || '',
        organization: formData.organization || '',
        bio: '',
        interests: [],
        createdAt: new Date().toISOString()
    }
    users.push(newUser)
    set(USERS_KEY, users)
    const session = { ...newUser }
    delete session.password
    set(SESSION_KEY, session)
    return { user: session, role: 'admin' }
}

export function getCurrentUser() {
    return get(SESSION_KEY)
}

export function logout() {
    remove(SESSION_KEY)
}

export async function changePassword(userId, oldPassword, newPassword) {
    const users = get(USERS_KEY) || []
    const idx = users.findIndex(u => u.id === userId)
    if (idx === -1) throw new Error('User not found')
    if (users[idx].password !== oldPassword) throw new Error('Current password is incorrect')
    users[idx].password = newPassword
    set(USERS_KEY, users)
}

export async function getAllUsers() {
    const users = get(USERS_KEY) || []
    return users.map(u => {
        const { password, ...safe } = u
        return safe
    })
}
