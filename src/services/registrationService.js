import { get, set } from './storageService'

const KEY = 'webinar_registrations'

export async function getRegistrations() {
    return get(KEY) || []
}

export async function getUserRegistrations(userId) {
    const all = get(KEY) || []
    return all.filter(r => r.userId === userId)
}

export async function getWebinarRegistrations(webinarId) {
    const all = get(KEY) || []
    return all.filter(r => r.webinarId === webinarId)
}

export async function registerForWebinar(userId, userName, userEmail, webinar) {
    const all = get(KEY) || []
    // Check if already registered
    if (all.find(r => r.userId === userId && r.webinarId === webinar.id)) {
        throw new Error('You are already registered for this event')
    }
    const registration = {
        id: crypto.randomUUID(),
        userId,
        userName,
        userEmail,
        webinarId: webinar.id,
        webinarTitle: webinar.title,
        webinarDate: webinar.date,
        webinarTime: webinar.time,
        webinarType: webinar.type,
        speaker: webinar.speaker,
        status: 'Registered',
        attendedAt: null,
        createdAt: new Date().toISOString()
    }
    all.push(registration)
    set(KEY, all)
    return registration
}

export async function cancelRegistration(id) {
    const all = get(KEY) || []
    const idx = all.findIndex(r => r.id === id)
    if (idx === -1) throw new Error('Registration not found')
    all[idx].status = 'Cancelled'
    set(KEY, all)
    return all[idx]
}

export async function markAttended(id) {
    const all = get(KEY) || []
    const idx = all.findIndex(r => r.id === id)
    if (idx === -1) throw new Error('Registration not found')
    all[idx].status = 'Attended'
    all[idx].attendedAt = new Date().toISOString()
    set(KEY, all)
    return all[idx]
}

export async function isUserRegistered(userId, webinarId) {
    const all = get(KEY) || []
    const reg = all.find(r => r.userId === userId && r.webinarId === webinarId && r.status !== 'Cancelled')
    return reg || null
}
